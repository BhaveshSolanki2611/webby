"use client";
import {useState} from "react";
import {ArrowUpRight} from "lucide-react";
import {guidePlans, selectedWork, type GuideKey} from "@/lib/guide-plans";

export default function Plan({topic}:{topic:GuideKey}){
  const [steps,choose]=useState(0);
  const plan=guidePlans[topic];
  const n=plan.choices.filter((_,i)=>steps & (1<<i)).length;
  return <section id="plan" aria-labelledby="plan-title" className="plan">
    <div className="plan-intro">
      <p className="kicker">Your project</p>
      <h2 id="plan-title">What do you <em>need?</em></h2>
      <p>Choose the parts that matter. You can edit the draft before sharing it.</p>
      <fieldset>
        <legend className="sr-only">Include in your outline</legend>
        {plan.choices.map(([label],i)=><label key={label}><input type="checkbox" checked={!!(steps & (1<<i))}
          onChange={()=>choose(prev=>prev^(1<<i))}/>{label}</label>)}
      </fieldset>
    </div>
    <div className="plan-paper">
      <div><strong>Project outline</strong><span aria-live="polite" aria-atomic="true">{n} of 3 selected</span></div>
      <p>{selectedWork(topic,steps)}</p>
      <a className="pill blue" href={"/?brief=plan&topic="+topic+"&steps="+steps+"#project-form"}>Edit this brief <ArrowUpRight size={18}/></a>
      <small>Nothing is sent when you open the form.</small>
    </div>
  </section>;
}
