import type {Metadata} from "next";
import {ArrowLeft,ArrowUpRight} from "lucide-react";
import Catalogue from "./Catalogue";
import "./catalogue.css";

export const metadata:Metadata={
  title:"Seed catalogue · Product and dealer enquiry demo",
  description:"Explore a three-brand seed catalogue. Change a pack, switch to Hindi and see a product enquiry prepared for the right sales desk.",
  alternates:{canonical:"/catalogue/"}
};

export default function CatalogueDemo(){
  return <section className="wrap seed-case" aria-labelledby="seed-title">
    <div className="seed-top">
      <a className="inline-link" href="/#demos"><ArrowLeft size={17}/> All demos</a>
      <p>Interactive demo · Fictional brands</p>
    </div>
    <div className="seed-head">
      <h1 id="seed-title">The seed <em>catalogue.</em></h1>
      <p>Three brands share one editor. Choose a pack and preview the enquiry that goes to its sales team.</p>
    </div>
    <Catalogue/>
    <div className="seed-close">
      <p>Try editing a pack, then switch brands. Only that brand’s listing changes. All edits stay in this tab until you reload. The product images are AI-generated.</p>
      <a className="pill blue" href="/?brief=catalogue#contact">Plan my catalogue <ArrowUpRight size={19}/></a>
    </div>
  </section>;
}
