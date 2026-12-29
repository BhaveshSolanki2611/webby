import {createServer, type IncomingMessage} from "node:http";
import {readFile,stat,mkdir} from "node:fs/promises";
import {createReadStream} from "node:fs";
import {resolve,extname,sep} from "node:path";
import {loadEnvFile} from "node:process";
import {handle} from "../server/http";
import {sqlite} from "./sqlite";
import {Readable} from "node:stream";

try{loadEnvFile(".env.local");}catch{}
const port=Number(process.env.PORT||3477), root=resolve("out");
const types:Record<string,string>={".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".json":"application/json",".xml":"application/xml",".webp":"image/webp",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".ico":"image/x-icon",".txt":"text/plain",".woff2":"font/woff2",".mp4":"video/mp4",".vtt":"text/vtt",".webmanifest":"application/manifest+json"};
const burst=new Map<string,{count:number;until:number}>();
function allow(op:string,req:IncomingMessage){
  const key=op+" "+req.socket.remoteAddress;
  let slot=burst.get(key);
  if(!slot||slot.until<Date.now())burst.set(key,slot={count:0,until:Date.now()+60000});
  return ++slot.count<=(op==="desk"?90:6);
}
async function main() {
  await mkdir(".private",{recursive:true});
  const {storage}=sqlite(".private/inbox.sqlite");
  const config=await readFile("netlify.toml","utf8");
  const csp=config.match(/Content-Security-Policy = "(.+)"/)?.[1]||"default-src 'self'";
  const server=createServer(async(req,res)=>{
    try{
      const host=req.headers.host;
      if(host!=="127.0.0.1:"+port&&host!=="localhost:"+port){res.writeHead(403).end();return;}
      const url=new URL(req.url||"/","http://"+host);
      const path=decodeURIComponent(url.pathname);
      res.setHeader("X-Content-Type-Options","nosniff");
      res.setHeader("Content-Security-Policy",csp);
      if(path.startsWith("/api/")){
        const op=path.slice(5);
        if(!(op==="contact"||op==="desk"||op==="login")){res.writeHead(404).end();return;}
        if(!allow(op,req)){res.writeHead(429).end();return;}
        const init:RequestInit & {duplex:"half"}={method:req.method,headers:req.headers as HeadersInit,duplex:"half"};
        if(req.method==="POST")init.body=Readable.toWeb(req) as ReadableStream;
        const resp=await handle(op,new Request(url,init),{local:true,store:()=>storage,env:process.env});
        res.writeHead(resp.status,Object.fromEntries(resp.headers));
        res.end(Buffer.from(await resp.arrayBuffer()));return;
      }
      if(req.method!=="GET"&&req.method!=="HEAD"){res.writeHead(405).end();return;}
      if(path==="/book"||path==="/book/"){res.writeHead(301,{location:"/#contact"}).end();return;}
      let file=resolve(root,"."+path);
      if(!file.startsWith(root+sep)&&file!==root){res.writeHead(404).end();return;}
      if(!extname(file))file=resolve(file,"index.html");
      if(!file.startsWith(root+sep)){res.writeHead(404).end();return;}
      const size=(await stat(file)).size;
      const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
      const start=Number(range?.[1]||0),end=Math.min(size-1,Number(range?.[2]||size-1));
      if(range && (end<start||start>=size)){res.writeHead(416).end();return;}
      if(range)res.setHeader("Content-Range","bytes "+start+"-"+end+"/"+size);
      res.setHeader("Accept-Ranges","bytes");
      res.setHeader("Content-Type",types[extname(file)]||"application/octet-stream");
      res.setHeader("Content-Length",end-start+1);
      res.setHeader("Cache-Control",path.startsWith("/_next/static/")?"public, max-age=31536000, immutable":"no-store");
      res.writeHead(range?206:200);
      if(req.method==="HEAD"){res.end();return;}
      const stream=createReadStream(file,{start,end});
      stream.on("error",()=>res.destroy());res.on("close",()=>stream.destroy());stream.pipe(res);
    } catch {
      if(res.headersSent){res.destroy();return;}
      res.writeHead(404,{"Content-Type":"text/html"});
      res.end(await readFile(resolve(root,"404.html")).catch(()=>"Page unavailable"));
    }
  });
  server.listen(port,"127.0.0.1",()=>console.log("Webby preview • http://127.0.0.1:"+port));
}
main();
