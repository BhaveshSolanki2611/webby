import {contact} from "../data/site";
import type {Fact} from "./guide";
import {services,type Service} from "../data/brief";

export type Language="en"|"hinglish";
export function detectLanguage(raw:string):Language{
 return /[\u0900-\u097f]|\b(?:aap|apki|aapki|aapka|tum|tumhari|kya|kaisa|kaise|kitni?|kitna|kitne|chahiye|chaiye|lagta|lagenge|lagega|kharcha|paisa|paise|samay|banaoge|banwa|banani|banana hai|bana sakte|bataye|batao|dikhao|dekhu|sakta|sakte|mujhe|mera|meri|mere|hoga|kab|hai|hain|karna|karo|milta|milega|milengi|banate|dikhana|aapko|ghar|bhi|hinglish|namaste|kahan|karoge)\b/i.test(raw)?"hinglish":"en";
}
// Keep translations paired with public evidence IDs. Only the conversation
// changes language. Source pages and the enquiry form stay in English.
const hinglish:Record<string,readonly [string,string]>={
 currency:["Budget ki currency","Project form mein apni currency chunein. List mein na mile toh Other chun kar currency code aur amount likhein. Budget optional hai. Billing currency aur payment stages written quote mein confirm honge."],
 languages:["Do ya zyada languages","Kaun si languages chahiye aur translation kaun check karega? Booking aur catalogue demos mein ek hi request ko English aur Hindi mein try kar sakte hain."],
 pricing:["Project ki cost","Cost pages, features, content aur integrations par depend karti hai. Agar budget ka idea hai toh share kar sakte hain. Paid kaam shuru hone se pehle scope, price aur payment milestones likh kar agree karenge."],
 demo:["Free website demo","Pehli call ke baad hum ek important page ya customer flow ka working demo dikha sakte hain. Website demo free hai. Uske baad aage badhna aapki choice hai."],
 timeline:["Kitna time lagega?","Pehli call ke baad website ka demo usually ek hafte mein ready hota hai. Poore project ki timeline scope, content aur hamari availability dekh kar confirm karenge."],
 worldwide:["Worldwide projects","Hum New Delhi se duniya bhar ki teams ke saath remotely kaam karte hain. Brief mein apna time zone aur contact karne ka preferred tareeka bata dein."],
 ownership:["Code kiska rahega?","Full payment ke baad delivered website ka code aur content aapka hai. Third-party tools, files aur services ke apne licences rehte hain. Handover ka plan saath mein banayenge."],
 existing:["Existing website","Apni website ka public link bhejein aur batayein ki customers kahan atakte hain. Hum booking flow, speed review ya redesign se shuru kar sakte hain."],
 tech:["Tech stack","Hum React, Next.js, TypeScript, Node.js aur PostgreSQL ke saath kaam karte hain. Aapke project ke hisaab se tools choose karenge."],
 "service-0":["Website aur branding","Hum mobile aur desktop ke liye websites, landing pages aur portfolios banate hain. Aapki brand identity aur enquiry tak ka customer flow bhi design karte hain."],
 "service-1":["Store aur bookings","Customers catalogue dekh sakte hain, slot chun sakte hain aur payment ya quote request kar sakte hain. Aapki team ko orders manage karne ka tareeka bhi milta hai."],
 "service-2":["Web apps aur dashboards","Hum customer portals, CRM aur admin panels banate hain. Alag team members ko unke kaam ke hisaab se access aur reports mil sakti hain."],
 "service-3":["AI aur automation","Hum aisa chatbot bana sakte hain jo aapke documents mein jawab dhoondhe aur sahi page ka link dikhaye. Jahan zaroorat ho wahan aapki team baat aage badha sakti hai."],
 "service-4":["Reels aur films","Hum product demos aur reels ke shots plan karte hain. Phir interface animation, editing, sound aur captions par kaam karte hain."],
 "service-5":["3D aur Web3","Hum browser mein 3D model ko har angle se dekhne ka experience ya wallet se connected prototype bana sakte hain."],
 "service-6":["SEO aur hosting","Hum mobile speed, accessibility aur search visibility check karte hain. Domain, email setup, hosting aur maintenance mein bhi help kar sakte hain."],
 "read-launch":["Enquiries kyun nahi aa rahi?","Search Console mein dekhein ki Google sahi page index kar sakta hai ya nahi. Phone par form test karein aur check karein ki ek request sahi team tak pahunchi."],
 "read-cost":["Quotes compare karein","Dono quotes mein ek hi customer flow ka cost dekhein. Setup, 12 mahine ke charges, yearly renewal aur usage jodein. Jo pehle se included hai, use dobara mat jodein."],
 "read-booking":["Booking kab pakki hai?","Instant confirmation tabhi dein jab slot aur staff ek saath reserve ho sakein. Warna request pending dikhayein. Time badle toh customer ke accept karne ke baad confirm karein."],
 "read-catalogue":["Dealer enquiry kaise banayein","Product code, pack size, quantity aur kis team ko message jayega, sab preview mein dikhayein. Enquiry tab count karein jab message aa jaye."],
 list:["Hamari services","Hum websites, stores, bookings, web apps, AI tools, 3D experiences aur reels banate hain. SEO aur hosting mein bhi help karte hain."],
 work:["Hamare projects","Portfolio Data Analyst ek client project hai. Ember ek café demo hai. Digital Twin aur PDF Support Copilot hamare founders ke projects hain."],
 ember:["Café ka demo","Ember mein coffees ki quantity aur pickup time chunein. Phir dekhein ki café time kaise confirm karta hai. Demo se real order place nahi hota."],
 pineform:["Workshop ka demo","Pineform mein pehle Accounts sample advance record karta hai. Uske baad manager work order release kar sakta hai. Payment simulated hai."],
 "front-desk":["Booking ka demo","Service aur slot chunein. Staff time confirm kar sakta hai ya doosra slot offer kar sakta hai. Demo se real booking ya message nahi jaata."],
 seedhouse:["Catalogue ka demo","Teen sample brands mein se ek chunein aur pack size badlein. Product ya dealership enquiry ka preview English ya Hindi mein dekhein. Demo koi message send nahi karta."],
 "second-bell":["Exam ka demo","Practice test mein connection drop simulate hota hai. Usi attempt ko retry karne par pehle wala score milta hai. Refresh karne par result clear ho jaata hai."],
 motion:["Product films","Teen short films dekhein. Café wali film English aur Hindi mein hai. Apne product ka link share karein aur batayein ki video dekhne ke baad audience kya kare."],
 team:["Founders","Bhavesh Solanki product aur engineering lead karte hain. Arjun Talan clients ke saath coordination, reviews aur delivery sambhalte hain."],
 contact:["Team se baat karein","Project form bharein, "+contact.emailOfficial+" par email karein ya "+contact.phone+" par WhatsApp karein. Call ke liye apna time zone aur preferred time bata dein."],
 brief:["Project form","Service chunein, apna goal likhein aur naam aur contact details dein. Budget, deadline aur link optional hain. 1.5 MB tak ki ek PDF, JPG ya PNG laga sakte hain. Receipt number save kar lein."],
 privacy:["Aapki privacy","Form ki details team ke encrypted inbox mein jaati hain. Chat isi device par chalti hai aur band karte hi clear ho jaati hai. Data delete karwane ke liye reference ke saath team ko email karein."],
 scope:["Project ki terms","Kaam, timeline aur price written quote ya agreement mein tay hote hain. Payment aur cancellation ki specific terms ke liye team se baat karein."],
 social:["Social channels","Instagram par @webby_websites aur YouTube par @WebbyWebsites dekhein. Dono links footer mein hain."],
 process:["Kaam kaise hota hai?","Pehle aapka goal samajhte hain. Website ka ek important flow demo mein try kar sakte hain. Written proposal approve hone ke baad hum build, testing aur handover karte hain."],
 demos:["Demos try karein","Café pickup, workshop approvals, online exam, dealer catalogue aur booking ke demos try karein. Inmein real orders ya payments nahi hote."]
};
export function translate(f:Fact,language:Language){
 const row=hinglish[f.id];
 return language==="hinglish"&&row?{...f,title:row[0],body:row[1]}:f;
}
export const serviceLabels=["Website","Store aur bookings","Web app","AI aur automation","Reels aur films","3D aur Web3","SEO aur hosting","Kuch aur"];
export const serviceText=(service:Service,language:Language)=>language==="hinglish"?serviceLabels[services.indexOf(service)]:service;
const aliases:[RegExp,string][]=[
 [/\b(?:kitne|kitni|kitna)\b.{0,18}\b(?:lenge|log[e]?|banegi|banega|ka padega|ka hoga|rupaye|rupees)\b/giu,"price"],
 [/\b(?:banwaana|banana|banwana|banwani|banvaani)\s+(?:hai|hain)\b/giu,"build"],
 [/\b(?:kitn[aiye]|kitne)\s+(?:time|din|hafte|waqt|samay|days?)\b/giu,"timeline"],
 [/\b(?:kitn[aiye]|kitne)\s+(?:ki|ka|ke|mein|me|padegi|padega|hoga|hogi|lagega|lagegi|padti)\b/giu,"price"],
 [/\b(?:kin kin|kaun si|kya kya|kya|konsa)\s+(?:services?|kaam|offer|banate|bana sakte|karte)\b/giu,"services"],
 [/\b(?:dikhana|dikhao|dikhaye|dikha do|dikha sakte|dekhna)\b/giu,"show example"],
 [/\b(?:mera|meri|apni|purani|purana)\s+(?:site|website)\s+(?:theek|sahi|fix|sudhar|update|change)\b/giu,"existing website fix"],
 [/\b(?:purani|purana|sudhar|theek karna|sahi karna)\b/giu,"existing"],
 [/\b(?:kaise shuru|shuru kaise|start kaise|shuru kare|kaise karte)\b/giu,"process"],
 [/\b(?:kitna samay|samay|waqt|jaldi|kab tak|hafte mein)\b/giu,"timeline"],
 [/\b(?:dukaan|dukan|bechna|samaan)\b/giu,"store"],
 [/\b(?:milna|sampark|baat karni|baat kaise|number chahiye)\b/giu,"contact"],
 [/\b(?:malik|kiska|kis ka|kisko milega)\b/giu,"ownership"],
 [/\b(?:bahar|videsh|kahaan|kahan|dubai|singapore)\b/giu,"worldwide"],
 [/\b(?:muft|muf[t]?|free mein)\b/giu,"free"],
 [/\b(?:beej|kheti|krishi)\b/giu,"seedhouse"],
 [/\b(?:bharna|bharu|bheju|bhejna)\b/giu,"brief"],
 [/\b(?:aap|kaise|mujhe|ka|ki|mein|hain|hai|toh|yeh|ye|bhi|par|hogi|hoga|chahiye|sakte|banwa|banwani|chahta|chahti|karna|kya|banaoge|banani|batao|karoge|hume|apka|aapka|aapki)\b/giu," "],
 [/वेब\s*साइट|साइट|वेबपेज|पोर्टफोलियो|पोर्टफ़ोलियो/gu,"website"],
 [/कीमत|क़ीमत|खर्च|बजट|दाम|पैसे|लागत|कितने रुपये|कोटेशन|\b(?:paisa|paise|kimat|keemat|kharch[ae]?|kharc?h|rate|kitna lagega)\b/giu,"price"],
 [/समय|कितने दिन|हफ्त|हफ़्त|जल्दी|कब तक|टाइम|\b(?:kitne din|kab tak|time lagega)\b/giu,"timeline"],
 [/दुकान|स्टोर|ईकॉमर्स|बेच|खरीद|भुगतान/gu,"store"],
 [/कैटलॉग|कैटेलॉग|कैटलाग|बीज|खेती|डीलर/gu,"seedhouse"],
 [/बुकिंग|अपॉइंटमेंट|अपॉइंटमेन्ट|अपॉइन्टमेंट|सैलून|क्लिनिक|डेंटल|जिम/gu,"appointment demo"],
 [/कैफे|कैफ़े|कॉफ़ी|कॉफी|रेस्टोरेंट/gu,"ember"],
 [/वर्कशॉप|फ़ैक्टरी|फैक्ट्री|कारखान/gu,"workshop"],
 [/परीक्षा|कोचिंग|टेस्ट|स्कूल|स्कोर/gu,"exam"],
 [/डैशबोर्ड|पोर्टल|एडमिन|सीआरएम|वेब ऐप/gu,"dashboard"],
 [/चैट\s*बॉट|चैटबोट|एआई|ऑटोमेशन|दस्तावेज/gu,"chatbot"],
 [/वीडियो|फ़िल्म|फिल्म|रील|एनिमेशन|एनीमेशन/gu,"reel"],
 [/डेमो|मुफ्त|मुफ़्त|फ्री/gu,"demo"],
 [/उदाहरण|नमूना|पिछला काम|पोर्टफोलियो|काम दिखा/gu,"portfolio"],
 [/संपर्क|बात करना|फ़ोन|फोन|मोबाइल नंबर|व्हाट्सऐप|व्हाट्सएप|ईमेल|\b(?:baat|sampark)\b/giu,"contact"],
 [/टीम|संस्थापक|मालिक कौन/gu,"founder"],
 [/कोड किस|मालिकाना|सोर्स कोड/gu,"ownership"],
 [/डोमेन|होस्टिंग|एसईओ|गति/gu,"hosting"],
 [/पुरानी|सुधार|बदलना|ठीक करना/gu,"existing website"],
 [/गोपनीयता|डेटा हट|निजता/gu,"privacy"],
 [/फ़ाइल|फाइल|फ़ॉर्म|फॉर्म|अपलोड/gu,"upload"],
 [/क्या करते|क्या बना सकते|सेवाएं|सेवाएँ|सर्विस|सेवा/gu,"services"],
 [/विदेश|कहाँ|दिल्ली|भारत से बाहर/gu,"worldwide"],
 [/कदम|शुरुआत|कैसे काम|प्रक्रिया/gu,"process"]
];
export function expand(q:string){
 let clean=q.normalize("NFC").toLowerCase().replace(/\b(?:e[\s-]?comm(?:erce)?|web ?shop)\b/g,"ecommerce").replace(/\b(?:chat )?bot\b/g,"chatbot");
 for(const [pattern,value] of aliases)clean=clean.replace(pattern," "+value+" ");
 return clean.replace(/\s+/g," ").trim();
}
