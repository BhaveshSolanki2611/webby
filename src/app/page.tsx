import {ArrowUpRight,ArrowDown,Plus,ArrowRight,Play,Check} from "lucide-react";
import {siteConfig as site,contact,social} from "@/data/site";
import {capabilities,questions,people} from "@/data/studio";
import {films} from "@/data/films";
import {projects,analystTitle} from "@/data/projects";
import BriefForm from "@/components/BriefForm";
import {guideKeys,guidePlans,guideUrl} from "@/lib/guide-plans";
import {pageMeta} from "@/lib/page-meta";

export const metadata={
  ...pageMeta("/",site.title,site.description),
  // The public tag is scoped to this hostname. Do not claim other installations.
  ...(site.url==="https://webby-websites.netlify.app"?{verification:{google:"EpziylTMBZDNI_u_Op3uxcxyjU-aERuw3JWiiM2YeBA"}}:{})
};

const showcases=[
  {id:"ember",name:"Ember Coffee",type:"Ordering experience · Motion",note:"Studio concept",url:"/ember/",image:"ember",alt:"Two Ember cups in afternoon sunlight"},
  {id:"digital-twin",name:"Digital Twin",type:"Interactive 3D · Engineering",note:"Founder project",image:"twin",alt:"A silver impeller rendered against bright orange"},
  {id:"ask-my-pdf",name:"PDF Support Copilot",type:"Document search · AI",note:"Founder project"},
  {id:"analyst-portfolio",name:analystTitle,type:"Web design · Development",note:"Client project"}
];
const more = [
  ["Robotronix","Product site","robotronix"],["Credit Card Advisor","Recommendation app","credit-card-rec"],
  ["Digital Twin Viewer","3D on the web","digital-twin"],["Solana Token Platform","Web3 interface","solana-token"],
  ["ShadowWallet","Source repository","shadow-wallet"],["Movie discovery","Search & discovery","react-movie"],["WeatherWave","Data visualisation","weatherwave"]
];

