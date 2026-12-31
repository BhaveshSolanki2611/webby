import {pageMeta} from "@/lib/page-meta";
import {ArrowUpRight, ArrowLeft} from "lucide-react";
import {social} from "@/data/site";
import {films} from "@/data/films";
import Film from "./Film";
import "./motion.css";

export const metadata=pageMeta("/motion/",
  "Short product videos and interactive demos",
  "Watch three 20-second examples for café ordering, workshop approvals and online exams. Try the product shown in each vertical video.",true);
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
