// Only these public identifiers cross from a guide to the enquiry form.
// No free text, address or tracking identifier is placed in a URL.
export const guidePlans = {
  launch: {
    slug:"website-not-getting-enquiries",
    label:"Search & enquiries",
    question:"Why is my website getting no enquiries?",
    start:"Please review the path from search to a received enquiry on our existing site.",
    service:"SEO & support",
    choices:[
      ["Getting found","Check indexing, page titles and the sitemap"],
      ["Mobile experience","Test the first visit on a phone and look for slow or broken steps"],
      ["Enquiry delivery","Trace a test request through to the person who should reply"]
    ]
  },
  cost: {
    slug:"website-cost",
    label:"Planning & cost",
    question:"What actually changes the cost of a website?",
    start:"We’d like a written quote for a website. Please separate the first release, later options and ongoing costs.",
    service:"Website",
    choices:[
      ["Page design","List the distinct layouts and who supplies each page’s words and images"],
      ["Editing","Show how our team could update a page and preview changes"],
      ["Connected tools","Include one integration and explain what happens if it fails"]
    ]
  },
  booking: {
    slug:"booking-website",
    label:"Bookings",
    question:"Should a booking be instant or confirmed by staff?",
    start:"We want people to request an appointment and know exactly when it is confirmed.",
    service:"Store & bookings",
    choices:[
      ["Availability","Check the service, team member, duration and local time before offering a slot"],
      ["Another time","Let staff suggest a different time and let the customer accept or decline"],
      ["Conflicts","Show what happens if two customers ask for the last slot"]
    ]
  },
  catalogue: {
    slug:"whatsapp-product-catalogue",
    label:"Product sales",
    question:"How do I turn a product catalogue into a useful WhatsApp enquiry?",
    start:"We need a product catalogue that gives the right sales team a clear enquiry to review.",
    service:"Website",
    choices:[
      ["Pack sizes","Show the product code, pack size and number of packs in the preview"],
      ["Dealer requests","Route wholesale questions separately from retail enquiries"],
      ["Stock changes","Let a staff member update one brand without changing another"]
    ]
  }
} as const;
export type GuideKey=keyof typeof guidePlans;
export const guideKeys=Object.keys(guidePlans) as GuideKey[];
export function guideUrl(key:GuideKey){return "/guides/"+guidePlans[key].slug+"/";}
export function selectedWork(key:GuideKey,mask:number){
  const guide=guidePlans[key];
  return [guide.start,...guide.choices.flatMap(([,copy],i)=>(mask & (1<<i))?["• "+copy+"."]:[])].join("\n");
}
export function readPlan(params:URLSearchParams){
  const key=params.get("topic"), code=params.get("steps");
  if(params.get("brief")!=="plan"||!key||!Object.hasOwn(guidePlans,key)||!code||!/^[0-7]$/.test(code))return;
  const topic=key as GuideKey;
  return {source:"Planning guide" as const,services:[guidePlans[topic].service],message:selectedWork(topic,Number(code))};
}
