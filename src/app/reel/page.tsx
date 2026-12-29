import type {Metadata} from "next";
import {films} from "@/data/films";
import Film from "../motion/Film";
import "../motion/motion.css";

const title="Short films · Bhavesh Solanki, Webby";
const description="Three vertical product films with custom animation, AI-assisted production and timed captions.";
export const metadata:Metadata={
  title:{absolute:title},description,alternates:{canonical:"/reel/"},
  robots:{index:false,follow:false},
  openGraph:{type:"website",title,description,images:[{url:"/film-cover.jpg",width:1200,height:630,alt:"Webby short films"}]},
  twitter:{card:"summary_large_image",title,description,images:["/film-cover.jpg"]}
};

export default function Reel(){
  return <main className="wrap reel-only">
    <div className="reel-line"><img src="/webby.svg" alt="Webby" width="132" height="30"/>
      <h1>Short <em>films.</em></h1></div>
    <div className="film-grid">{films.map(f=><Film key={f.id} film={f} portfolio/>)}</div>
    <p className="reel-credit">Bhavesh Solanki · Webby studio concepts. AI-assisted production with original animation in JavaScript, voice and music generation, and editing, caption timing and mixing with FFmpeg.</p>
  </main>;
}
