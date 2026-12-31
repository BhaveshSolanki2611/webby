export const services = [
  "Website", "Store & bookings", "Web app", "AI & automation",
  "Reels & motion", "3D & Web3", "SEO & support", "Something else"
] as const;
export type Service = typeof services[number];
export const sources = ["Website","Studio guide","Free demo","Motion","Ember","Pineform","Second Bell","Seedhouse","Front desk","Planning guide"] as const;
export const currencies = ["INR","USD","EUR","GBP","CAD","AUD","AED","SGD","NZD","CHF","SAR","JPY","HKD","ZAR","BRL","MXN","SEK","NOK","DKK","MYR","PHP","IDR","THB","VND","ILS","CNY","KRW","PKR","BDT","NGN","EGP","QAR","KES","LKR","NPR","PLN","CZK","TRY","TWD","ISK","Other"] as const;
export const stages = ["New", "Replied", "Discovery", "Quoted", "Won", "Delivered", "Closed", "Spam"] as const;
export const channels = ["Email", "WhatsApp", "Phone"] as const;
export const fileLimit = 1_500_000;
export const fileTypes = ["application/pdf", "image/png", "image/jpeg"] as const;
export type Upload = { name:string; type:typeof fileTypes[number]; data:string };
export type Brief = {
  name:string;
  email:string;
  business:string;
  phone:string;
  preferred:typeof channels[number];
  services:Service[];
  budget:string;
  currency:typeof currencies[number];
  deadline:string;
  link:string;
  message:string;
  timezone:string;
  source:typeof sources[number];
  consent:boolean;
  company:string;
};
export type Submission = Brief & {requestId:string; file?:Upload};
export type Editing = {
  stage:typeof stages[number];
  note:string;
  nextDate:string;
  owner:"Unassigned"|"Bhavesh"|"Arjun";
  quote:number;
  received:number;
  receivedOn:string;
  receiptNote:string;
  currency:typeof currencies[number];
};
export type Entry = Omit<Brief, "company" | "currency"> & {
  budgetCurrency:typeof currencies[number];
  id:string; ref:string; created:string; modified:string; rev:number;
  file?:Omit<Upload,"data"> & {size:number};
  activity:{date:string; change:string}[];
} & Editing;
export function emptyBrief(): Brief {
  return {name:"",email:"",business:"",phone:"",preferred:"Email",services:[],
    budget:"",currency:"INR",deadline:"",link:"",message:"",timezone:"",
    source:"Website",consent:false,company:""};
}
export const emptyEditing: Editing = {
  stage:"New",note:"",nextDate:"",owner:"Unassigned",quote:0,received:0,
  receivedOn:"",receiptNote:"",currency:"INR"
};
export const isLink = (value:string) => {
  try {
    const u = new URL(value);
    return u.protocol==="https:" && !!u.hostname && !u.username && !u.password && !u.port && !/[\s\\]/.test(value);
  } catch { return false; }
};
export const reference = (id:string) => "WB-" + id.slice(-10).toUpperCase();

// Locale gives a useful starting point without a geolocation request. The
// visitor can always override it. There is no exchange-rate conversion.
const currencyByRegion:Record<string,Brief["currency"]>={
 IN:"INR",US:"USD",GB:"GBP",CA:"CAD",AU:"AUD",AE:"AED",SG:"SGD",NZ:"NZD",CH:"CHF",
 SA:"SAR",JP:"JPY",HK:"HKD",ZA:"ZAR",BR:"BRL",MX:"MXN",SE:"SEK",NO:"NOK",DK:"DKK",
 MY:"MYR",PH:"PHP",ID:"IDR",TH:"THB",VN:"VND",IL:"ILS",CN:"CNY",KR:"KRW",PK:"PKR",
 BD:"BDT",NG:"NGN",EG:"EGP",QA:"QAR",KE:"KES",LK:"LKR",NP:"NPR",PL:"PLN",CZ:"CZK",
 TR:"TRY",TW:"TWD",IS:"ISK"
};
const euro=new Set("AD AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MC ME MT NL PT SI SK SM VA XK".split(" "));
export function startingCurrency(locale:string):Brief["currency"]{
 try{
   const region=new Intl.Locale(locale).region;
   if(region)return euro.has(region)?"EUR":currencyByRegion[region]??"USD";
 }catch{/* Malformed or missing browser locale. */}
 return "USD";
}
