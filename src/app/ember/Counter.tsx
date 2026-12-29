"use client";
import {useState} from "react";
import {Check,Minus,Plus,ArrowRight,RotateCcw} from "lucide-react";
export default function Counter(){
 const [step,set]=useState(0),[qty,count]=useState(1),[time,choose]=useState(""),[hi,hindi]=useState(false);
 const t=(a:string,b:string)=>hi?b:a;
 const slot=hi?"शाम "+time+" बजे":time+" pm";
 const rupees="₹"+(qty*120);
 const reset=()=>{set(0);count(1);choose("");};
 return <div className="coffee-bar" lang={hi?"hi":"en"}>
  <div className="coffee-card">
   <div className="coffee-top"><b>Ember.</b>
    <button type="button" onClick={()=>hindi(!hi)}>{t("हिन्दी","English")}</button>
   </div>
   <div role="status" aria-live="polite">
    {step===0?<><img src="/ember-s.webp" alt={t("Two cups on a café counter","काउंटर पर दो कप")} width="640" height="427"/>
     <div className="drink"><div><h2>{t("Cappuccino","कैपुचिनो")}</h2><p>{t("₹120 each · 180 ml","₹120 प्रति कप · 180 मिली")}</p></div>
      <div className="count"><button type="button" disabled={qty<=1} onClick={()=>count(qty-1)} aria-label={t("One less","एक कम")}><Minus size={16}/></button><b>{qty}</b><button type="button" disabled={qty>=2} onClick={()=>count(qty+1)} aria-label={t("One more","एक और")}><Plus size={16}/></button></div></div>
     <h3>{t("When can you pick up?","कब लेने आएँगे?")}</h3><div className="slots">{["4:00","4:30","5:00"].map(a=><button type="button" key={a} disabled={a==="4:00"} aria-pressed={time===a} onClick={()=>choose(a)}>{t(a+" pm","शाम "+a)}</button>)}</div>
     <p className="slot-note">{t('4:00 pm is full. Choose a later time.','शाम चार बजे का स्लॉट भर गया है। बाद का समय चुनें।')}</p>
    </>:<>
     <div className={"ticket "+(step===3?"green":"")}><small>{[null,t("Awaiting café","पुष्टि की प्रतीक्षा"),t("New request","नया अनुरोध"),t("Pickup confirmed","पिकअप पक्का")][step]}</small>
      <b>{slot}</b></div>
     <div className="drink"><div><h2>#017</h2><p>{qty} × {t("Cappuccino","कैपुचिनो")}</p></div><b>{rupees}</b></div>
     <p className="coffee-note">{[null,t("Your pickup time is pending. The café still needs to confirm.","कैफ़े की पुष्टि होने के बाद समय पक्का होगा।"),t("You’re at the café counter. Can you have the order ready at this time?","अब आप काउंटर पर हैं। क्या इस समय तक ऑर्डर तैयार हो सकता है?"),t("Show #017 at the counter when you arrive.","काउंटर पर #017 दिखाएँ।")][step]}</p>
    </>}
   </div>
   {step===3?<button className="coffee-btn" onClick={reset}>{t("Try another order","नया ऑर्डर")}<RotateCcw size={18}/></button>:<button className="coffee-btn" disabled={!time} onClick={()=>set(step+1)}>
     <span>{!time?t("Choose a pickup time","पिकअप का समय चुनें"):[t("Request pickup","पिकअप का अनुरोध"),t("See counter view","काउंटर देखें"),t("Confirm pickup","पिकअप पक्का करें")][step]}</span>
     {step===0?<strong>{rupees}</strong>:step===1?<ArrowRight size={17}/>:<Check size={17}/>}
   </button>}
   {step===3&&<a className="coffee-lead" href="/?brief=ember#contact">{t("Want this for your café? Talk to Webby ↗","अपने कैफ़े के लिए वेब्बी से बात करें ↗")}</a>}
   <div className="coffee-bottom"><span>{step===2?t("Café view","कैफ़े"):t("Customer view","ग्राहक")} · {step+1}/4</span><button type="button" onClick={reset}>{t("Reset","फिर से")}</button></div>
  </div>
 </div>;
}