function ProjectArt({id}:{id:string}){
  if(id==="ask-my-pdf")return <div aria-hidden="true" className="pdf-art">
    <div className="paper-stack"><div/><div/><div/><div/><div/><div/><div className="paper">
      <span>Support handbook</span><b>02.</b>
      <i/><i/><i/><i/><i/><i/><i/><i/>
    </div></div>
    <div className="excerpt"><span><Check size={15}/> Source found</span>Page 12&nbsp; ↗</div>
  </div>;
  return <div className="analyst-art" aria-hidden="true">
    <div className="analyst-type"><small>Portfolio</small> Data <em>Analyst</em></div>
    <div className="analyst-chart">{[19,24,27,32,39,55,68,80,87,71,59,44,36,40,46,55,82,99,96,84,64,51,46,43,51,65,82,103,115].map((h,i)=><i key={i} style={{height:h+"%"}}/>)}</div>
  </div>;
}
function Work(){
 return <section className="wrap work" id="work">
  <div className="work-line">
    <h2>Selected work<span className="period">.</span></h2>
    <a className="inline-link" href="/motion/"><span className="play-icon"><Play size={12} fill="currentColor"/></span> Watch our films <ArrowUpRight size={17}/></a>
  </div>
  <div className="work-grid">
    {showcases.map(({name,id,type,note,url,image,alt})=>{
      const href=url??projects.find(p=>p.id===id)!.liveUrl!;
      const external=href.startsWith("https:");
      return <article key={id}><a className="case-link" href={href} target={external?"_blank":undefined} rel={external?"noopener noreferrer":undefined}>
        <div className="case-art">
          {image?<img width="1400" height="933" loading="lazy" src={"/"+image+".webp"} srcSet={"/"+image+"-s.webp 640w, /"+image+".webp 1400w"} sizes="auto, (max-width: 740px) 88.8vw, (min-width: 1640px) 710px, 44vw" alt={alt}/>:<ProjectArt id={id}/>}
          <span className="work-button">{external?<ArrowUpRight/>:<ArrowRight/>}</span>
        </div>
        <div className="case-description"><div><h3>{name}</h3><p>{type}</p></div><small>{note}</small>{external&&<span className="sr-only">Opens in a new tab</span>}</div>
      </a></article>;
    })}
  </div>
  <details className="more-projects">
    <summary>More from the founder’s portfolio <Plus/></summary>
    <div>{more.filter(row=>row[2]!=="digital-twin").map(([name,type,id])=>{
      const project=projects.find(p=>p.id===id)!;
      return <a key={id} href={project.liveUrl||project.repoUrl} target="_blank" rel="noopener noreferrer"><b>{name}</b><span>{type}</span><ArrowUpRight/></a>;
    })}</div>
  </details>
 </section>;
}
function Contact(){
 return <section className="inquire" id="contact">
  <div className="wrap two-col">
    <div className="contact-copy">
      <p className="kicker">Get in touch</p>
      <h2>What’s <br/>on your <em>mind?</em></h2>
      <p>What should a customer be able to do? Share your goal, time zone and any deadline. We’ll review your brief and suggest a next step.</p>
      <a className="direct" href={"mailto:"+contact.emailOfficial}>{contact.emailOfficial}<ArrowUpRight size={19}/></a>
      <a className="direct" target="_blank" rel="noreferrer" href={contact.whatsapp}>WhatsApp · {contact.phone}<ArrowUpRight size={19}/></a>
      {contact.calLink&&/^[a-zA-Z0-9-]+\/[a-zA-Z0-9-]+$/.test(contact.calLink)&&<a className="direct" href={"https://cal.com/"+contact.calLink}>Schedule a call <ArrowUpRight size={19}/></a>}
    </div>
    <BriefForm/>
  </div>
 </section>;
}
const org={"@context":"https://schema.org","@type":"Organization",name:"Webby",url:site.url,description:site.description,logo:site.url+"/icon.svg",email:contact.emailOfficial,telephone:contact.phone,
 areaServed:"Worldwide",address:{"@type":"PostalAddress",addressLocality:"New Delhi",addressCountry:"IN"},sameAs:[social.Instagram,social.YouTube],
 founder:people.map(p=>({"@type":"Person",name:p.name,jobTitle:p.role})),knowsAbout:capabilities.map(x=>x.name)};
