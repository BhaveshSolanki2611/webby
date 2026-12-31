import {ArrowUpRight} from "lucide-react";
import {pageMeta} from "@/lib/page-meta";
import {guideKeys,guidePlans,guideUrl} from "@/lib/guide-plans";
import {lessons} from "@/data/lessons";
import "./guides.css";

export const metadata=pageMeta("/guides/","Website planning guides for business owners",
  "Compare website quotes, troubleshoot missing enquiries and plan bookings or a product catalogue. Try working examples and build an editable project outline.");

export default function Guides(){
  return <div className="wrap guide-library">
    <header>
      <p className="kicker"><span className="live-dot"/>Studio guides</p>
      <h1>Before you <em>build.</em></h1>
      <p className="intro">A question, a working example and an outline you can take to your team.</p>
    </header>
    <nav aria-label="Website planning guides">
      {guideKeys.map((key,i)=><a key={key} href={guideUrl(key)}>
        <span>0{i+1} &nbsp; / &nbsp; {guidePlans[key].label}</span>
        <div><h2>{guidePlans[key].question}</h2><p>{lessons[key].description}</p></div>
        <ArrowUpRight size={32}/>
      </a>)}
    </nav>
  </div>;
}
