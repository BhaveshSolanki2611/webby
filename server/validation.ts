import {z} from "zod";
import {services, sources, currencies, stages, channels, fileTypes, fileLimit, isLink, type Upload} from "../src/data/brief";

const line = (n:number) => z.string().trim().max(n).regex(/^[^\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]*$/);
const multiline = (n:number) => z.string().trim().max(n).regex(/^[^\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2066-\u2069]*$/);
const date = z.union([z.literal(""),z.iso.date()]);
const phone = z.string().trim().refine(v=>!v || (/^\+?[\d ()-]{7,26}$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g,""))));
const email = z.union([z.literal(""),z.email().max(254)]);
const money = z.number().finite().min(0).max(9999999999).refine(n=>Math.abs(Math.round(n*100)-n*100)<0.001);
const upload = z.strictObject({
  name:line(120).min(1).refine(n=>!/[\\/:*?"<>|]/.test(n)),
  type:z.enum(fileTypes),
  data:z.string().min(8).max(Math.ceil(fileLimit/3)*4).regex(/^[A-Za-z0-9+/]*={0,2}$/)
});
export const submission = z.strictObject({
  name:line(100).min(1), email, phone, preferred:z.enum(channels),
  business:line(140), services:z.array(z.enum(services)).min(1).max(services.length).refine(v=>new Set(v).size===v.length),
  budget:line(55),currency:z.enum(currencies),deadline:date,link:line(1024).refine(v=>!v||isLink(v)),
  message:multiline(3600).min(10),timezone:line(90),
  source:z.enum(sources),
  company:line(100),consent:z.literal(true),
  requestId:z.string().regex(/^\d{13}-[a-f0-9-]{36}$/),
  file:upload.optional(),
}).refine(v=>v.preferred==="Email"?!!v.email:!!v.phone);

export const recordId = z.string().regex(/^\d{13}-[0-9a-f]{32}$/);
const locator = { id:recordId, rev:z.number().int().min(1) };
export const adminAction = z.discriminatedUnion("action",[
  z.strictObject({action:z.literal("list"),cursor:recordId.optional()}),
  z.strictObject({action:z.literal("logout")}),
  z.strictObject({action:z.literal("file"),id:recordId}),
  z.strictObject({action:z.literal("erase"),...locator,ref:line(22)}),
  z.strictObject({action:z.literal("save"),...locator,
    edit:z.strictObject({
      stage:z.enum(stages),note:multiline(4000),nextDate:date,
      owner:z.enum(["Unassigned","Bhavesh","Arjun"]),quote:money,received:money,
      receivedOn:date,receiptNote:line(160),currency:z.enum(currencies)
    }).refine(e=>e.currency!=="Other" || (!e.quote&&!e.received),"Choose a deal currency before recording any amount.")
      .refine(e=>e.received===0 || (!!e.receivedOn && e.receiptNote.length>=3 && e.receivedOn<=new Date(Date.now()+14*3600000).toISOString().slice(0,10)))
  })
]);

export function validFile(file:Upload) {
  const b=Buffer.from(file.data,"base64");
  if(b.length>fileLimit || b.length<12 || b.toString("base64")!==file.data) return false;
  switch(file.type){
    case "application/pdf": return /\.pdf$/i.test(file.name)&&b.subarray(0,5).toString()==="%PDF-" && b.subarray(-1024).includes("%%EOF");
    case "image/png": return /\.png$/i.test(file.name)&&b.subarray(0,8).toString("hex")==="89504e470d0a1a0a"&&b.subarray(-12).includes("IEND");
    case "image/jpeg": return /\.jpe?g$/i.test(file.name)&&b.subarray(0,3).toString("hex")==="ffd8ff"&&b.subarray(-2).toString("hex")==="ffd9";
  }
}
