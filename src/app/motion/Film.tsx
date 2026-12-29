"use client";

import {useEffect,useRef,useState} from "react";
import {ArrowUpRight,Play} from "lucide-react";
import type {Film as Feature} from "@/data/films";

export default function Film({film:f,portfolio=false}:{film:Feature;portfolio?:boolean}){
  const [hi,setHi]=useState(false);
  const [started,setStarted]=useState(false);
  const [enhance,setEnhance]=useState(false);
  const [unavailable,setUnavailable]=useState(false);
  const clip=useRef<HTMLVideoElement>(null);
  useEffect(()=>setEnhance(true),[]);
  function change(language:boolean) {
    if(hi===language)return;
    clip.current?.pause();
    setUnavailable(false);setStarted(false);setHi(language);
  }
  const stem="/media/"+f.id+(hi?"-hi":"");
  const language=hi?"हिन्दी":"English";
  return <article id={f.id}>
    <div className="film-bar"><span>{f.category}</span>
      {f.id==="ember"?<div className="languages" role="group" aria-label="Coffee film language">
        <button lang="en" aria-pressed={!hi} onClick={()=>change(false)}>EN</button>
        <button lang="hi" aria-pressed={hi} onClick={()=>change(true)}>हिन्दी</button>
      </div>:<span>EN · 20s</span>}
    </div>
    <div className="film-screen">
    <video ref={clip} key={stem} controls={!enhance||started} playsInline preload="none" poster={stem+".webp"}
      aria-label={f.name+" · "+language} width="540" height="960"
      onPlay={e=>{setStarted(true);setUnavailable(false);for(const v of document.querySelectorAll<HTMLVideoElement>(".film-grid video"))if(v!==e.currentTarget)v.pause();}}>
      <source src={stem+".mp4"} type="video/mp4" onError={()=>setUnavailable(true)}/>
      <track kind="captions" label={language} srcLang={hi?"hi":"en"} src={stem+".vtt"}/>
      <a href={stem+".mp4"}>Open the 20-second film</a>
    </video>
    {enhance&&!started&&!unavailable&&<button className="film-play" type="button" aria-label={"Play · 20s · "+f.name+" · "+language} onClick={()=>{
      const video=clip.current;
      if(!video)return;
      video.play().then(()=>video.focus({preventScroll:true})).catch(()=>{if(video===clip.current)setStarted(true);});
    }}><span><Play size={14} fill="currentColor"/>Play · 20s</span></button>}
    {unavailable&&<a className="film-fallback" href={stem+".mp4"}>Open film directly <ArrowUpRight size={18}/></a>}
    </div>
    <div className="film-copy">
      <h2>{f.name}</h2><p>{portfolio?f.technique:f.copy}</p>
      {!portfolio&&<a className="inline-link" href={f.route}>{f.cta} <ArrowUpRight size={17}/></a>}
    </div>
  </article>;
}
