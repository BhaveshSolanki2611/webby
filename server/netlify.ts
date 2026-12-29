import {getStore} from "@netlify/blobs";
import type { Store } from "./store";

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
        for(const {key} of page.blobs){
          const id=key.slice(6);
          if(!before || id<before) ids.push(id);
        }
      }
      return ids.sort().reverse().slice(0,26);
    }
  };
}
