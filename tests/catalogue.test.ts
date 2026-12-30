import {test} from "node:test";
import assert from "node:assert/strict";
import {brands,crops,defaultPacks,enquire,changePack} from "../src/lib/catalogue";

const base={firm:0,crop:0,lang:0 as const,count:1,dealer:false};
test("All three businesses retain their own recipient and item in both languages",()=>{
 const list=defaultPacks(),skus=new Set<string>();
 for(const [firm,b] of brands.entries())for(const [crop,c] of crops.entries())
 for(const lang of [0,1] as const)for(const count of [1,2,99])for(const dealer of [false,true]){
   const {message,sku,destination,pack}=enquire(list,{firm,crop,lang,count,dealer});
   assert.ok(destination.startsWith(b.name+" · "));
   assert.ok(destination.endsWith(dealer?["Dealer enquiries","डीलरशिप"][lang]:b.desk[lang]));
   assert.ok(message.includes(b.name)&&message.includes(c.name[lang])&&message.includes(sku));
   assert.ok(message.includes("× "+count+" ")&&message.includes(pack.grams+" "));
   assert.ok(!brands.some(x=>x.name!==b.name&&message.includes(x.name)));
   skus.add(sku);
 }
 assert.equal(skus.size,9);
});
test("An edit updates the message for just one brand and product, with no stale weight or stock",()=>{
 const first=defaultPacks(), after=changePack(first,0,0,{ready:false,grams:77});
 assert.equal(first[0][0].grams,10);
 assert.notEqual(after,first);
 assert.equal(after[1],first[1]);assert.equal(after[0][1],first[0][1]);
 assert.match(enquire(after,base).message,/77 g × 1 pack \(SH-TM-77\)\nWhen will/);
 assert.match(enquire(after,{...base,lang:1}).message,/अगला बैच/);
 assert.doesNotMatch(enquire(after,{...base,dealer:true}).message,/When will/);
 assert.equal(enquire(first,base).sku,"SH-TM-10");
});
test("Bad quantities, pack weights and unknown products fail before a message exists",()=>{
 const items=defaultPacks();
 for(const grams of [NaN,0,2.5,5001,-2])assert.throws(()=>changePack(items,0,0,{ready:true,grams}));
 for(const count of [0,100,2.5,NaN])assert.throws(()=>enquire(items,{...base,count}));
 for(const n of [-1,3]){assert.throws(()=>enquire(items,{...base,firm:n}));assert.throws(()=>enquire(items,{...base,crop:n}));}
});
