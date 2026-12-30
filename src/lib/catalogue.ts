// Fictional products and sales desks for the in-tab catalogue demonstration.
export const brands = [
  {name:"Seedhouse", prefix:"SH", desk:["Seed sales", "बीज बिक्री"], size:[10,25,50]},
  {name:"Field Supply", prefix:"FS", desk:["Trade counter", "थोक बिक्री"], size:[25,50,100]},
  {name:"Row & Fold", prefix:"RF", desk:["Bulk packing", "थोक पैकिंग"], size:[100,250,500]}
] as const;
export const crops = [
  {name:["Tomato","टमाटर"], code:"TM", latin:"Solanum lycopersicum", tone:"tomato"},
  {name:["Chilli","मिर्च"], code:"CH", latin:"Capsicum annuum", tone:"chilli"},
  {name:["Okra","भिंडी"], code:"OK", latin:"Abelmoschus esculentus", tone:"okra"}
] as const;

export type Pack = { grams:number; ready:boolean };
export const defaultPacks=()=>brands.map(b=>crops.map((_,i):Pack=>({grams:b.size[i],ready:true})));

export function changePack(packs:Pack[][], firm:number, crop:number, patch:Pack){
  if(!brands[firm] || !crops[crop] || !Number.isInteger(patch.grams) || patch.grams<1 || patch.grams>5000)
    throw new RangeError("A pack must weigh between 1 and 5,000 g.");
  return packs.map((row,i)=>i!==firm?row:row.map((p,j)=>j===crop?{...patch}:p));
}
export type Selection={firm:number;crop:number;dealer:boolean;count:number;lang:0|1};
export function enquire(packs:Pack[][],{firm,crop,dealer,count,lang}:Selection) {
  if(!brands[firm] || !crops[crop] || !Number.isInteger(count)||count<1||count>99)
    throw new RangeError("Check catalogue selection.");
  const b=brands[firm], c=crops[crop], p=packs[firm][crop];
  const sku=b.prefix+"-"+c.code+"-"+p.grams;
  const destination=b.name+" · "+(dealer?["Dealer enquiries","डीलरशिप"][lang]:b.desk[lang]);
  const item=lang ? c.name[1]+" के बीज, "+p.grams+" ग्राम" : c.name[0]+" seeds, "+p.grams+" g";
  const qty=lang ? count+" पैक" : count+(count===1?" pack":" packs");
  const topic=dealer?["Could you share your dealer terms and minimum order?","कृपया डीलरशिप की शर्तें और न्यूनतम ऑर्डर बताएं।"]
    :p.ready?["Could you confirm the price and delivery date?","कृपया कीमत और डिलीवरी की तारीख बताएं।"]
    :["When will the next batch be available?","अगला बैच कब उपलब्ध होगा?"];
  const message=(lang?"नमस्ते ":"Hello ")+b.name+", "+(lang?"मुझे इस उत्पाद की जानकारी चाहिए।":"I’m interested in this product.")+"\n"+item+" × "+qty+" ("+sku+")\n"+topic[lang];
  return {sku,destination,item,qty,message,pack:p};
}
