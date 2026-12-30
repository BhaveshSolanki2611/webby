export type Lang = 0 | 1;
type Local = readonly [string, string];
type Venue = {
  id: string;
  name: string;
  category: Local;
  services: readonly Local[];
  starts: readonly number[];
};

// Times are minutes from midnight in the venue's time zone. All businesses are fictional.
export const venues: readonly Venue[] = [
  {id:"salon",name:"Rose & Row",category:["Salon","सैलून"],
    services:[["Haircut","हेयरकट"],["Wash & style","हेयर वॉश और स्टाइलिंग"],["Colour consultation","हेयर कलर की सलाह"]],
    starts:[600,690,780,915,1020,1110]},
  {id:"dental",name:"Iris Dental",category:["Dental","डेंटल"],
    services:[["First visit","पहली मुलाकात"],["Routine check-up","नियमित जाँच"],["Follow-up","दोबारा मुलाकात"]],
    starts:[570,630,690,840,930,1020]},
  {id:"cafe",name:"Table Eight",category:["Café","कैफ़े"],
    services:[["Table for two","दो लोगों के लिए टेबल"],["Table for four","चार लोगों के लिए टेबल"],["Table for six","छह लोगों के लिए टेबल"]],
    starts:[720,810,900,1050,1140,1230]},
  {id:"gym",name:"North Set",category:["Gym","जिम"],
    services:[["Studio tour","जिम का दौरा"],["Trial session","ट्रायल सेशन"],["Personal training","निजी ट्रेनिंग"]],
    starts:[420,510,660,960,1080,1170]}
];

export const venueIndex=(id:string|null)=>Math.max(0,venues.findIndex(v=>v.id===id));
export type Visit = {
  service:number;
  day:number;
  slot:number;
  step:"choose"|"preview"|"desk"|"offer"|"confirmed";
};
export const unavailable=(id:number,day:number)=>(id+day+1)%5;
export const newVisit=():Visit=>({service:0,day:0,slot:0,step:"choose"});
export const initialVisits=():Visit[]=>venues.map((_,i)=>({...newVisit(),slot:unavailable(i,0)===0?1:0}));
export type Change = {type:"service"|"slot"|"day";value:number} |
  {type:"preview"|"handoff"|"accept"|"offer"|"edit"|"reset"};

export function tomorrowInDelhi(ms:number) {
  // IST has no seasonal clock changes. Use a UTC calendar for date-only labels.
  const day=new Date(ms+330*60000);
  return Date.UTC(day.getUTCFullYear(),day.getUTCMonth(),day.getUTCDate()+1);
}
export function dayLabel(start:number,offset:number,lang:Lang,full=false) {
  return new Intl.DateTimeFormat(lang?"hi-IN":"en-IN",{
    timeZone:"UTC",weekday:full?"long":"short",day:"numeric",month:full?"long":"short",
    ...(full?{year:"numeric"}:{})
  }).format(start+offset*86400000);
}
export function clockLabel(m:number) {
  const h=Math.floor(m/60);
  return (h%12||12)+":"+String(m%60).padStart(2,"0")+(h>=12?" pm":" am");
}
export function alternative(id:number,v:Visit) {
  const choices=venues[id].starts;
  return choices.findIndex((_,i)=>i>v.slot&&unavailable(id,v.day)!==i);
}
export function updateVisit(visits:Visit[],id:number,event:Change) {
  const venue=venues[id],v=visits[id];
  if(!venue||!v)return visits;
  function replace(patch:Partial<Visit>) {
    return visits.map((prev,i)=>i===id?{...prev,...patch}:prev);
  }
  if(event.type==="reset")return replace(initialVisits()[id]);
  if(event.type==="edit"&&v.step!=="confirmed")return replace({step:"choose"});
  if(v.step==="choose"){
    if("value" in event&&(!Number.isInteger(event.value)||event.value<0))return visits;
    if(event.type==="day"&&event.value<3){
      const day=event.value;
      return replace({day,slot:unavailable(id,day)===v.slot?-1:v.slot});
    }
    if(event.type==="service"&&event.value<venue.services.length)return replace({service:event.value});
    if(event.type==="slot"&&event.value<venue.starts.length&&event.value!==unavailable(id,v.day))return replace({slot:event.value});
    if(event.type==="preview"&&v.slot>=0&&v.slot!==unavailable(id,v.day))return replace({step:"preview"});
  }
  if(v.step==="preview"&&event.type==="handoff")return replace({step:"desk"});
  if(event.type==="offer"&&v.step==="desk"&&alternative(id,v)!==-1)return replace({step:"offer"});
  if(event.type==="accept"&&(v.step==="desk"||v.step==="offer")){
    const slot=v.step==="offer"?alternative(id,v):v.slot;
    if(slot>=0)return replace({step:"confirmed",slot});
  }
  return visits;
}
export function requestText(id:number,v:Visit,start:number,lang:Lang) {
  if(v.slot<0)return "";
  const venue=venues[id],service=venue.services[v.service][lang];
  const date=dayLabel(start,v.day,lang,true);
  const time=clockLabel(venue.starts[v.slot])+" IST";
  return lang
    ?"नमस्ते "+venue.name+"। क्या "+date+" को "+time+" पर "+service+" के लिए समय मिल सकता है?"
    :"Hello "+venue.name+", could I book "+service.toLowerCase()+" on "+date+" at "+time+"?";
}
