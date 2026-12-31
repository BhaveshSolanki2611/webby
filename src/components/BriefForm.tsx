"use client";
import { useState,useRef,useEffect, type FormEvent } from "react";
import {ArrowLeft,ArrowRight,ArrowUpRight,Check,CheckCircle2,Paperclip,X} from "lucide-react";
import {services,channels,currencies,startingCurrency,emptyBrief,fileTypes,fileLimit,isLink,type Brief,type Service,type Upload} from "@/data/brief";
import {projectStarter} from "@/lib/project-starter";
import {readPlan} from "@/lib/guide-plans";
import {contact} from "@/data/site";

function serialise(file:File):Promise<Upload> {
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve({type:file.type as Upload["type"],name:file.name,data:String(reader.result).split(",")[1]});
    reader.onerror=()=>reject(Error("Please choose the file again."));
    reader.readAsDataURL(file);
  });
}
export default function BriefForm(){
 const [brief,setBrief]=useState(emptyBrief),[file,setFile]=useState<File|null>(null);
 const [copied,setCopied]=useState(false);
 const [stage,setStage]=useState(1),[error,setError]=useState(""),[busy,setBusy]=useState(false),[ref,setRef]=useState("");
 const id=useRef(""),title=useRef<HTMLHeadingElement>(null),upload=useRef<HTMLInputElement>(null);
 const edit=(patch:Partial<Brief>)=>{setBrief(prev=>({...prev,...patch}));setError("");id.current="";};
 useEffect(()=>{
   const params=new URLSearchParams(location.search);
   const mode=params.get("brief");
   edit({currency:startingCurrency(navigator.language)});
   if(mode==="demo")edit({source:"Free demo",services:["Website"]});
   if(mode==="motion")edit({source:"Motion",services:["Reels & motion"]});
   if(mode==="ember")edit({source:"Ember",services:["Store & bookings"]});
   if(mode==="flow")edit({source:"Pineform",services:["Web app"]});
   if(mode==="visit")edit({source:"Front desk",services:["Store & bookings"]});
   if(mode==="catalogue")edit({source:"Seedhouse",services:["Website"]});
   if(mode==="test")edit({source:"Second Bell",services:["Web app"]});
   const plan=readPlan(params);
   if(plan)edit(plan);
   if(mode==="guide"){
     const key=params.get("service");
     const selection=key&&/^[0-7]$/.test(key)?services[Number(key)]:undefined;
     const draft=params.get("outline")==="1"?projectStarter(selection,params.get("example")||undefined):"";
     edit({source:"Studio guide",services:selection?[selection]:[],message:draft});
   }
   const fromGuide=(e:Event)=>{
     const {service,subject,outline}=(e as CustomEvent<{service?:Service;subject?:string;outline:boolean}>).detail||{};
     setBrief(prev=>({...prev,source:"Studio guide",
       message:prev.message||(outline?projectStarter(service,subject):""),
       services:service&&services.includes(service)&&!prev.services.includes(service)?[...prev.services,service]:prev.services}));
     setStage(1);setRef("");setError("");id.current="";
   };
   window.addEventListener("webby:brief",fromGuide);
   return ()=>window.removeEventListener("webby:brief",fromGuide);
 },[]);
 function changeStage(step:number){
   setStage(step);setError("");
   requestAnimationFrame(()=>{title.current?.focus({preventScroll:true});title.current?.scrollIntoView({block:"center"});});
 }
 const tags=brief.services;
 const useZone=()=>{
   const zone=Intl.DateTimeFormat().resolvedOptions().timeZone;
   if(zone&&!brief.timezone)edit({timezone:zone.replaceAll("_"," ")});
 };
 const phoneRequired=brief.preferred!=="Email";
 const setUpload=(item:File|null)=>{
   setError("");setFile(null);id.current="";
   if(!item)return;
   if(item.size>fileLimit || item.size<12||item.name.length>120||!fileTypes.includes(item.type as Upload["type"])){
     setError("Choose a PDF, JPG or PNG under 1.5 MB with a short filename.");
     if(upload.current)upload.current.value="";
     return;
   }
   setFile(item);
 };
 const send=async (e:FormEvent<HTMLFormElement>)=>{
   e.preventDefault();
   if(busy)return;
   if(stage===1){
    if(!tags.length){setError("Choose at least one service, or select Something else.");return;}
    if(brief.message.trim().length<10){setError("Add a sentence describing what you need.");return;}
    if(brief.link.trim()&&!isLink(brief.link.trim())){setError("Please use a full link starting with https://");return;}
    changeStage(2);return;
   }
   if(!brief.name.trim() || (phoneRequired&&!brief.phone.trim()) || (!phoneRequired&&!brief.email.trim())){setError("Please add your name and preferred contact details.");return;}
   if(brief.phone && (!/^\+?[\d ()-]+$/.test(brief.phone.trim())||!/^\d{7,15}$/.test(brief.phone.replace(/\D/g,"")))){
     setError("Please add a valid phone number, including your country code.");return;
   }
   setError("");setBusy(true);
   try {
     if(!id.current)id.current=Date.now()+"-"+crypto.randomUUID();
     const payload={...brief,requestId:id.current,file:file?await serialise(file):undefined};
     const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),signal:AbortSignal.timeout(22000)});
     if(res.status===429){setError("Please wait a minute before retrying, or use WhatsApp or email.");return;}
     const result=await res.json();
     if(!res.ok||!result.ok||!result.ref){setError(result.error||"Delivery unconfirmed. Retry or use the email link.");return;}
     setCopied(false);setRef(result.ref);setFile(null);setBrief({...emptyBrief(),currency:startingCurrency(navigator.language)});id.current="";
     requestAnimationFrame(()=>{title.current?.focus();});
   }catch{
     setError("We couldn’t confirm delivery. Your brief is still here. Retry or copy it into an email.");
   }finally{setBusy(false);}
 };
 const examples:Partial<Record<Brief["source"],string>>={
   "Front desk":"We run a salon. We need clients to request a time and staff to confirm or offer a new slot.",
   Seedhouse:"We sell through dealers. Each brand needs its own enquiries and our team needs to edit products.",
   Pineform:"We make furniture. We need to track each deposit and know which jobs can go to production.",
   "Second Bell":"We run practice exams. We need a student dashboard with test history and reliable scores.",
   Motion:"We need a 20-second product film for Instagram. It should show how a customer books a visit.",
   "Free demo":"We run a salon. We’d like to see a preview of a booking page for mobile visitors."
 };
 const fallback=[brief.source==="Free demo"?"Free website demo":"Project enquiry",brief.name,brief.business,brief.services.join(", "),brief.message,brief.link,brief.budget&&brief.currency+" "+brief.budget,brief.deadline,brief.preferred,brief.phone,brief.email,brief.timezone].filter(Boolean).join("\n");
 if(ref)return <div className="brief-card receipt" role="status">
   <CheckCircle2 size={46}/><h3 tabIndex={-1} ref={title}>Brief received.</h3><p>Save this reference for your conversation with the studio.</p><strong>{ref}</strong>
   <button type="button" className="copy-receipt" onClick={async()=>{
     try{await navigator.clipboard.writeText(ref);setCopied(true);}
     catch{const node=title.current?.parentElement?.querySelector("strong");if(node)window.getSelection()?.selectAllChildren(node);}
   }}>{copied?"Reference copied ✓":"Copy reference"}</button>
   <p>We’ll review the details and use your preferred contact method. No work or payment has been agreed.</p>
   <button type="button" className="inline-link" onClick={()=>{setRef("");changeStage(1);}}>Send a different enquiry <ArrowRight size={18}/></button>
 </div>;
 return <form id="project-form" className="brief-card" onSubmit={send} method="post" action="/api/contact" aria-label="Project enquiry">
   <div className="form-head"><h3 tabIndex={-1} ref={title}>{stage===1?(brief.source==="Free demo"?"Your website demo":"Your project"):"Your details"}</h3><span>Step {stage} of 2</span></div>
   <div className="progress"><i style={{width:stage===1?"50%":"100%"}}/></div>
   <fieldset disabled={busy} className="brief-content">
     <label className="bot-only" aria-hidden="true">Leave blank<input autoComplete="off" tabIndex={-1} value={brief.company} onChange={e=>edit({company:e.target.value})}/></label>
     {stage===1?<div key="project" className="form-stack">
       <fieldset><legend>What do you need? <span>Select all that apply</span></legend>
         <div className="tags">{services.map(name=><button key={name} type="button" className="tag" aria-pressed={tags.includes(name)} onClick={()=>edit({services:tags.includes(name)?tags.filter(x=>x!==name):[...tags,name]})}>
           {tags.includes(name)&&<Check size={15}/>}{name}</button>)}</div>
       </fieldset>
       <label>Tell us about your idea
         <textarea rows={4} name="message" value={brief.message} required minLength={10} maxLength={3600} placeholder={examples[brief.source]??"We run a café. We’d like customers to order ahead and choose a pickup time."} onChange={e=>edit({message:e.target.value})}/>
       </label>
       <div className="form-two">
         <label>Budget <span>Optional</span><span className="budget-input">
           <select aria-label="Budget currency" value={brief.currency} onChange={e=>edit({currency:e.target.value as Brief["currency"]})}>{currencies.map(s=><option key={s}>{s}</option>)}</select>
           <input name="budget" maxLength={55} value={brief.budget} onChange={e=>edit({budget:e.target.value})} placeholder={brief.currency==="Other"?"Code and amount":"Flexible"}/></span>
         </label>
         <label>Target date <span>Optional</span><input type="date" name="deadline" value={brief.deadline} onChange={e=>edit({deadline:e.target.value})}/></label>
       </div>
       <details className="brief-extra" open={file||brief.link?true:undefined}>
         <summary><Paperclip size={16}/> Add a link or attachment <span>Optional</span></summary>
         <label>Website or reference<input type="url" name="link" maxLength={1024} value={brief.link} onChange={e=>edit({link:e.target.value})} placeholder="https://"/></label>
         <label>Project file <span>PDF, JPG or PNG · up to 1.5 MB</span><input ref={upload} type="file" accept=".png,.pdf,.jpeg,.jpg" onChange={e=>setUpload(e.target.files?.[0]||null)}/></label>
         {file&&<button className="clear-file" type="button" onClick={()=>{setUpload(null);if(upload.current)upload.current.value="";}}><X size={14}/> Remove {file.name}</button>}
         <p>Share only material you have permission to send. Leave out personal IDs, passwords and payment details.</p>
       </details>
     </div>:<div key="details" className="form-stack">
       <details className="check-brief">
         <summary>Review your brief <span>{tags.length} {tags.length===1?"service":"services"}</span></summary>
         <p><b>{tags.join(" · ")}</b></p><p>{brief.message}</p>
         {!!brief.budget&&<p>Budget · {brief.currency} {brief.budget}</p>}
         {!!brief.deadline&&<p>Target date · {brief.deadline}</p>}
         {!!brief.link&&<p>Reference · {brief.link}</p>}
         {!!file&&<p>Attachment · {file.name}</p>}
         <button type="button" className="inline-link" onClick={()=>changeStage(1)}>Edit project details <ArrowLeft size={16}/></button>
       </details>
       <div className="brief-summary"><strong>{tags.join(" · ")}</strong><p>{brief.message}</p>{file&&<small>Attached · {file.name}</small>}</div>
       <div className="form-two">
        <label>Your name<input required autoComplete="name" name="name" maxLength={100} value={brief.name} onChange={e=>edit({name:e.target.value})}/></label>
        <label>Company <span>Optional</span><input name="business" autoComplete="organization" maxLength={140} value={brief.business} onChange={e=>edit({business:e.target.value})}/></label>
       </div>
       <fieldset><legend>How should we reach you?</legend><div className="tags">
         {channels.map(c=><button key={c} type="button" className="tag" aria-pressed={brief.preferred===c} onClick={()=>edit({preferred:c})}>{c}</button>)}
       </div></fieldset>
       <div className="form-two">
         <label>Email {phoneRequired&&<span>Optional</span>}<input type="email" required={!phoneRequired} name="email" autoComplete="email" maxLength={254} value={brief.email} placeholder="you@company.com" onChange={e=>edit({email:e.target.value})}/></label>
         <label>{brief.preferred==="WhatsApp"?"WhatsApp number":"Phone"} {!phoneRequired&&<span>Optional</span>}<input type="tel" required={phoneRequired} name="phone" placeholder="Include country code" autoComplete="tel" value={brief.phone} maxLength={26} onChange={e=>edit({phone:e.target.value})}/></label>
       </div>
       <label>Time zone and best time to call <span>Optional</span><input value={brief.timezone} maxLength={90} placeholder="e.g. London, weekdays after 2 pm" onChange={e=>edit({timezone:e.target.value})}/></label>
       {!brief.timezone&&<button type="button" onClick={useZone} className="use-zone">Use my device’s time zone</button>}
       <label className="agree"><input type="checkbox" required checked={brief.consent} onChange={e=>edit({consent:e.target.checked})}/><span>Webby may store this brief and contact me about this project. <a href="/privacy/" target="_blank" rel="noreferrer">Privacy policy</a></span></label>
     </div>}
     {error&&<div className="form-warning" role="alert">{error}
       {stage===2&&<p><a href={"mailto:"+contact.emailOfficial+"?subject=Project%20enquiry&body="+encodeURIComponent(fallback.slice(0,1200))}>Open email draft</a> · <button type="button" onClick={()=>navigator.clipboard.writeText(fallback).then(()=>setError("Brief copied. Add any attachment manually to your email.")).catch(()=>setError("Please select and copy your brief manually."))}>Copy brief</button></p>}
     </div>}
     <div className="form-bottom">
       {stage===2?<button type="button" className="inline-link" onClick={()=>changeStage(1)}><ArrowLeft size={16}/>Back</button>:<span>No payment required</span>}
       <button className="pill blue" type="submit">{busy?"Sending…":stage===1?"Continue":"Send enquiry"}{stage===1?<ArrowRight size={19}/>:<ArrowUpRight size={19}/>}</button>
     </div>
   </fieldset>
   <button type="button" id="ask-inline" className="guide-inline" onClick={()=>window.dispatchEvent(new Event("webby:ask"))}>Have a question? Ask Webby ↗</button>
   <noscript>Please email {contact.emailOfficial} or contact us on WhatsApp. This form needs JavaScript.</noscript>
 </form>;
}
