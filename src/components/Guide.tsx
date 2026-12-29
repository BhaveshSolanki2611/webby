"use client";
import {ArrowRight,ArrowUp,ArrowUpRight,X} from "lucide-react";
import {useEffect,useRef,useState} from "react";
import {Mark} from "./Mark";
import {answer,type Answer} from "@/lib/guide";
import {contact} from "@/data/site";

const prompts=["What’s the cost?","Can I get a free demo?","Do you make reels?","Can you build an AI chatbot?"];
export default function Guide({close}:{close:()=>void}) {
 const dialog=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null),feed=useRef<HTMLDivElement>(null);
 const [log,setLog]=useState<{q:string;result:Answer}[]>([]),[pending,setPending]=useState("");
 const latest=log.at(-1)?.result;
 useEffect(()=>{
   const d=dialog.current!;
   d.showModal();input.current?.focus();
   return ()=>d.close();
 },[]);
 useEffect(()=>{if(feed.current)feed.current.scrollTop=feed.current.scrollHeight;},[pending,log]);
 async function ask(raw:string){
   const q=raw.trim();
   if(!q||pending)return;
   setPending(q);if(input.current)input.current.value="";
   const result=await answer(q,latest?.service);
   setLog(old=>[...old.slice(-14),{q,result}]);setPending("");
   requestAnimationFrame(()=>input.current?.focus());
 }
 function start() {
   close();
   const el=document.getElementById("contact");
   if(!el){location.assign("/?brief=guide#contact");return;}
   window.dispatchEvent(new CustomEvent("webby:brief",{detail:latest?.service}));
   location.hash="contact";el.scrollIntoView();
 }
 return <dialog ref={dialog} className="guide" aria-labelledby="guide-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current){const b=dialog.current.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close();}}}>
  <div className="guide-head"><div><Mark/><div><h2 id="guide-title">Ask Webby</h2><small>Studio guide · {latest?.device?"On-device AI":"Public sources"}</small></div></div>
    <button onClick={close} className="icon-button" aria-label="Close guide"><X size={20}/></button></div>
  <div className="guide-feed" ref={feed} role="log" aria-live="polite">
    <p className="answer">Hi! What are you looking to build? I can help you explore services, see examples or plan a first conversation with Webby.</p>
    {!log.length&&!pending&&<div className="guide-quick">{prompts.map(q=><button key={q} onClick={()=>ask(q)}>{q}</button>)}</div>}
    {log.map(({q,result},i)=><div key={i+q} style={{display:"grid",gap:12}}>
      <p className="ask">{q}</p>
      <div className="answer">{result.text.split("\n").map((line,j)=><p key={j}>{line}</p>)}
       {result.sources.map(f=><a key={f.id} href={f.link} onClick={()=>{close();const node=document.getElementById(f.link.split("#")[1]);if(node instanceof HTMLDetailsElement)node.open=true;}}>{f.title} <ArrowUpRight size={14}/></a>)}
       {!result.sources.length&&<a href="/#contact" onClick={close}>Contact the team <ArrowRight size={14}/></a>}
      </div>
    </div>)}
    {pending&&<><p className="ask">{pending}</p><p className="answer">Checking Webby’s information…</p></>}
  </div>
  <div className="guide-tools"><button type="button" onClick={start}>Start a project ↗</button><a href={contact.whatsapp} target="_blank" rel="noreferrer">Talk on WhatsApp ↗</a></div>
  <form className="guide-send" onSubmit={e=>{e.preventDefault();ask(input.current?.value||"");}}>
    <input ref={input} aria-label="Your question" placeholder="Ask about your project…" maxLength={420} autoComplete="off" required/>
    <button type="submit" className="icon-button" disabled={!!pending} aria-label="Ask question"><ArrowUp size={21}/></button>
  </form>
  <p className="guide-foot">On this device only. Keep private details out of chat.</p>
 </dialog>;
}
