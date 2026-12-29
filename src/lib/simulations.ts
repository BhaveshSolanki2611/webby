/** Local examples for the public studio. No billing, credentials or student records. */
export type Role = "Accounts" | "Manager";
export type WorkOrder = Readonly<{
  role:Role; advance:number; released:boolean; error:string;
}>;
export const order = {gross:85_000, required:25_500, id:"Q-241", reference:"WO-241"} as const;
export const opening:WorkOrder = {role:"Accounts",advance:0,released:false,error:""};
type Action =
 | {type:"role";role:Role}
 | {type:"advance"; amount:number}
 | {type:"release"}
 | {type:"reset"};
export function advanceOrder(state:WorkOrder,action:Action):WorkOrder {
  if(action.type==="reset")return opening;
  if(action.type==="role")return {...state,role:action.role,error:""};
  if(state.released)return state;
  if(action.type==="advance"){
    if(state.role!=="Accounts")return {...state,error:"Only Accounts can record a deposit."};
    if(state.advance>0)return state;
    if(action.amount!==order.required)return {...state,error:"The agreed 30% deposit is ₹25,500. Check the amount."};
    return {...state,advance:action.amount,error:""};
  }
  if(state.role!=="Manager")return {...state,error:"Switch to Manager to release this job."};
  if(state.advance!==order.required)return {...state,error:"Waiting for the advance. Switch to Accounts to record it first."};
  return {...state,released:true,error:""};
}

export const quiz=[
  {q:"Which file keeps a logo sharp at any size?",options:["JPG","SVG","GIF"],correct:1,
   why:"A vector logo in SVG uses shapes that scale without losing detail."},
  {q:"Which chart best shows enrolment over time?",options:["Line","Pie","Donut"],correct:0,
   why:"A line chart makes changes across successive dates easy to see."},
  {q:"A ₹500 course is 20% off. What do you pay?",options:["₹350","₹450","₹400"],correct:2,
   why:"20% of ₹500 is ₹100. Subtract ₹100 from ₹500 to get ₹400."}
] as const;
type Result = Readonly<{id:string;score:number;answers:readonly number[]}>;
export type Exam = Readonly<{
  answers:readonly number[]; saved:Result|null; confirmed:boolean; sends:number; error:string;
}>;
type ExamAction = {type:"answer";index:number;option:number}|{type:"submit"}|{type:"reset"};
export const paper:Exam={answers:quiz.map(()=>-1),saved:null,confirmed:false,sends:0,error:""};
export function attempt(state:Exam,action:ExamAction):Exam{
  if(action.type==="reset")return paper;
  if(state.confirmed)return state;
  if(action.type==="answer"){
    if(state.saved||!Number.isInteger(action.index)||!Number.isInteger(action.option)||!quiz[action.index]?.options[action.option])return state;
    return {...state,answers:state.answers.map((v,i)=>i===action.index?action.option:v),error:""};
  }
  // Save before losing the first acknowledgement. The second send reads the same receipt.
  if(state.saved)return {...state,sends:state.sends+1,confirmed:true,error:""};
  if(state.answers.length!==quiz.length||quiz.some((item,i)=>!item.options[state.answers[i]]))
    return {...state,error:"Please choose an answer to all three questions."};
  const score=quiz.reduce((total,item,i)=>total+Number(state.answers[i]===item.correct),0);
  const saved={id:"017",score,answers:state.answers};
  return {...state,saved,sends:state.sends+1,error:""};
}
