import {services,type Service} from "../data/brief";

// The guide can pass a public example ID and a service, never a chat transcript.
// Assemble an editable English starting point only after the visitor asks for one.
const goals:Record<string,readonly [Service,string]>={
 "front-desk":[services[1],"customers to request appointments and staff to confirm or offer another time"],
 seedhouse:[services[0],"dealers to find the right product and pack size and send an enquiry to the right team"],
 ember:[services[1],"customers to choose products and a pickup time so staff can confirm the request"],
 pineform:[services[2],"our team to review a work order, record an advance and approve it for production"],
 "second-bell":[services[2],"learners to submit a test and recover their result if the connection drops"],
 motion:[services[4],"a short film that shows how our product works and gives viewers a clear next step"]
};
const purposes=[
 "a website that explains our offer and makes it easy to enquire",
 "a way for customers to browse, place an order or request a booking",
 "a web app that helps our team track work and manage access",
 "an assistant that answers from approved documents, cites its sources and hands uncertain questions to a person",
 "a short product video that shows one customer problem and how to solve it",
 "an interactive 3D experience that lets people explore our product in a browser",
 "a review of our website’s speed, accessibility and search visibility"
];
export function projectStarter(service?:Service,subject?:string){
 if(!service)return "";
 const pick=subject&&Object.hasOwn(goals,subject)?goals[subject]:undefined;
 const goal=pick&&pick[0]===service?pick[1]:purposes[services.indexOf(service)];
 return goal?"We’d like "+goal+". What would you suggest for the first version, and what would the cost and timeline depend on?":"";
}
