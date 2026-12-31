import test from "node:test";
import assert from "node:assert/strict";
import {randomBytes,randomUUID} from "node:crypto";
import {handle} from "../server/http";
import {sha256,vault} from "../server/store";
import {sqlite} from "../scripts/sqlite";
import {emptyBrief,emptyEditing,type Submission,currencies} from "../src/data/brief";
import {readFileSync} from "node:fs";

function create(){
  const {storage,db}=sqlite(),key=randomBytes(32).toString("base64url");
  const origin="https://webby.example";
  const env={WEBBY_ADMIN_SHA256:sha256(key),WEBBY_KEY:randomBytes(32).toString("hex")};
  const send=(op:"contact"|"login"|"desk",body:unknown,cookie="",headers={},method="POST")=>handle(op,new Request(origin+"/api/"+op,{
    method,headers:{origin,"content-type":"application/json",cookie,...headers},
    body:method==="POST"?JSON.stringify(body):undefined}),{store:()=>storage,env});
  async function auth(){
    const res=await send("login",{key});
    assert.equal(res.status,200);
    const cookie=res.headers.get("set-cookie")!;
    assert.match(cookie,/HttpOnly; Path=\/; SameSite=Strict; Max-Age=7200; Secure/);
    return cookie.split(";")[0];
  }
  const brief=():Submission=>({...emptyBrief(),requestId:Date.now()+"-"+randomUUID(),name:"Test only",email:"example@example.org",services:["Web app"],message:"Build a scheduling tool.",consent:true});
  return {send,brief,auth,db,storage,env};
}
test("Origin, protocol, session, method, request size and content type are enforced",async()=>{
  const {send,brief}=create();
  assert.equal((await send("desk",{action:"list"})).status,401);
  assert.equal((await send("login",{key:"wrong"})).status,401);
  assert.equal((await send("login",{key:"a".repeat(5010)})).status,413);
  assert.equal((await send("contact",brief(),"",{origin:"https://external.example"})).status,403);
  assert.equal((await send("contact",brief(),"",{"content-type":"text/plain"})).status,415);
  assert.equal((await send("desk",undefined,"",{},"GET")).status,405);
  assert.equal((await send("contact",brief(),"",{"sec-fetch-site":"cross-site"})).status,403);
});
test("Required fields, contact channel, link, file signature and honeypot",async()=>{
  const {brief,send}=create();
  for(const bad of [{email:"garbage"},{name:" "},{preferred:"WhatsApp",phone:"123"},{company:"bot"},{consent:false},{services:[]},{deadline:"2026-02-29"},{message:"short"},{link:"javascript:void(0)"},{link:"https://a:b@site.com"},{file:{name:"bad.pdf",type:"application/pdf",data:"QXBwbGljYXRpb24="}},{extra:"x"}]){
    assert.equal((await send("contact",{...brief(),...bad})).status,422);
  }
  assert.equal((await send("contact",{...brief(),email:"",preferred:"WhatsApp",phone:"+1 202-555-0103"})).status,200);
});
test("32 parallel retries save one encrypted record and issue one reference",async()=>{
  const {send,brief,db,auth}=create();
  const data=brief();
  const rows=await Promise.all(Array.from({length:32},()=>send("contact",data).then(r=>r.json())));
  assert.ok(rows.every(r=>r.ok&&r.ref===rows[0].ref));
  assert.equal((await send("contact",{...data,message:"A different request."})).status,409);
  const raw=db.prepare("SELECT data FROM objects").all();
  assert.equal(raw.length,1);assert.ok(!String(raw[0].data).includes(data.email));
  const session=await auth();
  const r=await send("desk",{action:"list"},session);
  assert.ok(r.headers.get("cache-control")?.includes("no-store"));
  const {entries}=await r.json();assert.equal(entries.length,1);assert.equal(entries[0].ref,rows[0].ref);
});
test("Owner access, conflict protection, receipt validation, attachment download and erase",async()=>{
  const {send,brief,auth,db}=create();
  const image=readFileSync("public/fold-s.webp");
  const file={name:"card.jpg",type:"image/jpeg",data:image.toString("base64")};
  assert.equal((await send("contact",{...brief(),file})).status,422);
  file.data=readFileSync("public/social.jpg").toString("base64");
  const submit=await send("contact",{...brief(),file});assert.equal(submit.status,200);
  const token=await auth(),desk=async (action:string,data={})=>send("desk",{action,...data},token);
  const {entries:[{id,ref,rev}]}=await (await desk("list")).json();
  const f=await desk("file",{id});assert.equal(f.status,200);assert.equal(f.headers.get("Content-Type"),"application/octet-stream");
  assert.equal(Buffer.from(await f.arrayBuffer()).toString("base64"),file.data);
  const edit={...emptyEditing,stage:"Quoted",quote:25000,received:4000};
  assert.equal((await desk("save",{id,rev,edit})).status,422);
  const values={id,rev,edit:{...edit,receivedOn:"2025-03-01",receiptNote:"Test receipt"}};
  const results=await Promise.all([desk("save",values),desk("save",values)]);
  assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);
  assert.equal((await desk("erase",{id,ref:"WRONG",rev:2})).status,400);
  assert.equal((await desk("erase",{id,ref,rev:2})).status,200);
  assert.equal((await desk("file",{id})).status,404);
  assert.equal(db.prepare("select k from objects where k not like 'access/%'").all().length,0);
});
test("Revoked and expired sessions cannot read or change data",async()=>{
  const {send,auth}=create();
  const first=await auth(),second=await auth();
  assert.equal((await send("desk",{action:"list"},first)).status,401);
  assert.equal((await send("desk",{action:"logout"},second)).status,200);
  assert.equal((await send("desk",{action:"list"},second)).status,401);
  const exp=await auth(),clock=Date.now;
  try{Date.now=()=>clock()+7200001;assert.equal((await send("desk",{action:"list"},exp)).status,401);}finally{Date.now=clock;}
});
test("Paged records, empty storage and authenticated encryption",async()=>{
  const {send,brief,auth,storage,env}=create();
  const token=await auth();
  for(let i=0;i<28;i++)assert.equal((await send("contact",brief())).status,200);
  const page=await (await send("desk",{action:"list"},token)).json();
  const more=await (await send("desk",{action:"list",cursor:page.cursor},token)).json();
  assert.equal(page.entries.length,25);assert.equal(more.entries.length,3);assert.equal(more.cursor,null);
  const row=await storage.read("brief/"+page.entries[0].id);
  await storage.add("copied",row!.body);
  await assert.rejects(vault(storage,env.WEBBY_KEY).read("copied"));
  env.WEBBY_KEY="";
  assert.equal((await send("contact",brief())).status,503);
});

