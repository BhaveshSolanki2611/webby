import {ArrowLeft, ArrowUpRight, Play} from "lucide-react";
import type {ReactNode} from "react";
import type {Film} from "@/data/films";
import "@/app/ember/ember.css";
import "@/app/demos.css";

type Props = {
  film:Film; title:ReactNode; intro:string; steps:readonly string[]; note:string;
  ask:string; children:ReactNode;
};
export default function Case({film,title,intro,steps,note,ask,children}: Props) {
  return <section className="wrap case-page">
    <div className="case-intro">
      <a href="/#demos" className="inline-link"><ArrowLeft size={16}/> All demos</a>
      <p className="kicker"><span className="live-dot"/>Studio concept · {film.category}</p>
      <h1>{title}</h1>
      <p className="intro">{intro}</p>
      <ol className="case-how">{steps.map(s=><li key={s}>{s}</li>)}</ol>
      <p className="case-note">{note}</p>
      <div className="actions">
        <a href="#try" className="pill dark jump-to-demo">Try the demo <span aria-hidden>↓</span></a>
        <a href={"/?brief="+film.id+"#contact"} className="pill blue case-cta">{ask} <ArrowUpRight size={18}/></a>
        <a className="inline-link" href={"/motion/#"+film.id}><span className="play-icon"><Play size={11} fill="currentColor"/></span> Watch the film</a>
      </div>
    </div>
    <div className="case-demo" id="try">{children}</div>
    <a href={"/?brief="+film.id+"#contact"} className="pill blue mobile-cta">{ask} <ArrowUpRight size={18}/></a>
  </section>;
}
