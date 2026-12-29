import type {Metadata} from "next";
import {ArrowUpRight,ArrowLeft} from "lucide-react";
import Counter from "./Counter";
import "./ember.css";
export const metadata:Metadata={title:"Ember Coffee pickup demo",description:"Try a café pickup from the customer’s phone to a confirmed time at the counter. A Webby studio concept.",alternates:{canonical:"/ember/"}};
export default function Ember(){
 return <section className="wrap case-page">
  <div>
    <a href="/#work" className="inline-link"><ArrowLeft size={16}/> Selected work</a>
    <p className="kicker"><span className="live-dot"/>Studio concept · Café ordering</p>
    <h1>Ember <em>Coffee.</em></h1>
    <p className="intro">A customer wants two coffees at 4:30 pm. How do you take the order without making them wait on the phone?</p>
    <ol className="case-how">
      <li>Choose one or two cups and request a pickup slot.</li>
      <li>Switch to the counter and confirm the time.</li>
      <li>See the ticket the customer can show on arrival.</li>
    </ol>
    <p className="case-note">A working simulation in this tab. It sends no orders or payments.</p>
    <div className="actions"><a href="/?brief=ember#contact" className="pill blue">Discuss your menu <ArrowUpRight size={18}/></a><a className="inline-link" href="/motion/#ember">Watch the film</a></div>
  </div>
  <Counter/>
 </section>;
}
