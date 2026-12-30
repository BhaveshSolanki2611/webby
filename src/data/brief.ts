export const services = [
  "Website", "Store & bookings", "Web app", "AI & automation",
  "Reels & motion", "3D & Web3", "SEO & support", "Something else"
] as const;
export type Service = typeof services[number];
export const sources = ["Website","Studio guide","Free demo","Motion","Ember","Pineform","Second Bell","Seedhouse","Front desk"] as const;
export const currencies = ["INR","USD","EUR","GBP","CAD","AUD","AED","SGD","NZD","Other"] as const;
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
