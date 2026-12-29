"use client";

import {useReducer,useRef} from "react";
import {ArrowRight, CheckCircle2, RotateCcw, WifiOff} from "lucide-react";
import {quiz,paper,attempt} from "@/lib/simulations";

export default function Test(){
  const [state,send]=useReducer(attempt,paper);
  const {answers,saved,sends,confirmed}=state;
  const heading=useRef<HTMLHeadingElement>(null);
  const next=(type:"submit"|"reset")=>{
    send({type});
    requestAnimationFrame(()=>{
      if(!heading.current)return;
      heading.current.focus({preventScroll:true});
      const pos=heading.current.getBoundingClientRect();
      if(pos.top<100||pos.top>innerHeight-80)heading.current.scrollIntoView({block:"center"});
    });
  };
  return <div className="bench exam">
    <div className="demo-sheet">
      <div className="sheet-mast"><strong>Second Bell</strong>
        <button type="button" onClick={()=>next("reset")}><RotateCcw size={14}/> Reset</button>
      </div>
      <div className="product-scene">
        <div><span className="serial">Attempt 017</span>
          <h2 tabIndex={-1} ref={heading}>{confirmed?"Test receipt":saved?"Connection lost":"Practice test"}</h2>
          <span className="exam-status">{confirmed?"Result found":saved?"No reply received":answers.filter(n=>n>=0).length+" of 3 answered"}</span>
        </div>
        <img alt="" src="/media/test-art.webp" width="820" height="598"/>
      </div>
      {!saved?<form className="quiz" onSubmit={e=>{e.preventDefault();next("submit");}}>
        {quiz.map((q,i)=><fieldset key={q.q}>
          <legend>{i+1}. {q.q}</legend>
          <div>{q.options.map((o,j)=><label key={o}><input type="radio" required name={"q"+i} value={j}
            checked={answers[i]===j} onChange={()=>send({type:"answer",index:i,option:j})}/><span>{o}</span></label>)}</div>
        </fieldset>)}
        {state.error&&<p className="demo-error" role="alert">{state.error}</p>}
        <button className="demo-btn">Submit test <ArrowRight size={18}/></button>
      </form>:confirmed?<div className="exam-result">
        <p role="status"><CheckCircle2 size={23}/> Original result found</p>
        <h3>Score <strong>{saved.score} / {quiz.length}</strong></h3>
        <p>Both requests used attempt {saved.id}. Your retry retrieved the original receipt.</p>
        <details><summary>Review answers</summary>{quiz.map((q,i)=><div key={q.q}>
          <b>{q.q}</b><p>Your answer · {q.options[saved.answers[i]]} {q.correct===saved.answers[i]?"✓":" · Correct answer · "+q.options[q.correct]}</p><p>{q.why}</p>
        </div>)}</details>
        <button className="demo-btn" onClick={()=>next("reset")}>Try again <RotateCcw size={18}/></button>
      </div>:<div className="exam-result">
        <p role="status"><WifiOff size={23}/> Your first reply was lost</p>
        <p>The simulated server saved your work before the connection dropped. Check the same attempt for your score.</p>
        <button className="demo-btn" onClick={()=>next("submit")}>Retry attempt 017 <ArrowRight size={18}/></button>
      </div>}
      <div className="exam-log" aria-live="polite"><span>Demo server</span>
        <b>{sends} request{sends===1?"":"s"} · {saved?"1 result":"0 results"}</b></div>
    </div>
  </div>;
}
