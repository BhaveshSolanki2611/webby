import {ArrowRight,ArrowUpRight,Check,ChevronRight} from "lucide-react";
import {guideKeys,guideUrl,guidePlans,type GuideKey} from "@/lib/guide-plans";
import {lessons} from "@/data/lessons";
import {siteConfig} from "@/data/site";
import {pageMeta} from "@/lib/page-meta";
import Plan from "./Plan";
import "./guides.css";

export function lessonMeta(key:GuideKey) {
  const {title,description}=lessons[key];
  return pageMeta(guideUrl(key),title,description);
}

function Figure({topic}:{topic:GuideKey}) {
  // Realistic examples are also explained as text directly beside each illustration.
  return <div className={"lesson-picture art-"+topic} aria-hidden="true">
    {topic==="booking"&&<div className="tickets">
      <div><span>Requested</span><strong>3:15</strong><small>pm</small></div>
      <div><span>Accepted</span><strong>5:00</strong><small>pm</small></div>
    </div>}
    {topic==="catalogue"&&<div className="order-slip">
      <div/><span>Seedhouse &nbsp; / &nbsp; SH-TM-25</span><strong>Tomato seeds</strong>
      <p>25 g <em>×</em> 2 packs</p><b>Dealer enquiry <ArrowUpRight size={20}/></b>
    </div>}
    {topic==="launch"&&<div className="trail">
      <span>01 &nbsp; Google search</span><span>02 &nbsp; Café pickup demo</span>
      <span>03 &nbsp; Project enquiry <Check size={21}/></span>
    </div>}
    {topic==="cost"&&<div className="estimate-slip">
      <span>Illustration &nbsp; / &nbsp; Year one</span>
      <p>Build <b>2,000</b></p><p>12 × 30 <b>360</b></p><strong>Total <b>2,360</b></strong>
    </div>}
  </div>;
}

export default function Lesson({topic}:{topic:GuideKey}){
  const {label}=guidePlans[topic];
  const l=lessons[topic];
  const here=siteConfig.url+guideUrl(topic);
  const author={"@type":"Organization",name:siteConfig.name,url:siteConfig.url};
  const schema={"@context":"https://schema.org","@graph":[
    {"@type":"Article",headline:l.title,author,publisher:author,mainEntityOfPage:here,description:l.description,inLanguage:"en"},
    {"@type":"BreadcrumbList",itemListElement:[["Webby",siteConfig.url+"/"],["Guides",siteConfig.url+"/guides/"],[label,here]].map(([name,item],i)=>({"@type":"ListItem",position:i+1,name,item}))}
  ]};
  return <article className="wrap lesson">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <nav aria-label="Breadcrumb" className="trail-nav">
      <a href="/">Webby</a><ChevronRight aria-hidden="true"/><a href="/guides/">Guides</a><ChevronRight aria-hidden="true"/><span aria-current="page">{label}</span>
    </nav>
    <header className="lesson-hero">
      <div>
        <h1>{l.heading[0]} <em>{l.heading[1]}</em></h1>
        <p className="intro">{l.answer}</p>
        <a className="inline-link" href="#plan">Build a project outline <ArrowUpRight size={19}/></a>
      </div>
      <Figure topic={topic}/>
    </header>
    <div className="lesson-copy">
      <aside className="lesson-example" aria-label="Try a working example">
        <p className="kicker"><span className="live-dot"/>Try it yourself</p>
        <p>{l.example}</p>
        <a className="inline-link" href={l.action[1]}>{l.action[0]} <ArrowRight size={18}/></a>
      </aside>
      <div className="lesson-body">
        {l.sections.map(({heading,paragraphs})=><section key={heading}>
          <h2>{heading}</h2>
          {paragraphs.map(p=><p key={p}>{p}</p>)}
        </section>)}
        {topic==="launch"&&<p className="further">Google’s instructions cover <a href="https://support.google.com/webmasters/answer/9012289?hl=en">how to inspect a URL</a> and <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap">how to submit a sitemap</a>.</p>}
        <div className="check-list"><h2>Before you launch</h2>
          <ul>{l.checks.map(c=><li key={c}><Check aria-hidden="true" size={20}/>{c}</li>)}</ul>
        </div>
      </div>
    </div>
    <Plan topic={topic}/>
    <nav aria-label="More guides" className="other-lessons">
      <p className="kicker">More guides</p>
      {guideKeys.filter(k=>k!==topic).map(key=><a key={key} href={guideUrl(key)}>{guidePlans[key].question}<ArrowRight size={20}/></a>)}
    </nav>
  </article>;
}
