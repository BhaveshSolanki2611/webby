import test from "node:test";
import assert from "node:assert/strict";
import {alternative,dayLabel,initialVisits,requestText,tomorrowInDelhi,unavailable,updateVisit,venueIndex,venues} from "../src/lib/appointments";

test("Calendar is anchored in New Delhi and handles a year boundary",()=>{
  assert.equal(tomorrowInDelhi(Date.parse("2026-12-30T18:29:59Z")),Date.UTC(2026,11,31));
  assert.equal(tomorrowInDelhi(Date.parse("2026-12-30T18:30:00Z")),Date.UTC(2027,0,1));
  assert.match(dayLabel(Date.UTC(2028,1,28),1,0,true),/29 February 2028/);
  assert.equal(venueIndex("dental"),1);
  assert.equal(venueIndex("arbitrary"),0);
});

test("Changing times and languages preserves services and leaves other businesses alone",()=>{
  const start=Date.UTC(2027,0,1);
  for(const [id,v] of venues.entries()){
    for(const service of [0,1,2]){
      for(let day=0;day<3;day++)for(const [slot,m] of v.starts.entries()){
        const first=initialVisits();
        const f=updateVisit(updateVisit(first,id,{type:"service",value:service}),id,{type:"day",value:day});
        const visits=updateVisit(f,id,{type:"slot",value:slot});
        if(slot===unavailable(id,day)){assert.equal(visits,f);continue;}
        assert.equal(visits[id].service,service);
        assert.equal(visits[id].day,day);
        assert.equal(visits[id].slot,slot);
        visits.forEach((x,i)=>{if(i!==id)assert.equal(x,first[i]);});
        for(const lang of [0,1] as const){
          const text=requestText(id,visits[id],start,lang);
          assert.ok(text.includes(v.name));
          assert.ok(text.includes(v.services[service][lang].toLowerCase()));
          assert.ok(text.includes("IST"));
        }
        assert.ok(m>=0&&m<1440);
      }
    }
  }
});

test("A taken time clears only the time and prevents preview",()=>{
  const start=initialVisits();
  const a=updateVisit(start,0,{type:"slot",value:2});
  const b=updateVisit(a,0,{type:"day",value:1});
  assert.equal(b[0].slot,-1);
  assert.equal(updateVisit(b,0,{type:"preview"}),b);
  assert.equal(requestText(0,b[0],0,0),"");
  for(const n of [-1,3,NaN,1.4])assert.equal(updateVisit(b,0,{type:"day",value:n}),b);
});

test("Preview is not confirmation and counteroffers require a customer response",()=>{
  const start=initialVisits();
  assert.equal(updateVisit(start,0,{type:"accept"}),start);
  const preview=updateVisit(start,0,{type:"preview"});
  assert.equal(updateVisit(preview,0,{type:"accept"}),preview);
  const desk=updateVisit(preview,0,{type:"handoff"});
  const offer=updateVisit(desk,0,{type:"offer"});
  assert.equal(offer[0].step,"offer");
  assert.equal(offer[0].slot,0);
  assert.equal(alternative(0,offer[0]),2);
  const accept=updateVisit(offer,0,{type:"accept"});
  assert.equal(accept[0].slot,2);
  assert.equal(accept[0].step,"confirmed");
  assert.equal(updateVisit(accept,0,{type:"edit"}),accept);
  assert.deepEqual(updateVisit(accept,0,{type:"reset"}),start);
  assert.equal(updateVisit(desk,0,{type:"accept"})[0].slot,0);
  const last={...desk[0],slot:5};
  assert.equal(alternative(0,last),-1);
  assert.equal(updateVisit([last],0,{type:"offer"})[0].step,"desk");
});
