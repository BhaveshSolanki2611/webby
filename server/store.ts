import { randomBytes, createCipheriv, createDecipheriv, createHmac, createHash, timingSafeEqual } from "node:crypto";

export interface Row { body:string; version:string }
export interface Store {
  read(key:string):Promise<Row|null>;
  add(key:string,body:string):Promise<boolean>;
  replace(key:string,body:string,version:string):Promise<boolean>;
  remove(key:string):Promise<void>;
  ids(before?:string):Promise<string[]>;
}
export const sha256 = (raw:string) => createHash("sha256").update(raw).digest("hex");
export function equal(a:string,b:string) {
  const x=Buffer.from(a),y=Buffer.from(b);
  return x.length===y.length && timingSafeEqual(x,y);
}
export function vault(storage:Store, master:string) {
  if(!/^[0-9a-f]{64}$/.test(master)) throw Error("Key not provisioned");
  const derive=(purpose:string)=>createHmac("sha256", Buffer.from(master,"hex")).update("webby/v1/"+purpose).digest();
  const key=derive("storage");
  const mac=(text:string)=>createHmac("sha256",derive("index")).update(text).digest("hex");
  function seal(id:string,value:unknown) {
    const iv=randomBytes(12);
    const enc=createCipheriv("aes-256-gcm",key,iv);
    enc.setAAD(Buffer.from(id));
    const payload=Buffer.concat([enc.update(JSON.stringify(value),"utf8"),enc.final()]);
    return "v1."+Buffer.concat([iv,enc.getAuthTag(),payload]).toString("base64url");
  }
  async function read<T>(id:string) {
    const row=await storage.read(id);
    if(!row) return null;
    if(!row.body.startsWith("v1.")) throw Error("Unknown version");
    const data=Buffer.from(row.body.slice(3),"base64url");
    const dec=createDecipheriv("aes-256-gcm",key,data.subarray(0,12));
    dec.setAAD(Buffer.from(id));dec.setAuthTag(data.subarray(12,28));
    const value=Buffer.concat([dec.update(data.subarray(28)),dec.final()]);
    return {value:JSON.parse(value.toString("utf8")) as T,version:row.version};
  }
  return {
    mac,read,
    add:(id:string,value:unknown)=>storage.add(id,seal(id,value)),
    replace:(id:string,value:unknown,version:string)=>storage.replace(id,seal(id,value),version),
    remove:(id:string)=>storage.remove(id),
    ids:(before?:string)=>storage.ids(before)
  };
}
export type Vault = ReturnType<typeof vault>;
