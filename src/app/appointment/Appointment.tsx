"use client";

import {useEffect,useRef,useState} from "react";
import {ArrowRight,ArrowLeft,Check,CheckCircle2,ChevronDown,RotateCcw,Clock3} from "lucide-react";
import {alternative,clockLabel,dayLabel,initialVisits,requestText,tomorrowInDelhi,unavailable,updateVisit,venueIndex,venues,type Change,type Lang} from "@/lib/appointments";

export default function Appointment(){
  const [id,setId]=useState(0), [lang,setLang]=useState<Lang>(0);
  const [start,setStart]=useState<number|null>(null);
  const [visits,setVisits]=useState(initialVisits);
  const panel=useRef<HTMLHeadingElement>(null);
  const t=(en:string,hi:string)=>lang?hi:en;
  useEffect(()=>{
    setStart(tomorrowInDelhi(Date.now()));
    const read=()=>setId(venueIndex(new URLSearchParams(window.location.search).get("for")));
    read();
    window.addEventListener("popstate",read);
    return ()=>window.removeEventListener("popstate",read);
  },[]);
  const venue=venues[id],v=visits[id], next=alternative(id,v);
  const date=(i:number,long=false)=>start===null?t("Day ","दिन ")+(i+1):dayLabel(start,i,lang,long);
  const time=(i:number)=>clockLabel(venue.starts[i]);
  const choose=(i:number)=>{
    const url=new URL(window.location.href);
    url.searchParams.set("for",venues[i].id);
    window.history.replaceState(window.history.state,"",url);
    setId(i);
  };
  function change(action:Change){
    setVisits(prev=>updateVisit(prev,id,action));
    if(!("value" in action))requestAnimationFrame(()=>panel.current?.focus());
  }
  const text={
    choose:t("When would you like to visit?","आप कब आना चाहेंगे?"),
    preview:t("Your request","आपका अनुरोध"),
    desk:t("At the front desk","रिसेप्शन पर"),
    offer:t("Would this time work?","क्या यह समय ठीक है?"),
    confirmed:t("Visit confirmed","समय तय हो गया")
  };
  return <section className={"appt appt-"+venue.id} aria-label={t("Appointment demo","अपॉइंटमेंट डेमो")} lang={lang?"hi":"en"}>
    <div className="appt-bar">
      <div role="group" aria-label={t("Business","व्यवसाय")}>
        {venues.map((b,i)=><button key={b.id} aria-pressed={id===i} onClick={()=>choose(i)}>{b.category[lang]}</button>)}
      </div>
      <button className="appt-language" onClick={()=>setLang(lang?0:1)} lang={lang?"en":"hi"}>{lang?"English":"हिन्दी"}</button>
    </div>
    <div className="appt-split">
      <div className="appt-photo">
        <div className="appt-scene" aria-hidden="true"/>
        <div className="appt-brand">
          <p>{venue.category[lang]} &nbsp;·&nbsp; {t("New Delhi","नई दिल्ली")}</p>
          <p lang="en">{venue.name}</p>
        </div>
      </div>
      <div className="appt-main">
        <p className="appt-stage">{v.step==="desk"?t("Staff view","स्टाफ़ का दृश्य"):t("Customer view","ग्राहक का दृश्य")}
          <span>{t("Demo only","केवल डेमो")}</span></p>
        <h2 ref={panel} tabIndex={-1} aria-live="polite">{text[v.step]}</h2>
        {v.step==="choose"?<>
          <label className="appt-field">
            {t("Service","सेवा")}
            <span>
              <select value={v.service} onChange={e=>change({type:"service",value:+e.target.value})}>
                {venue.services.map((s,i)=><option value={i} key={s[0]}>{s[lang]}</option>)}
              </select>
              <ChevronDown size={17} aria-hidden="true"/>
            </span>
          </label>
          <fieldset><legend>{t("Date","तारीख")}</legend>
            <div className="appt-grid">{[0,1,2].map(i=><button key={i} aria-pressed={i===v.day} onClick={()=>change({type:"day",value:i})}>{date(i)}</button>)}</div>
          </fieldset>
          <fieldset><legend>{t("Preferred time","पसंदीदा समय")} <span>· IST</span></legend>
            <div className="appt-grid">{venue.starts.map((m,i)=><button key={m} disabled={i===unavailable(id,v.day)} aria-pressed={i===v.slot} onClick={()=>change({type:"slot",value:i})}>{time(i)}</button>)}</div>
          </fieldset>
          {v.slot<0&&<p className="appt-alert" role="status">{t("That time is taken on this day. Pick another time.","इस दिन वह समय खाली नहीं है। कोई और समय चुनें।")}</p>}
          <button className="appt-cta" disabled={start===null||v.slot<0} onClick={()=>change({type:"preview"})}>{t("Preview request","अनुरोध देखें")} <ArrowRight size={19}/></button>
        </>:<>
          {v.step==="preview"||v.step==="desk"?<>
            <p className="appt-intro">{v.step==="preview"?
              t("Check your message before it reaches the desk. Your time is still pending.","रिसेप्शन को भेजने से पहले संदेश देखें। अभी समय तय नहीं हुआ है।"):
              t("A customer has requested this time. Confirm it or suggest a later slot.","ग्राहक ने यह समय माँगा है। पुष्टि करें या बाद का समय सुझाएँ।")}</p>
            <div className="appt-bubble">
              <p>{v.step==="preview"?t("WhatsApp preview","WhatsApp संदेश"):t("Incoming request","आया हुआ अनुरोध")}</p>
              <p>{start&&requestText(id,v,start,lang)}</p>
            </div>
            {v.step==="preview"?
              <button className="appt-cta" onClick={()=>change({type:"handoff"})}>{t("See the staff view","स्टाफ़ का दृश्य देखें")} <ArrowRight size={19}/></button>:
              <>
                <button className="appt-cta" onClick={()=>change({type:"accept"})}><Check size={18}/> {t("Confirm","पुष्टि करें")} · {time(v.slot)}</button>
                {next!==-1&&<button className="appt-alt" onClick={()=>change({type:"offer"})}>{t("Offer","नया समय सुझाएँ")} {time(next)} {t("instead","")}</button>}
              </>}
          </>:<>
            <div className="appt-receipt">
              {v.step==="offer"?<Clock3 size={36}/>:<CheckCircle2 size={36}/>}
              <p>{venue.name} · {venue.services[v.service][lang]}</p>
              <p>{date(v.day,true)}</p>
              <strong>{v.step==="offer"&&<del>{time(v.slot)}</del>} {time(v.step==="offer"?next:v.slot)} IST</strong>
            </div>
            {v.step==="offer"?<button className="appt-cta" onClick={()=>change({type:"accept"})}>{t("Accept new time","नया समय स्वीकार करें")} <ArrowRight size={18}/></button>:
            <button className="appt-cta" onClick={()=>change({type:"reset"})}><RotateCcw size={16}/>{t("Try another visit","फिर से शुरू करें")}</button>}
          </>}
          {v.step!=="confirmed"&&<button className="appt-back" onClick={()=>change({type:"edit"})}><ArrowLeft size={15}/>{t("Change request","अनुरोध बदलें")}</button>}
        </>}
        <p className="appt-note">{t("Practice only. No message or real booking is made.","यह केवल डेमो है। कोई संदेश नहीं भेजा जाता और असली बुकिंग नहीं होती।")}</p>
      </div>
    </div>
  </section>;
}
