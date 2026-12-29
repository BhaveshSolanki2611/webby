import type {Metadata} from "next";
import {ArrowUpRight, ArrowLeft} from "lucide-react";
import {social} from "@/data/site";
import {films} from "@/data/films";
import Film from "./Film";
import "./motion.css";

export const metadata:Metadata={title:"Product films",description:"Watch three 20-second films about a coffee order, a workshop and a test result. Try each product yourself.",alternates:{canonical:"/motion/"},
  openGraph:{title:"Product films · Webby",description:"Watch three short films and try the products they show.",images:[{url:"/film-cover.jpg",width:1200,height:630,alt:"Three short product films from Webby"}]},
  twitter:{card:"summary_large_image",title:"Product films · Webby",images:["/film-cover.jpg"]}};
export default function Motion(){
  return <section className="wrap film-page">
    <a className="inline-link" href="/#work"><ArrowLeft size={16}/> Selected work</a>
    <div className="film-title"><h1>Product <em>films.</em></h1><a className="pill blue" href="/?brief=motion#contact">Plan a film <ArrowUpRight size={18}/></a></div>
    <div className="film-grid">{films.map(f=><Film film={f} key={f.id}/>)}</div>
    <div className="film-credit">
      <p>Three 20-second studio concepts with sample data. We animated the interfaces, workshop and keyboard, and used AI for the café footage, voice and sound.</p>
      <a href={social.Instagram} target="_blank" rel="noopener noreferrer">@webby_websites ↗</a>
    </div>
  </section>;
}
