import type {Entry} from "../data/brief";

type Amounts=Pick<Entry,"stage"|"quote"|"currency"|"received">;
const minor=(n:number)=>Math.round(n*100);
export function remaining(e:Amounts){
  return e.stage==="Delivered"||e.stage==="Won"?Math.max(0,minor(e.quote)-minor(e.received))/100:0;
}

export function totals(rows:Amounts[],currency:string){
  let quoted=0,balance=0,received=0;
  for(const row of rows){
    if(row.stage==="Spam"||row.currency!==currency)continue;
    if(row.stage==="Quoted")quoted+=minor(row.quote);
    balance+=minor(remaining(row));received+=minor(row.received);
  }
  return {quoted:quoted/100,balance:balance/100,received:received/100};
}

export type QueueOptions={status:string;owner:string;source:string;sort:string;term:string;currency:string;today:string};
export function isDue(e:Pick<Entry,"stage"|"nextDate">,day:string) {
  return Boolean(e.nextDate&&e.nextDate<=day&&e.stage!=="Spam"&&e.stage!=="Closed");
}
export function inboxRows(rows:Entry[],opt:QueueOptions){
 const {status,owner,source,term,currency,today}=opt;
 const needle=term.toLowerCase().trim();
 const list=rows.filter(e=>{
   if(owner!=="All"&&owner!==e.owner)return false;
   if(source!=="All"&&source!==e.source)return false;
   if(status==="Due"&&!isDue(e,today))return false;
   if(status==="Balance"&&(!(remaining(e)>0)||e.currency!==currency))return false;
   if(status==="Receipt"&&(e.stage==="Spam"||!(e.received>0)||e.currency!==currency))return false;
   if(status==="Estimate"&&(e.stage!=="Quoted"||e.currency!==currency))return false;
   if(!["All","Due","Balance","Receipt","Estimate"].includes(status)&&status!==e.stage)return false;
   return !needle||[e.ref,e.business,e.name,e.email,e.phone,e.note,e.message,e.services.join(" "),e.source,e.receiptNote].join(" ").toLowerCase().includes(needle);
 });
 const byAge=(a:Entry,b:Entry)=>b.created.localeCompare(a.created);
 if(opt.sort==="next")return list.sort((a,b)=>(a.nextDate||"9999-12-31").localeCompare(b.nextDate||"9999-12-31")||byAge(a,b));
 if(opt.sort==="oldest")return list.sort((a,b)=>byAge(b,a));
 return list.sort(byAge);
}