test("An isolated burst of international enquiries and retries is recoverable across desk pages",async()=>{
 const {send,brief,auth,db}=create();
 try{
  const stamp=Date.now();
  const inputs=Array.from({length:200},(_,i)=>({...brief(),requestId:stamp+"-"+randomUUID(),
    budget:String(i+1),currency:currencies[i%currencies.length],timezone:"Europe/London"}));
  const post=async (data:Submission)=>{
    const reply=await send("contact",data);
    assert.equal(reply.status,200);return (await reply.json()).ref;
  };
  const responses=await Promise.all([...inputs,...inputs.slice(0,50)].map(post));
  const receipts=responses.slice(0,200);
  assert.equal(new Set(receipts).size,200);
  assert.deepEqual(responses.slice(200),receipts.slice(0,50));
  const session=await auth(),seen=new Set<string>();
  let cursor:string|undefined,other;
  do{
    const page=await (await send("desk",{action:"list",cursor},session)).json();
    assert.equal(page.entries.length,25);
    for(const row of page.entries){
      assert.ok(!seen.has(row.ref));seen.add(row.ref);
      const i=Number(row.budget)-1;
      assert.equal(receipts[i],row.ref);assert.equal(row.budgetCurrency,inputs[i].currency);
      assert.equal(row.timezone,inputs[i].timezone);
      if(row.currency==="Other")other=row;
    }
    cursor=page.cursor;
  }while(cursor);
  assert.equal(seen.size,200);assert.ok(other);
  const save={action:"save",id:other.id,rev:other.rev};
  for(const [currency,status] of [["Other",422],["EUR",200]] as const){
   assert.equal((await send("desk",{...save,edit:{...emptyEditing,quote:800,currency}},session)).status,status);
  }
 }finally{db.close()}
});
test("The live inbox window stays bounded on unsorted blob pages with duplicates",async()=>{
 const {newestKeys}=await import("../server/netlify");
 const values=Array.from({length:2031},(_,i)=>"1760000000000-"+((i*17)%2031).toString(16).padStart(32,"0"));
 const all=values.slice().sort().reverse();
 for(const before of [undefined,all[51],all.at(-2)]){
   const ids:string[]=[];
   for(let i=0;i<values.length;i+=73){
     const page=values.slice(i,i+73).map(id=>({key:"brief/"+id}));
     newestKeys(ids,[...page,page[0],{key:"brief/bad"}],before);
     assert.ok(ids.length<=26);
   }
   assert.deepEqual(ids,all.filter(n=>!before||n<before).slice(0,26));
 }
});
