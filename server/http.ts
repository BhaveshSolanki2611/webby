import {randomBytes} from "node:crypto";
import {adminAction,submission,validFile} from "./validation";
import {equal,sha256,vault, type Store,type Vault} from "./store";
import {emptyEditing,reference, type Entry, type Upload} from "../src/data/brief";

type Env=Record<string,string|undefined>;
type Stored={entry:Entry; attachment?:string; fingerprint:string};
type Session={key:string; expiry:number};
type Action="contact"|"login"|"desk";
type Settings={store:()=>Store; env:Env; local?:boolean; defer?:(promise:Promise<void>)=>void};
const conflict="This enquiry changed in another tab. Refresh before saving.";
const retry="We couldn’t confirm delivery. Keep this page open and retry, or contact Webby directly.";
const responseHeaders={"Cache-Control":"private, no-store","X-Robots-Tag":"noindex","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"};
function reply(output:object,status=200,headers:Record<string,string>={}) {
  return Response.json(output,{status,headers:{...responseHeaders,...headers}});
}
const error=(message:string,status=400)=>reply({ok:false,error:message},status);
const unauthorized=()=>error("Sign in to open the inbox.",401);
const random=()=>randomBytes(32).toString("base64url");
const now=()=>new Date().toISOString();
const unauthorizedKey=()=>error("Check your studio access key.",401);
async function readBody(req:Request,max:number) {
  if(Number(req.headers.get("content-length"))>max) return null;
  const reader=req.body?.getReader();
  if(!reader) return null;
  const chunks:Uint8Array[]=[];
  let size=0;
  for(;;) {
    const {value,done}=await reader.read();
    if(done)break;
    size+=value.byteLength;
    if(size>max){await reader.cancel();return null;}
    chunks.push(value);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
}

async function notify(env:Env,entry:Entry) {
  if(!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL || !env.CONTACT_TO_EMAILS)return;
  const to=env.CONTACT_TO_EMAILS.split(",").map(v=>v.trim()).filter(Boolean);
  // Notifications contain no personal details or attachments. The durable inbox is authoritative.
  const result=await fetch("https://api.resend.com/emails",{
    method:"POST",signal:AbortSignal.timeout(5000),
    headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json","Idempotency-Key":"brief-"+entry.id},
    body:JSON.stringify({from:env.CONTACT_FROM_EMAIL,to,subject:"New Webby enquiry · "+entry.ref,
      text:"A new project brief is in the private Webby inbox. Open https://webby-websites.netlify.app/admin/ and look up "+entry.ref+"."})
  });
  if(!result.ok)throw Error("Notification unavailable");
}

async function contact(data:unknown,db:Vault,settings:Settings) {
  const parsed=submission.safeParse(data);
  if(!parsed.success) return error("Please check the contact details, service and brief, then try again.",422);
  const {requestId,file,company,currency,...brief}=parsed.data;
  if(company)return error("The form could not be submitted.",422);
  if(file&&!validFile(file))return error("Use one valid PDF, PNG or JPEG up to 1.5 MB.",422);
  const score=Number(requestId.substring(0,13));
  if(!Number.isFinite(score) || Math.abs(score-Date.now())>86400000)return error("Check the date and time on this device, then reload.",422);
  const id=score+"-"+db.mac("ticket-"+requestId).slice(0,32);
  const row="brief/"+id,ref=reference(id);
  const fingerprint=db.mac(JSON.stringify(parsed.data));
  const receipt=()=>reply({ok:true,ref});
  const existing=await db.read<Stored>(row);
  const duplicate=(saved?:Stored)=>saved?.fingerprint===fingerprint?receipt():error("Please start a new enquiry for these changes.",409);
  if(existing)return duplicate(existing.value);
  const at=now();
  const entry:Entry={...brief,...emptyEditing,currency,budgetCurrency:currency,id,ref,created:at,modified:at,rev:1,
    activity:[{date:at,change:"Brief received"}]};
  let attachment:string|undefined;
  if(file){
    attachment="files/"+random();
    if(!await db.add(attachment,file))throw Error("Attachment unavailable");
    entry.file={name:file.name,type:file.type,size:Buffer.byteLength(file.data,"base64")};
  }
  // Retrying a lost HTTP reply uses the same row, even on a different server instance.
  const written=await db.add(row,{entry,attachment,fingerprint});
  if(!written){
    if(attachment)await db.remove(attachment);
    return duplicate((await db.read<Stored>(row))?.value);
  }
  if(settings.defer)settings.defer(notify(settings.env,entry).catch(()=>{console.warn("Owner notification unavailable")}));
  return receipt();
}

const cookieName=(local:boolean)=>local?"webby-local":"__Host-webby";
const cookie=(token:string,local:boolean)=>({
  "Set-Cookie":cookieName(local)+"="+token+"; HttpOnly; Path=/; SameSite=Strict; Max-Age="+(token?"7200":"0")+(local?"":"; Secure")
});
async function auth(data:unknown,db:Vault,verifier:string,local:boolean) {
  if(!data||typeof data!=="object"||!("key" in data)||typeof data.key!=="string")return unauthorizedKey();
  if(!equal(sha256(data.key),verifier))return unauthorizedKey();
  const token=random(),record="access/"+db.mac("login/"+verifier);
  const session:Session={key:db.mac(token),expiry:Date.now()+7200000};
  const current=await db.read<Session>(record);
  const saved=current?await db.replace(record,session,current.version):await db.add(record,session);
  if(!saved)return error("A sign-in just completed. Try again.",409);
  return reply({ok:true},200,cookie(token,local));
}

async function desk(req:Request,data:unknown,db:Vault,verifier:string,local:boolean) {
  const part=cookieName(local)+"=";
  const token=req.headers.get("cookie")?.split(";").map(c=>c.trim()).find(c=>c.startsWith(part))?.slice(part.length);
  if(!token||!/^[\w-]{43}$/.test(token))return unauthorized();
  const record="access/"+db.mac("login/"+verifier);
  const current=await db.read<Session>(record);
  if(!current || current.value.expiry<=Date.now() || !equal(db.mac(token),current.value.key))return unauthorized();
  const parsed=adminAction.safeParse(data);
  if(!parsed.success)return error("Check all fields. A payment requires its date and a short receipt reference.",422);
  const action=parsed.data;
  if(action.action==="logout"){
    await db.replace(record,{key:"",expiry:0},current.version);
    return reply({ok:true},200,cookie("",local));
  }
  if(action.action==="list"){
    const ids=await db.ids(action.cursor);
    const entries:Entry[]=[];
    for(let p=0;p<Math.min(ids.length,25);p+=5){
      const rows=await Promise.all(ids.slice(p,p+5).map(id=>db.read<Stored>("brief/"+id)));
      for(const row of rows)if(row?.value.entry)entries.push(row.value.entry);
    }
    return reply({ok:true,entries,cursor:ids.length>25?ids[24]:null,expiry:current.value.expiry});
  }
  const row="brief/"+action.id;
  const saved=await db.read<Stored>(row);
  if(!saved?.value.entry)return error("This enquiry is no longer available.",404);
  const {entry,attachment}=saved.value;
  if(action.action==="file"){
    if(!attachment||!entry.file)return error("File not available.",404);
    const file=await db.read<Upload>(attachment);
    if(!file)return error("File not available.",404);
    const ext={"application/pdf":"pdf","image/jpeg":"jpg","image/png":"png"}[file.value.type];
    return new Response(new Uint8Array(Buffer.from(file.value.data,"base64")),{headers:{
      ...responseHeaders,"Content-Type":"application/octet-stream",
      "Content-Disposition":'attachment; filename="'+entry.ref+'.'+ext+'"',
      "Content-Security-Policy":"default-src 'none'; sandbox"
    }});
  }
  if(action.rev!==entry.rev)return error(conflict,409);
  if(action.action==="erase"){
    if(action.ref!==entry.ref)return error("Enter the full reference to erase this enquiry.");
    if(!await db.replace(row,{erased:true},saved.version))return error(conflict,409);
    if(attachment)await db.remove(attachment);
    await db.remove(row);
    return reply({ok:true});
  }
  const next=action.edit;
  const modified=now();
  const changes:string[]=[];
  if(next.stage!==entry.stage)changes.push(entry.stage+" → "+next.stage);
  if(next.owner!==entry.owner)changes.push("Owner · "+next.owner);
  if(next.quote!==entry.quote || next.currency!==entry.currency)changes.push("Quote · "+next.currency+" "+next.quote);
  if(next.received!==entry.received || next.receivedOn!==entry.receivedOn || next.receiptNote!==entry.receiptNote)changes.push("Receipt · "+next.currency+" "+next.received);
  if(next.nextDate!==entry.nextDate)changes.push(next.nextDate?"Follow up · "+next.nextDate:"Follow-up cleared");
  if(next.note!==entry.note)changes.push("Notes updated");
  if(!changes.length)return reply({ok:true,entry});
  const updated:Entry={...entry,...next,modified,rev:entry.rev+1,
    activity:[{date:modified,change:changes.join(" / ")},...entry.activity].slice(0,50)};
  const savedOk=await db.replace(row,{...saved.value,entry:updated},saved.version);
  return savedOk ? reply({ok:true,entry:updated}) : error(conflict,409);
}

export async function handle(op:Action,req:Request,settings:Settings):Promise<Response> {
  if(req.method!=="POST")return error("POST required.",405);
  const url=new URL(req.url);
  const local=settings.local===true && ["localhost","127.0.0.1"].includes(url.hostname);
  if((!local&&url.protocol!=="https:")||req.headers.get("origin")!==url.origin||
    (req.headers.has("sec-fetch-site")&&req.headers.get("sec-fetch-site")!=="same-origin")) return error("Use the Webby site to continue.",403);
  if(req.headers.get("content-type")?.split(";")[0]?.trim()!=="application/json")return error("JSON required.",415);
  let body:unknown;
  try{body=await readBody(req,op==="contact"?2050000:op==="login"?600:34000);}
  catch{return error("Check the form and retry.");}
  if(!body)return error("Request too large or empty.",413);
  const {WEBBY_ADMIN_SHA256:verifier,WEBBY_KEY:key}=settings.env;
  if(!key||!verifier||!/^[a-f0-9]{64}$/.test(verifier))return error(op==="contact"?retry:"The inbox is not configured.",503);
  try{
    const db=vault(settings.store(),key);
    if(op==="contact")return await contact(body,db,settings);
    if(op==="login")return await auth(body,db,verifier,local);
    return await desk(req,body,db,verifier,local);
  }catch{
    console.error("Webby store unavailable for "+op);
    return error(op==="contact"?retry:"The inbox is temporarily unavailable. Please retry.",503);
  }
}
