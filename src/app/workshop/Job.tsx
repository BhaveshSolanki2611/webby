"use client";

import {useReducer,useState} from "react";
import {ArrowRight, Check, CircleCheck, Clock3, RotateCcw} from "lucide-react";
import {advanceOrder, order, opening, type Role} from "@/lib/simulations";

const money=(n:number)=>"₹"+n.toLocaleString("en-IN");
const roles:Role[]=["Manager","Accounts"];
const initial={...opening,role:"Manager" as const};

export default function Job(){
  const [state,send]=useReducer(advanceOrder,initial);
  const [amount,setAmount]=useState(String(order.required));
  const {advance,released,role}=state;
  const reset=()=>{send({type:"reset"});send({type:"role",role:"Manager"});setAmount(String(order.required));};
  const label=released?"Released":advance?"Ready for release":"Awaiting advance";
  return <div className="bench machine">
    <div className="demo-sheet">
      <div className="sheet-mast"><strong>Pineform Works</strong>
        <button type="button" onClick={reset}><RotateCcw size={14}/> Reset</button>
      </div>
      <div className="product-scene">
        <div><span className="serial">{released?order.reference:order.id}</span>
          <h2>12 steel frames</h2>
          <span className={"status"+(released||advance?" go":"")}>{released||advance?<CircleCheck size={14}/>:<Clock3 size={14}/>}{label}</span></div>
        <img alt="" src="/media/flow-art.webp" width="820" height="598"/>
      </div>
      <dl className="job-stats">
        <div><dt>Order value</dt><dd>{money(order.gross)}</dd></div>
        <div><dt>30% advance</dt><dd>{advance?money(advance):"₹25,500 due"}</dd></div>
        <div><dt>Balance due</dt><dd>{money(order.gross-advance)}</dd></div>
      </dl>
      {!released&&<div className="job-role" role="group" aria-label="View order as">
        {roles.map(r=><button type="button" aria-pressed={role===r} key={r} onClick={()=>send({type:"role",role:r})}>{r}</button>)}
      </div>}
      <div className="demo-action" aria-live="polite" aria-atomic="true">
        {released?<div className="job-complete"><CircleCheck size={24}/><div><b>Work order {order.reference} released.</b><p>The crew can start on all 12 frames.</p></div></div>:
          role==="Accounts"?advance?
          <><p>Deposit recorded. The manager can now release this job.</p><button className="demo-btn" onClick={()=>send({type:"role",role:"Manager"})}>Switch to Manager <ArrowRight size={18}/></button></>:
          <form onSubmit={e=>{e.preventDefault();send({type:"advance",amount:Number(amount)});}}>
            <label>Sample deposit (₹)<input name="deposit" inputMode="numeric" value={amount} maxLength={6} onChange={e=>setAmount(e.target.value.replace(/[^0-9]/g,""))}/></label>
            <button className="demo-btn">Record advance <Check size={19}/></button>
          </form>:
          <><p>{advance?"Advance confirmed. You can start production.":"Purchase order signed. Can you release it yet?"}</p>
          <button className="demo-btn" onClick={()=>send({type:"release"})}>Release work order <ArrowRight size={18}/></button></>}
        {state.error&&<p className="demo-error">{state.error}</p>}
      </div>
      <details className="job-history" open={released}>
        <summary>Activity log ({1+Number(!!advance)+Number(released)})</summary>
        <ol><li>Sales · Purchase order and pro forma on file</li>
          {!!advance&&<li>Accounts · {money(advance)} recorded</li>}
          {released&&<li>Manager · {order.reference} released</li>}
        </ol>
      </details>
    </div>
  </div>;
}
