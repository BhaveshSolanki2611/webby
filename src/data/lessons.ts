import type {GuideKey} from "@/lib/guide-plans";

type Lesson={
  title:string;
  description:string;
  heading:[string,string];
  answer:string;
  example:string;
  action:[string,string];
  sections:{heading:string; paragraphs:string[]}[];
  checks:string[];
};

export const lessons:Record<GuideKey,Lesson>={
  launch:{
    title:"Website getting no enquiries? Check these four steps",
    description:"Find where a potential customer gets stuck. Check Google visibility, the mobile page, your enquiry form and who actually receives the request.",
    heading:["Visitors, but","no enquiries?"],
    answer:"Follow one real customer question from Google to the person who should reply. The first step you can’t complete tells you where to start.",
    example:"A café owner searches for a way to take pickup orders. A page that lets them try placing an order answers their question faster than a list of technologies.",
    action:["Try a café pickup","/ember/"],
    sections:[
      {heading:"Can the right person find the page?",paragraphs:[
        "Start with the exact public URL in Google Search Console. Check URL Inspection for indexing and the canonical address Google selected. Check that the sitemap lists the same address. Submitting a sitemap helps discovery. Google still decides what to index.",
        "If the page is indexed, look at the search queries that lead to it. Impressions tell you how often a result appeared. Clicks tell you whether someone chose it. Compare the same period and type of device. A new page may have too little data for a useful comparison."
      ]},
      {heading:"Does the first screen answer their question?",paragraphs:[
        "Read the title, search description and first heading together. If someone searches for a salon booking page, show how a customer picks a service, asks for a time and gets a reply. Put the working example beside a specific next step.",
        "Ask someone unfamiliar with the business to read the page for five seconds. Close it and ask what the business sells and how they would start. Use their words to rewrite the first unclear line."
      ]},
      {heading:"Can they finish on a phone?",paragraphs:[
        "Open the page on mobile data in a fresh browser. Tap the main button before all the images finish loading. Check that it stays in place. Try the navigation, a project link, the keyboard and the back button.",
        "Use an address you control for a planned test. First leave a required field blank. Check that the error explains how to fix it and keeps the other answers. Then complete the form once. A success screen should identify what happened and what comes next."
      ]},
      {heading:"Did a person receive the enquiry?",paragraphs:[
        "Check for the same reference in the recipient’s inbox or project desk. Make sure one test produced one record, that a reply is possible, and that a colleague knows who owns it. Mark the test separately from actual customers.",
        "Track visits, requests, qualified conversations and payments separately. If the first two are healthy and the third is empty, review the questions you ask and your reply process before paying for more traffic."
      ]}
    ],
    checks:["A useful page appears for the right question.","A visitor can complete one action on a small screen.","One test request reaches the intended person exactly once."]
  },
  cost:{
    title:"What affects website cost? Compare two quotes",
    description:"Compare website quotes using one customer journey. Separate design, content, editing, integrations and running costs before choosing a developer.",
    heading:["What should a","website cost?"],
    answer:"Start with what needs to work on launch day. Two quotes for five pages can cover very different amounts of work, especially if only one includes editing, booking or a connection to your existing tools.",
    example:"Take a salon. A services page with a request form, a staff approval screen and a live calendar with deposits are three different scopes, even if each uses a single page.",
    action:["Explore a booking flow","/appointment/"],
    sections:[
      {heading:"Count layouts and decisions",paragraphs:[
        "Twelve product pages can use one layout. A single checkout can involve shipping rules, failed payments, order confirmations and refunds. List the layouts once and describe the customer decisions each must support.",
        "Write one sentence a supplier can test. For example, a visitor can ask for a haircut on Friday and accept a different time from the salon. Add what the visitor should see if the slot disappears."
      ]},
      {heading:"Compare the same work",paragraphs:[
        "For each quote, mark who writes the copy, supplies photography, enters the first products, connects the domain, sets up search tools and tests the mobile site. Ask how many revisions are included and how a change is approved.",
        "Ask to see an editing task in action. Can a staff member change the opening hours, preview the change and undo a mistake? If a developer must do it, include the cost and expected turnaround for updates."
      ]},
      {heading:"Work out the first-year total",paragraphs:[
        "Add the one-time setup, twelve monthly charges, one year of annual fees and any expected usage charges. Check whether tax and the first year of hosting are already included. Compare renewals in the same currency.",
        "For example, a hypothetical quote of 2,000 upfront plus 30 a month totals 2,360 for year one. Another at 2,200 with 10 a month totals 2,320. The second costs 40 less if both cover the same work. These figures illustrate the calculation only."
      ]},
      {heading:"Attach payments to something you can check",paragraphs:[
        "For the first milestone, ask to try a core flow with sample data. Before launch, agree on mobile checks, which integrations must be live and who will fix any defects.",
        "At handover, confirm who controls the domain, source, hosting and customer records. Ask which services you can replace and which subscriptions continue after delivery."
      ]}
    ],
    checks:["Each supplier quoted the same launch requirements.","Renewals and third-party charges are listed separately.","Both sides can demonstrate when a milestone is complete."]
  },
  booking:{
    title:"Booking website guide to instant and staff confirmation",
    description:"Choose a booking flow for a salon, café, clinic or studio. See how to offer another time and avoid telling two customers they have the same slot.",
    heading:["When is a booking","confirmed?"],
    answer:"Instant booking works when the system can reserve the right person, room and time as one step. If staff need to check any of those first, show a request and explain when the customer can expect an answer.",
    example:"A haircut is requested for 3:15 pm. The stylist has a walk-in. The salon offers 5 pm. The customer sees both times, accepts the change and gets a confirmation for 5 pm.",
    action:["Try both sides","/appointment/"],
    sections:[
      {heading:"Look at the real calendar",paragraphs:[
        "Write down the resources behind one visit. A table for two needs a table and a time limit. A colour treatment may require a stylist, a chair, preparation and a gap before the next client.",
        "If walk-ins, phone calls and online orders live in different diaries, start with a staff review. An instant flow needs one reliable availability check across every channel."
      ]},
      {heading:"Use a clear label for each step",paragraphs:[
        "Requested means the customer has asked. Offered means staff have proposed a time. Confirmed means that time has been accepted and reserved. Include the date, local time, location and service at the decision point.",
        "When a time changes, show the old and new times side by side. Let customers decline or ask again. Explain how long an offer stays open and what happens after it expires."
      ]},
      {heading:"Test the last slot twice",paragraphs:[
        "In a test environment open the same available time on two different phones. Attempt to finish both requests. An instant system must allow only one reservation. A staff-reviewed system can collect two requests, but only one customer can receive confirmation.",
        "Refresh after accepting and try a second tap on a slow connection. Check that the customer sees the same reference and the team gets a single booking. Test a cancellation and check when the slot becomes available again."
      ]},
      {heading:"Decide what you need to ask",paragraphs:[
        "A first request may need only a service, a date, a time and a way to reply. Ask for more only when someone needs it to decide. Keep private medical notes out of a general-purpose booking message.",
        "The Webby demonstration lets you act as the customer and the front desk in one browser. It uses sample availability. A live calendar and real messages require separate integration and testing."
      ]}
    ],
    checks:["A pending request cannot be mistaken for a reservation.","A suggested time needs a clear answer from the customer.","Two people cannot both confirm the final slot."]
  },
  catalogue:{
    title:"How to build a WhatsApp product catalogue enquiry",
    description:"Help a buyer request the right product, size and quantity. See a sample dealer enquiry, stock changes and how to route questions to the correct sales desk.",
    heading:["Which pack did","they mean?"],
    answer:"Put the product code, size and quantity in a message the buyer can review. Let the buyer choose whether they need a retail quote or dealer terms. Route the request to the team that can answer it.",
    example:"“Two tomato packs” could mean 20 g or 50 g. In the Seedhouse demo choose 25 g, select two packs and tick the dealer option. The preview identifies SH-TM-25 and asks about terms and minimum order.",
    action:["Try the catalogue","/catalogue/"],
    sections:[
      {heading:"Give each option a stable identity",paragraphs:[
        "Show a readable name beside a product code. Keep the pack size and number of packs separate. Two 25 g packs may have the same total weight as one 50 g pack, but the warehouse needs to know which one to pick.",
        "The demo derives a code from the brand, crop and weight so you can see the change. In a live store, keep the IDs your inventory system uses. Preserve earlier order details when a product is edited."
      ]},
      {heading:"Ask one routing question",paragraphs:[
        "A retail buyer may need a delivery date. A dealer may want to know the minimum order and which region you serve. Show the destination and preview the question before the buyer opens WhatsApp.",
        "If sales must confirm the price, leave the total out. If you do show a price, label the currency, unit and any conditions. A request for a quote should never look like an accepted order."
      ]},
      {heading:"Test what happens when stock changes",paragraphs:[
        "Switch off availability for one product. A buyer should be able to ask when the next batch will arrive. Check a second brand to make sure its stock did not change. Try an invalid weight and confirm that the old listing remains usable.",
        "Switch languages after choosing the quantity. The visible name can change, but the code, weight, count and sales destination should still describe the same request."
      ]},
      {heading:"Count conversations accurately",paragraphs:[
        "Opening WhatsApp with a draft only shows that someone clicked. The buyer can still edit or close it. Count an enquiry when the message arrives, and track a confirmed order separately.",
        "In our fictional catalogue you can inspect the message without contacting a real business. For a launch, check the approved destination on mobile and desktop and offer a fallback for visitors without WhatsApp."
      ]}
    ],
    checks:["The buyer can review the exact variant and quantity.","Retail and dealer requests reach the intended team.","A preview, an incoming message and an order are counted separately."]
  }
};
