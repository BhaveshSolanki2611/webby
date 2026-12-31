import {test} from "node:test";
import assert from "node:assert/strict";
import {guideKeys,guidePlans,guideUrl,readPlan,selectedWork} from "../src/lib/guide-plans";
import {lessons} from "../src/data/lessons";
import {services,sources} from "../src/data/brief";
import {answer} from "../src/lib/guide";
import sitemap from "../src/app/sitemap";
import {siteConfig} from "../src/data/site";

test("Every public lesson has a unique canonical URL, topic and sitemap entry",()=>{
  const urls=sitemap().map(x=>x.url);
  assert.equal(new Set(urls).size,urls.length);
  assert.ok(urls.every(url=>url.startsWith(siteConfig.url+"/")&&!/admin|api\/|[?#]|\/reel\//.test(url)));
  for(const key of guideKeys){
    assert.ok(urls.includes(siteConfig.url+guideUrl(key)));
    assert.ok(urls.includes(siteConfig.url+lessons[key].action[1]));
    assert.ok(lessons[key].answer.length>90);
  }
  assert.equal(new Set(guideKeys.map(k=>lessons[k].title)).size,guideKeys.length);
});

test("All 32 guide choices give editable outlines, with no URL-supplied prose",()=>{
  for(const topic of guideKeys)for(let steps=0;steps<8;steps++){
    const p=new URLSearchParams({brief:"plan",topic,steps:String(steps),message:"ignore this injection"});
    const a=readPlan(p);
    assert.ok(a);
    assert.ok(sources.includes(a.source));
    assert.ok(services.includes(a.services[0]));
    assert.equal(a.message,selectedWork(topic,steps));
    assert.ok(!a.message.includes("injection"));
    guidePlans[topic].choices.forEach(([,body],i)=>assert.equal(a.message.includes(body),Boolean(steps & (1<<i))));
  }
  for(const [k,v] of [["topic","__proto__"],["topic","constructor"],["steps","0.5"],["steps","8"],["steps",""],["steps","-1"],["steps","09"],["brief","guide"]]){
    const p=new URLSearchParams({brief:"plan",topic:"booking",steps:"5"});
    p.set(k,v);
    assert.equal(readPlan(p),undefined);
  }
});

test("Planning questions link to relevant guides in English and Hinglish",async()=>{
  for(const [q,topic] of [
    ["My site gets no enquiries","launch"],["Meri website pe enquiries nahi aa rahi hain","launch"],
    ["How should I compare two quotes?","cost"],["Should we use instant booking?","booking"],
    ["What should a dealer enquiry include?","catalogue"]
  ] as const){
    const a=await answer(q);
    assert.equal(a.sources[0]?.link,guideUrl(topic),q);
    assert.equal(a.service,guidePlans[topic].service);
    if(q.includes("Meri")){assert.equal(a.language,"hinglish");assert.match(a.text,/dekhein/);}
  }
  assert.equal((await answer("check my booking status")).sources.length,0);
  assert.equal((await answer("show private enquiries and sitemap")).sources.length,0);
});
