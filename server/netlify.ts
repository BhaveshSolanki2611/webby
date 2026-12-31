import {getStore} from "@netlify/blobs";
import type { Store } from "./store";

// A desk page needs 25 records and one lookahead. Keep that window bounded
// across unordered blob pages, including equal client timestamps.
export function newestKeys(ids:string[],page:{key:string}[],before?:string){
  for(const {key} of page){
    const id=key.slice(6);
    if(!/^\d{13}-[0-9a-f]{32}$/.test(id)||(before&&id>=before)||(ids.length===26&&id<=ids[25]))continue;
    const pos=ids.findIndex(held=>held<=id);
    if(pos===-1)ids.push(id);
    else if(ids[pos]!==id)ids.splice(pos,0,id);
    if(ids.length>26)ids.pop();
  }
}

export function database(context:string): Store {
  const name=context==="production" ? "webby-desk-v1" : "webby-sandbox-v1";
  const blobs=getStore({name,consistency:"strong"});
  return {
    async read(key){
      const row=await blobs.getWithMetadata(key,{type:"text"});
      if(!row) return null;
      if(!row.etag)throw Error("Missing object version");
      return {body:row.data,version:row.etag};
    },
    async add(key,body){return (await blobs.set(key,body,{onlyIfNew:true})).modified;},
    async replace(key,body,version){return (await blobs.set(key,body,{onlyIfMatch:version})).modified;},
    async remove(key){await blobs.delete(key);},
    async ids(before){
      const ids:string[]=[];
      for await(const page of blobs.list({prefix:"brief/",paginate:true})){
        newestKeys(ids,page.blobs,before);
      }
      return ids;
    }
  };
}
