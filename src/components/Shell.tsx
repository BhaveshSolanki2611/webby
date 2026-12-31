"use client";
import {useEffect, useRef, useState} from "react";
import {usePathname} from "next/navigation";
import dynamic from "next/dynamic";
import {ArrowUpRight,Menu,X,ArrowUp,MessageCircle} from "lucide-react";
import {nav,contact,social} from "@/data/site";
import {Logo} from "./Mark";

const Chat = dynamic(()=>import("./Guide"),{ssr:false});

export default function Shell({children,buildYear}:{children:React.ReactNode;buildYear:number}) {
  // During the New Year crossover the reader may be a calendar year ahead of
  // the exported HTML. Match the server on first paint, then use local time.
  const [year,setYear]=useState(buildYear);
  useEffect(()=>setYear(new Date().getFullYear()),[]);
  const path=usePathname();
  const [menu,setMenu]=useState(false);
  const [chat,setChat]=useState(false);
  const [compact,setCompact]=useState(false),[contactVisible,setContactVisible]=useState(false);
  useEffect(()=>{
    // A proof link can land directly on a closed FAQ or service panel.
    function reveal(){
      const node=document.getElementById(window.location.hash.slice(1));
      if(node instanceof HTMLDetailsElement&&!node.open){
        node.open=true;
        requestAnimationFrame(()=>node.scrollIntoView({block:"start"}));
      }
    }
    reveal();window.addEventListener("hashchange",reveal);
    return ()=>window.removeEventListener("hashchange",reveal);
  },[path]);
  useEffect(()=>{
    if(path?.startsWith("/admin")||path==="/reel"||path==="/reel/")return;
    const handleScroll=()=>setCompact(window.scrollY>140);
    const form=document.querySelector("#contact, .case-page, .film-grid, .seed-shop, .appt");
    if(!form)setContactVisible(false);
    const observer=new IntersectionObserver(([e])=>setContactVisible(e.isIntersecting));
    if(form)observer.observe(form);
    handleScroll();
    const show=()=>setChat(true);
    window.addEventListener("scroll",handleScroll,{passive:true});window.addEventListener("webby:ask",show);
    return ()=>{observer.disconnect();window.removeEventListener("scroll",handleScroll);window.removeEventListener("webby:ask",show);};
  },[path]);
  const trigger=useRef<HTMLButtonElement>(null),openGuide=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!menu)return;
    function escape(e:KeyboardEvent){if(e.key==="Escape"){setMenu(false);trigger.current?.focus();}}
    document.addEventListener("keydown",escape);
    return ()=>document.removeEventListener("keydown",escape);
  },[menu]);
  if(path?.startsWith("/admin")||path==="/reel"||path==="/reel/")return children;
  const reading=path==="/guides"||path.startsWith("/guides/");
  const help=(
    <button className={reading?"reading-help":"chat-open"+(compact?" compact-guide":"")+(contactVisible?" at-form":"")} ref={openGuide} aria-label="Ask Webby" aria-haspopup="dialog" aria-expanded={chat} onClick={()=>{setMenu(false);setChat(true);}}>
      <MessageCircle size={21}/><span>Ask Webby</span>
    </button>
  );
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <header className="mast" onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setMenu(false);}}>
      <div className="wrap mast-in">
        <Logo/>
        <nav id="topNav" className={menu?"site-nav open":"site-nav"} aria-label="Main">
          {nav.map(([name,href])=><a href={href} key={href} onClick={()=>setMenu(false)}>{name}</a>)}
          <a href="/motion/" className="mob-only">Motion reel</a>
        </nav>
        <div className="top-cta">
          {reading&&help}
          <a className="pill dark compact" href="/#contact" onClick={()=>setMenu(false)}>Let’s talk <ArrowUpRight size={18}/></a>
          <button ref={trigger} type="button" className="mob-only icon-button" aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu} aria-controls="topNav" onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button>
        </div>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="wrap foot">
      <div className="foot-main">
        <div><Logo/><p>Independent digital studio<br/>New Delhi, India</p></div>
        <div><strong>Studio</strong>{nav.map(([name,url])=><a key={url} href={url}>{name}</a>)}<a href="/motion/">Motion reel</a>
          <a href="/guides/">Planning guides</a>
          <button type="button" className="foot-guide" id="foot-guide" aria-haspopup="dialog" onClick={()=>setChat(true)}>Ask the studio</button></div>
        <div><strong>Follow Webby</strong>
          <a href={social.Instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight/></a>
          <a href={social.YouTube} target="_blank" rel="noopener noreferrer">YouTube <ArrowUpRight/></a>
          <strong>Founder</strong>
          <a href={social.GitHub} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight/></a>
          <a href={social.LinkedIn} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight/></a>
        </div>
        <div className="foot-contact"><strong>Get in touch</strong><a href={"mailto:"+contact.emailOfficial}>{contact.emailOfficial}</a>
          <a href={contact.whatsapp}>WhatsApp {contact.phone} <ArrowUpRight/></a><a href={social.Instagram}>@webby_websites</a></div>
      </div>
      <div className="legal"><small>© {year} Webby</small><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="#main">Back to top <ArrowUp/></a></div>
    </footer>
    {!reading&&help}
    {chat&&<Chat close={()=>{setChat(false);if(contactVisible)(document.getElementById("ask-inline")||document.getElementById("foot-guide"))?.focus({preventScroll:true});else openGuide.current?.focus({preventScroll:true});}}/>}
  </>;
}
