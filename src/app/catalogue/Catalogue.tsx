"use client";

import {useState,useRef,useEffect} from "react";
import {Check,ChevronDown,Copy,MessageCircle,Minus,Plus,PenLine,Send,RotateCcw,X,Leaf,Sun,Layers} from "lucide-react";
import {brands,crops,changePack,defaultPacks,enquire,type Selection} from "@/lib/catalogue";

const logos=[Leaf,Sun,Layers];
const first:Selection={firm:0,crop:0,count:1,dealer:false,lang:0};

export default function Catalogue(){
  const [items,setItems]=useState(defaultPacks);
  const [sel,setSel]=useState(first);
  const [panel,setPanel]=useState<"editor"|"preview"|null>(null);
  const [weight,setWeight]=useState("");
  const [ready,setReady]=useState(true);
  const [saved,setSaved]=useState(false);
  const [copied,setCopied]=useState(false);
  const box=useRef<HTMLDialogElement>(null);
  const preview=useRef<HTMLParagraphElement>(null);
  const {firm,crop,count,dealer,lang}=sel;
  const b=brands[firm], c=crops[crop], Logo=logos[firm];
  const {sku,destination,message,pack}=enquire(items,sel);
  const t=(en:string,hi:string)=>lang?hi:en;
  const update=(change:Partial<Selection>)=>{setSel(s=>({...s,...change}));setSaved(false);};
  const edit=()=>{setWeight(String(pack.grams));setReady(pack.ready);setPanel("editor");};
  const valid=/^[1-9]\d{0,3}$/.test(weight)&&Number(weight)<=5000;
  useEffect(()=>{
    const dialog=box.current;
    if(panel&&!dialog?.open)dialog?.showModal();
  },[panel]);

  return <div className={"seed-shop brand-"+firm} lang={lang?"hi":"en"}>
    <div className="seed-bar">
      <label className="seed-firm">
        <Logo aria-hidden size={25}/>
        <span>{b.name}</span><ChevronDown aria-hidden size={17}/>
        <select aria-label={t("Select brand","ब्रांड चुनें")} value={firm} onChange={e=>update({firm:Number(e.target.value)})}>
          {brands.map((brand,i)=><option key={brand.prefix} value={i}>{brand.name}</option>)}
        </select>
      </label>
      <div className="seed-tools">
        <button className="seed-lang" lang={lang?"en":"hi"} onClick={()=>update({lang:lang?0:1})}>{lang?"English":"हिन्दी"}</button>
        <button onClick={edit}><PenLine aria-hidden size={15}/>{t("Edit pack","पैक बदलें")}</button>
      </div>
    </div>

    <div className="seed-body">
      <figure className={"seed-photo "+c.tone} aria-hidden="true">
        <img className="seed-atlas" src="/media/seed-stock.webp" width="2172" height="724" alt="" fetchPriority="high"/>
        <div className="seed-stamp"><Logo size={19}/><span>{b.name}</span><strong>{pack.grams} {t("g","ग्राम")}</strong></div>
      </figure>
      <div className="seed-product">
        <div className="seed-crops" role="group" aria-label={t("Select seeds","बीज चुनें")}>
          {crops.map((p,i)=><button aria-pressed={crop===i} key={p.code} onClick={()=>update({crop:i})}>
            <i aria-hidden className={p.tone}/>{p.name[lang]}
          </button>)}
        </div>
        <div className="seed-info" aria-live="polite" aria-atomic="true">
          <div className="seed-code"><span>{sku}</span><span>{pack.ready?t("Available","उपलब्ध"):t("Next batch","अगला बैच")}</span></div>
          <h2>{c.name[lang]} {t("seeds","के बीज")}</h2>
          <p><i lang="la">{c.latin}</i> · {pack.grams} {t("g per pack","ग्राम प्रति पैक")}</p>
        </div>
        <div className="seed-volume">
          <span>{t("Packs","पैक")}</span>
          <div>
            <button aria-label={t("One fewer pack","एक पैक कम")} disabled={count===1} onClick={()=>update({count:count-1})}><Minus aria-hidden size={16}/></button>
            <output>{count}</output>
            <button aria-label={t("One more pack","एक पैक और")} disabled={count===99} onClick={()=>update({count:count+1})}><Plus aria-hidden size={16}/></button>
          </div>
        </div>
        <label className="seed-dealer"><input type="checkbox" checked={dealer} onChange={()=>update({dealer:!dealer})}/>{t("I’m interested in becoming a dealer","मुझे डीलरशिप में दिलचस्पी है")}</label>
        <button className="seed-action" onClick={()=>{setCopied(false);setPanel("preview");}}><MessageCircle aria-hidden size={20}/>{t("Preview WhatsApp enquiry","WhatsApp संदेश देखें")}</button>
        <div className="seed-note" role="status">{saved?t("Pack updated in this tab.","पैक इस टैब में बदल गया है।"):t("Preview only. No message is sent.","सिर्फ़ नमूना। संदेश नहीं भेजा जाएगा।")}</div>
      </div>
    </div>
    <dialog className="seed-dialog" ref={box} aria-labelledby="dialog-title" onClose={()=>setPanel(null)}>
      {panel&&<>
        <div className="seed-dialog-top">
          <p>{b.name} · {c.name[lang]}</p>
          <button className="icon-button" onClick={()=>box.current?.close()} aria-label={t("Close","बंद करें")}><X aria-hidden size={21}/></button>
        </div>
        <h2 id="dialog-title">{panel==="editor"?t("Edit pack","पैक बदलें"):t("Your enquiry","आपकी पूछताछ")}</h2>
        {panel==="editor"?<form onSubmit={event=>{
          event.preventDefault();
          if(!valid)return;
          setItems(prev=>changePack(prev,firm,crop,{grams:Number(weight),ready}));
          setSaved(true);box.current?.close();
        }}>
          <label>{t("Pack size in grams","पैक का वज़न ग्राम में")}
            <input value={weight} inputMode="numeric" aria-describedby="grams-hint" aria-invalid={!valid} onChange={e=>setWeight(e.target.value)} required/>
          </label>
          <p id="grams-hint" className={valid?"":"bad"}>{t("Enter a whole number from 1 to 5,000.","1 से 5,000 तक की पूरी संख्या डालें।")}</p>
          <label className="seed-dealer"><input type="checkbox" checked={ready} onChange={()=>setReady(!ready)}/>{t("Available now","अभी उपलब्ध")}</label>
          <button className="seed-action" type="submit" disabled={!valid}><Check size={17} aria-hidden/>{t("Save in demo","नमूने में सेव करें")}</button>
          <button type="button" className="seed-reset" onClick={()=>{setWeight(String(b.size[crop]));setReady(true);}}><RotateCcw size={16} aria-hidden/>{t("Restore original settings","मूल सेटिंग्स वापस लाएँ")}</button>
        </form>:<>
          <p className="seed-route"><Send size={17} aria-hidden/>{destination}</p>
          <p className="seed-msg" ref={preview}>{message}</p>
          <button className="seed-action" onClick={async()=>{
            try{await navigator.clipboard.writeText(message);setCopied(true);}
            catch{if(preview.current)window.getSelection()?.selectAllChildren(preview.current);setCopied(false);}
          }}>{copied?<Check size={16} aria-hidden/>:<Copy size={16} aria-hidden/>}{copied?t("Copied","कॉपी हो गया"):t("Copy sample","नमूना कॉपी करें")}</button>
          <p className="seed-note" role="status">{t("Demo only. Nothing has been sent.","सिर्फ़ नमूना। कुछ भी नहीं भेजा गया है।")}</p>
        </>}
      </>}
    </dialog>
  </div>;
}