export default function Home(){
 return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(org).replace(/</g,"\\u003c")}}/>
  <section className="wrap hero" aria-labelledby="hero-heading">
   <div className="hero-text">
    <p className="kicker"><span className="live-dot"/>New Delhi studio · Working worldwide</p>
    <h1 id="hero-heading">Websites, apps<br/>&amp; <em>motion.</em></h1>
    <p className="intro">We build booking websites, business apps and short product films for teams around the world.</p>
    <div className="actions">
      <a className="pill blue" href="#contact">Start a project <ArrowUpRight size={21}/></a>
      <a className="inline-link" href="#work">Explore work <ArrowDown size={18}/></a>
    </div>
   </div>
   <div className="fold" aria-hidden="true"><img width="1400" height="933" fetchPriority="high" src="/fold.webp" srcSet="/fold-s.webp 640w, /fold.webp 1400w" sizes="(max-width:740px) min(83.5vw, 465px), (min-width:1640px) 750px, 46vw" alt=""/></div>
  </section>
  <Work/>
  <section id="demos" className="wrap demo-band">
    <div className="work-line">
      <h2>Try it <em>yourself.</em></h2>
      <p>Five studio demos. No sign-in needed.</p>
    </div>
    <div className="demo-links">
      {films.map(f=><a key={f.id} href={f.route}>
        <div><img src={f.image} alt="" loading="lazy" width="820" height="598"/></div>
        <p>{f.category}</p>
        <h3>{f.brand}</h3>
        <span className="inline-link">{f.cta} <ArrowRight size={17}/></span>
      </a>)}
      <a href="/catalogue/">
        <div className="seed-cover"><img src="/media/seed-stock-s.webp" alt="" loading="lazy" width="1200" height="400"/></div>
        <p>Agriculture &amp; distribution</p>
        <h3>Seedhouse</h3>
        <span className="inline-link">Try the catalogue <ArrowRight size={17}/></span>
      </a>
    </div>
    <a href="/appointment/" className="visit-link">
      <div className="visit-mini" aria-hidden="true"><img src="/media/appointment-mini.webp" alt="" loading="lazy" decoding="async"/></div>
      <div><p>Salons · Dental clinics · Cafés · Gyms</p><h3>From request to confirmed visit</h3></div>
      <span className="inline-link">Try the front desk <ArrowRight size={17}/></span>
    </a>
  </section>
  <section className="wrap band two-col" id="services">
    <div><p className="kicker"><span className="live-dot"/>Services</p><h2>What we <br/><em>make.</em></h2></div>
    <div className="accordion">{capabilities.map(({name,copy,items},i)=><details key={name} id={"service-"+i} name="services" open={i===0}>
      <summary><small>0{i+1}</small>{name}<Plus/></summary>
      <p>{copy}</p><p className="subtle">{items}</p>
    </details>)}</div>
  </section>
  <section className="process" id="why">
   <div className="wrap" id="how-it-works">
    <div className="process-head"><h2>See it <em>before</em><br/>you commit.</h2><a href="/?brief=demo#contact" className="pill white">Request a free website demo <ArrowUpRight size={19}/></a></div>
    <ol>
     <li><span>01 &nbsp; / &nbsp; Discovery</span><h3>Tell us the goal.</h3><p>More enquiries, simpler checkout or fewer phone calls? We’ll map the step that matters most.</p></li>
     <li><span>02 &nbsp; / &nbsp; Demo</span><h3>Try the first flow.</h3><p>For a website, we can show you a working preview, usually within a week of our call. There’s no charge or obligation.</p></li>
     <li><span>03 &nbsp; / &nbsp; Delivery</span><h3>Agree, build, launch.</h3><p>Review a written quote, timeline and handover plan. Once approved, we build, test and walk your team through it.</p></li>
    </ol>
   </div>
  </section>
  <section className="wrap band two-col studio" id="studio">
    <div id="team"><p className="kicker"><span className="live-dot"/>The studio</p><h2>Meet the <br/><em>founders.</em></h2><p className="intro">Based in New Delhi, working with teams worldwide. You’ll talk directly to the people responsible for your project.</p>
      <a href={social.Instagram} className="inline-link" target="_blank" rel="noreferrer">@webby_websites <ArrowUpRight size={18}/></a>
    </div>
    <div className="founders">{people.map(p=><article key={p.name}>
      <div className={"portrait "+p.image}><img loading="lazy" width="720" height="900" src={"/"+p.image+".webp"} alt={p.name}/></div>
      <h3>{p.name}</h3><strong>{p.role}</strong><p>{p.intro}</p>
    </article>)}</div>
  </section>
  <section className="wrap band two-col faq" id="faq">
    <div><p className="kicker"><span className="live-dot"/>FAQ</p><h2>Good to <br/><em>know.</em></h2></div>
    <div className="accordion">{questions.map(({id,q,a})=><details key={id} id={id} name="questions"><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div>
  </section>
  <section id="guides" className="wrap guide-rows" aria-labelledby="guides-heading">
    <div className="work-line"><h2 id="guides-heading">Before you <em>build.</em></h2>
      <a className="inline-link" href="/guides/">Studio guides <ArrowRight size={18}/></a></div>
    {guideKeys.map((key,i)=><a href={guideUrl(key)} key={key}>
      <span>0{i+1} &nbsp; / &nbsp; {guidePlans[key].label}</span>
      <h3>{guidePlans[key].question}</h3>
      <ArrowUpRight size={23}/>
    </a>)}
  </section>
  <Contact/>
 </>;
}
