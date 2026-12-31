"use client";
import {ArrowRight,ArrowUp,ArrowUpRight,RotateCcw,X} from "lucide-react";
import {useEffect,useRef,useState} from "react";
import {Mark} from "./Mark";
import {answer,type Answer} from "@/lib/guide";
import {detectLanguage,serviceText,type Language} from "@/lib/guide-language";
import {contact} from "@/data/site";
import {services} from "@/data/brief";

const prompts={
 en:["What’s the cost?","Try your interactive demos","Do you make reels?","Can you build an AI chatbot?","Can I get a free demo?","Outside India?"],
 hinglish:["Kitna kharcha hoga?","Salon ka demo dikhao","Reels banate ho?","AI chatbot bana sakte ho?","Free demo milega?","India ke bahar bhi?"]
};
export default function Guide({close}:{close:()=>void}) {
 const dialog=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null),feed=useRef<HTMLDivElement>(null);
 const active=useRef<AbortController|null>(null);
 const [log,setLog]=useState<{q:string;result:Answer}[]>([]),[pending,setPending]=useState("");
 const [choice,choose]=useState<Language>();
 const latest=log.at(-1)?.result,lang=choice??latest?.language??"en",hi=lang==="hinglish";
 useEffect(()=>{
   const d=dialog.current!;
   d.showModal();input.current?.focus();
   return ()=>{active.current?.abort();d.close();};
 },[]);
 useEffect(()=>{
   const area=feed.current;
   if(!area)return;
   const turn=area.lastElementChild as HTMLElement|null;
   // Align a long answer to its question on small screens.
   const next=turn?turn.getBoundingClientRect().top-area.getBoundingClientRect().top+area.scrollTop-10:0;
   area.scrollTop=!log.length&&!pending?0:Math.min(area.scrollHeight-area.clientHeight,next);
 },[pending,log]);
 function clear(){
   active.current?.abort();active.current=null;setPending("");setLog([]);
   if(input.current){input.current.value="";input.current.focus();}
 }
 async function ask(raw:string){
   const q=raw.trim();
   if(!q||active.current||q.length>420)return;
   const controller=new AbortController();active.current=controller;
   const language=choice??(detectLanguage(q)==="hinglish"?"hinglish":latest?.language??"en");
   setPending(q);if(input.current)input.current.value="";
   try{
     const result=await answer(q,latest?.service,{language,subject:latest?.subject,signal:controller.signal});
     if(!controller.signal.aborted)setLog(old=>[...old.slice(-11),{q,result}]);
   }finally{
     if(active.current===controller){
       active.current=null;setPending("");
       requestAnimationFrame(()=>input.current?.focus({preventScroll:true}));
     }
   }
 }
 function start(outline=false){
   const service=latest?.service,subject=latest?.subject;
   const el=document.getElementById("contact");
   close();
   if(!el){
     const args=new URLSearchParams({brief:"guide"});
     if(service)args.set("service",String(services.indexOf(service)));
     if(outline){args.set("outline","1");if(subject)args.set("example",subject);}
     location.assign("/?"+args.toString()+"#contact");
     return;
   }
   window.dispatchEvent(new CustomEvent("webby:brief",{detail:{service,subject,outline}}));
   location.hash="contact";el.scrollIntoView();
 }
 function openSource(link:string){
   const id=link.split("#")[1];
   if(id){
     const target=document.getElementById(id);
     if(target instanceof HTMLDetailsElement)target.open=true;
   }
   close();
 }
 function changeLanguage(next:Language){
   choose(next);
   input.current?.focus({preventScroll:true});
 }
 const next=latest?.language===lang?latest.followups:prompts[lang].slice(0,2);
 return <dialog ref={dialog} className="guide" aria-labelledby="guide-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current){const b=dialog.current.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close();}}}>
  <div className="guide-head"><div><Mark/><div><h2 id="guide-title">Ask Webby</h2><small>{latest?.device?"On-device AI · Webby sources":"Studio guide · Public sources"}</small></div></div>
   <button onClick={close} className="icon-button" aria-label="Close guide"><X size={20}/></button></div>
  <div className="guide-options" lang={hi?"hi-Latn":"en"}>
    <div role="group" aria-label="Reply language">
     <button type="button" aria-pressed={!hi} onClick={()=>changeLanguage("en")}>English</button>
     <button type="button" aria-pressed={hi} onClick={()=>changeLanguage("hinglish")}>Hinglish</button>
    </div>
    {(!!log.length||!!pending)&&<button type="button" className="guide-reset" onClick={clear}><RotateCcw size={14}/> {hi?"Nayi chat":"Start over"}</button>}
  </div>
  <div className="guide-feed" ref={feed} role="log" aria-label="Conversation" aria-live="polite">
    {!log.length&&!pending&&<>
      <p className="answer" lang={hi?"hi-Latn":"en"}>{hi?"Namaste! Aap kya banana chahte hain? Demo dekh sakte hain ya cost aur timeline pooch sakte hain.":"What would you like to build? Try a working example or ask about cost, timing and working across time zones."}</p>
      <div className="guide-quick">{prompts[lang].map(q=><button key={q} onClick={()=>ask(q)}>{q}</button>)}</div>
    </>}
    {log.map(({q,result},i)=><div key={i+q} className="guide-turn" lang={result.language==="hinglish"?"hi-Latn":"en"}>
      <p className="ask" dir="auto">{q}</p>
      <div className="answer">
       {result.text.split("\n").map((line,j)=>{
        const f=result.sources[j];
        return <div key={j} className="guide-citation"><p>{line}</p>
         {f&&<a href={f.link} onClick={()=>openSource(f.link)}>{f.title} <ArrowUpRight aria-hidden="true" size={14}/></a>}
        </div>;
       })}
       {!result.sources.length&&<a href="/#contact" onClick={close}>{result.language==="hinglish"?"Team se baat karein":"Contact the team"} <ArrowRight size={14}/></a>}
      </div>
      {i===log.length-1&&!pending&&<div className="guide-quick" aria-label="Follow-up questions">{next.map(s=><button key={s} onClick={()=>ask(s)}>{s}</button>)}
        {!!result.sources.length&&result.service&&result.subject&&<button type="button" className="guide-outline" onClick={()=>start(true)}>{hi?"English brief banayein":"Draft my brief"} <ArrowRight aria-hidden="true" size={15}/></button>}</div>}
    </div>)}
    {pending&&<div className="guide-turn"><p className="ask">{pending}</p><p className="answer">{hi?"Webby ki information check kar rahe hain…":"Checking Webby’s information…"}</p></div>}
  </div>
  <div className="guide-tools" lang={hi?"hi-Latn":"en"}>
   {latest?.service&&<span className="guide-context">{hi?"Service":"Selected service"} · {serviceText(latest.service,lang)}</span>}
   <button type="button" onClick={()=>start()}>{hi?"Project shuru karein ↗":"Start a project ↗"}</button>
   <a href={contact.whatsapp} target="_blank" rel="noreferrer">{hi?"WhatsApp par baat ↗":"Talk on WhatsApp ↗"}</a>
  </div>
  <form className="guide-send" onSubmit={e=>{e.preventDefault();void ask(input.current?.value||"");}}>
    <input ref={input} aria-label="Your question" placeholder={hi?"Apna sawaal likhein…":"Ask about your project…"} maxLength={420} autoComplete="off" required/>
    <button type="submit" className="icon-button" disabled={!!pending} aria-label="Ask question"><ArrowUp size={21}/></button>
  </form>
  <p className="guide-foot" lang={hi?"hi-Latn":"en"}>{hi?"Chat isi device par hai. Private details share na karein.":"Chat stays on this device. Keep personal details out."}</p>
 </dialog>;
}
