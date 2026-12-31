import {pageMeta} from "@/lib/page-meta";
import {ArrowLeft,ArrowUpRight} from "lucide-react";
import Catalogue from "./Catalogue";
import "./catalogue.css";

export const metadata=pageMeta("/catalogue/",
  "Product catalogue and WhatsApp enquiry demo",
  "Try a bilingual seed catalogue for three brands. Edit a pack, select a quantity and preview the exact WhatsApp enquiry for a dealer or sales team.");

export default function CatalogueDemo(){
  return <section className="wrap seed-case" aria-labelledby="seed-title">
    <div className="seed-top">
      <a className="inline-link" href="/#demos"><ArrowLeft size={17}/> All demos</a>
      <p>Interactive demo · Fictional brands</p>
    </div>
    <div className="seed-head">
      <h1 id="seed-title">The seed <em>catalogue.</em></h1>
      <p>Three brands share one editor. Choose a pack and preview a message for the right sales team.</p>
    </div>
    <Catalogue/>
    <div className="seed-close">
      <p>Try editing a pack, then switch brands. Only that brand’s listing changes. All edits stay in this tab until you reload. The product images are AI-generated.</p>
      <a className="pill blue" href="/?brief=catalogue#contact">Plan my catalogue <ArrowUpRight size={19}/></a>
      <a className="demo-reading" href="/guides/whatsapp-product-catalogue/">What belongs in a dealer enquiry?</a>
    </div>
  </section>;
}
