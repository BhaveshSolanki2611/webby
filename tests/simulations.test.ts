import {test} from "node:test";
import assert from "node:assert/strict";
import {advanceOrder,order,opening,attempt,paper,quiz} from "../src/lib/simulations";
import {retrieve} from "../src/lib/guide";

test("Workshop release requires the right role and the exact deposit, even on retries",()=>{
  const change=(s:typeof opening)=>advanceOrder(s,{type:"role",role:"Manager"});
  const release=(s:typeof opening)=>advanceOrder(s,{type:"release"});
  const pay=(s:typeof opening,amount=Number(order.required))=>advanceOrder(s,{type:"advance",amount});
  assert.ok(release(opening).error);
  assert.ok(release(change(opening)).error);
  assert.equal(pay(change(opening)).advance,0);
  for(const invalid of [NaN, Infinity,0,-25500,25499,25501,85000]){
    const bad=pay(opening,invalid);
    assert.ok(bad.error);
    assert.equal(release(change(bad)).released,false);
  }
  const paid=pay(opening);
  assert.equal(order.gross-paid.advance,59500);
  assert.strictEqual(pay(paid),paid);
  assert.equal(release(paid).released,false);
  const complete=release(change(paid));
  assert.ok(complete.released);assert.equal(complete.error,"");
  assert.strictEqual(release(complete),complete);
  assert.equal(advanceOrder(complete,{type:"reset"}).advance,0);
});

test("A lost reply and repeated retry keep one result across all 27 answer sets",()=>{
  const submit=(s:typeof paper)=>attempt(s,{type:"submit"});
  assert.equal(submit(paper).saved,null);
  for(let n=0;n<27;n++){
    const answers=[n%3,Math.floor(n/3)%3,Math.floor(n/9)];
    let active=paper;
    for(let i=0;i<answers.length;i++)active=attempt(active,{type:"answer",index:i,option:answers[i]});
    const lost=submit(active);
    assert.ok(lost.saved);
    assert.equal(lost.confirmed,false);
    assert.strictEqual(attempt(lost,{type:"answer",index:1,option:0}),lost);
    const again=submit(lost);
    assert.equal(again.confirmed,true);assert.equal(again.sends,2);
    assert.strictEqual(again.saved,lost.saved);
    assert.equal(again.saved.score,answers.filter((a,i)=>a===quiz[i].correct).length);
    assert.strictEqual(submit(again),again);
    assert.strictEqual(attempt(again,{type:"reset"}),paper);
  }
});

test("The guide distinguishes demo questions from service and film requests",()=>{
  for(const [q,expected] of [
    ["How do I try the workshop demo?","pineform"],["How do the work order approvals work?","pineform"],
    ["What happens if a student loses connection during a test?","second-bell"],["Can I try your online exam?","second-bell"],
    ["Try the coffee demo","ember"],["Watch your films","motion"],["Is the film in Hindi?","motion"],
    ["Show me examples of your work","work"],["Can I get a free website demo?","demo"]
  ])assert.equal(retrieve(q)[0]?.id,expected,q);
});
