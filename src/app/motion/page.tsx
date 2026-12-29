import type {Metadata} from "next";
import {ArrowUpRight,ArrowLeft} from "lucide-react";
import "./motion.css";
import {social} from "@/data/site";
export const metadata:Metadata={title:"Product films",description:"Short product walkthroughs by Webby, from the first customer question to the final action.",alternates:{canonical:"/motion/"}};
const films=[
 {id:"ember",name:"Two coffees at 4:30",copy:"Customer request, café approval, pickup ticket.",tag:"Café pickup · English",link:"/ember/",cta:"Try the prototype"}
];
export default function Motion(){
 return <section className="wrap film-page">
  <a className="inline-link" href="/#work"><ArrowLeft size={16}/> Selected work</a>
  <div className="film-title"><h1>Product <em>films.</em></h1><a className="pill blue" href="/?brief=motion#contact">Plan a film <ArrowUpRight size={18}/></a></div>
  <div className="film-grid">{films.map(f=><article key={f.id} id={f.id}>
    <video controls playsInline preload="none" poster={"/media/"+f.id+".webp"} aria-label={f.name} width="540" height="960">
      <source src={"/media/"+f.id+".mp4"} type="video/mp4"/>
      <track kind="captions" label="English" srcLang="en" src={"/media/"+f.id+".vtt"}/>
    </video>
    <div><p className="kicker"><span className="live-dot"/>{f.tag} · 20s</p><h2>{f.name}</h2><p>{f.copy}</p>
    <a className="inline-link" href={f.link}>{f.cta} <ArrowUpRight size={17}/></a></div>
  </article>)}</div>
  <p className="film-credit">Original Webby product concepts with AI-assisted imagery and voice. Interfaces show sample data. <a href={social.Instagram} target="_blank" rel="noopener noreferrer">See @webby_websites ↗</a></p>
 </section>;
}
