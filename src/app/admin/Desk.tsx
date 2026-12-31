"use client";
import {useCallback,useEffect,useRef,useState,type FormEvent} from "react";
import {ArrowUpRight,ArrowLeft,Download,LockKeyhole,LogOut,RefreshCw,Search,Mail,MessageCircle,Phone} from "lucide-react";
import {Logo} from "@/components/Mark";
import {inboxRows,isDue,totals,remaining} from "@/lib/desk-summary";
import {stages,sources,currencies,emptyEditing,type Entry,type Editing} from "@/data/brief";

function today(){
  const d=new Date();
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
}
const when=(time:string)=>new Date(time).toLocaleString("en-IN",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
const due=(e:Entry)=>isDue(e,today());
function asCSV(rows:Entry[]){
  const columns=["ref","created","business","name","services","source","preferred","email","phone","timezone","message","link","deadline","budgetCurrency","budget","stage","owner","nextDate","currency","quote","received","receivedOn","receiptNote","note","modified"] as const;
  function protect(value:string|number|string[]){
    const raw=String(value??"");
    const safe=/^[\s\u0000-\u001f]*[=+\-@]/.test(raw)?"'"+raw:raw;
    return '"'+safe.replaceAll('"','""')+'"';
  }
  return "\ufeff"+[columns.join(","),...rows.map(e=>columns.map(k=>protect(e[k])).join(","))].join("\r\n");
}
function download(body:Blob,name:string){
  const anchor=document.createElement("a");
  anchor.href=URL.createObjectURL(body);anchor.download=name;anchor.click();
  setTimeout(()=>URL.revokeObjectURL(anchor.href),10000);
}
class InvalidSession extends Error {}
async function request<T>(body:object,path="/api/desk"):Promise<T>{
  const r=await fetch(path,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},
    cache:"no-store",body:JSON.stringify(body),signal:AbortSignal.timeout(27000)});
  if(r.status===401&&path==="/api/desk")throw new InvalidSession("Session ended. Sign in again.");
  if(r.status===429)throw Error("Too many requests. Try again in one minute.");
  if(r.ok&&r.headers.get("content-type")==="application/octet-stream")return await r.blob() as T;
  const j=await r.json().catch(()=>({error:"Couldn’t verify the server response."}));
  if(!r.ok||!j.ok)throw Error(j.error||"Couldn’t complete your request.");
  return j;
}
function editFor(e:Entry){
  const {stage,note,nextDate,owner,currency,quote,received,receivedOn,receiptNote}=e;
  return {stage,note,nextDate,owner,currency,quote,received,receivedOn,receiptNote};
}

export default function Desk(){
  const [state,setState]=useState<"connecting"|"signin"|"ready">("connecting");
  const [items,setItems]=useState<Entry[]>([]),[cursor,setCursor]=useState<string|null>(null);
  const [selected,setSelected]=useState(""),[edit,setEdit]=useState<Editing>(emptyEditing);
  const [filter,setFilter]=useState("All"),[term,setTerm]=useState(""),[owner,setOwner]=useState("All");
  const [source,setSource]=useState("All"),[sort,setSort]=useState("newest");
  const [busy,setBusy]=useState(false), [notice,setNotice]=useState(""),[error,setError]=useState("");
  const [expires,setExpires]=useState(0),[confirm,setConfirm]=useState("");
  const [mobileDetail,setMobileDetail]=useState(false),[money,setMoney]=useState("INR");
  const pass=useRef<HTMLInputElement>(null);
  const active=items.find(x=>x.id===selected);
  const dirty=!!active&&JSON.stringify(editFor(active))!==JSON.stringify(edit);
  const safeSwitch=()=>!dirty||window.confirm("Discard the unsaved changes to this enquiry?");
  const select=useCallback((entry?:Entry)=>{
    setSelected(entry?.id||"");setEdit(entry?editFor(entry):emptyEditing);setConfirm("");
    setNotice("");setError("");
  },[]);
  const signout=useCallback(()=>{
    setItems([]);setSource("All");setSort("newest");setTerm("");setFilter("All");setOwner("All");setCursor(null);setExpires(0);
    select();setState("signin");setMobileDetail(false);
  },[select]);
  const perform=useCallback(async(task:()=>Promise<void>,silent=false)=>{
    setBusy(true);setNotice("");setError("");
    try{await task();}
    catch(e){
      if(e instanceof InvalidSession)signout();
      if(!silent || !(e instanceof InvalidSession))setError(e instanceof Error?e.message:"Please retry.");
      setState(s=>s==="connecting"?"signin":s);
    }
    finally{setBusy(false);}
  },[signout]);
  const load=useCallback(async(before?:string,previous?:string)=>{
    const data=await request<{entries:Entry[];cursor:string|null;expiry:number}>({action:"list",cursor:before});
    setItems(old=>before?[...old,...data.entries.filter(x=>!old.some(e=>e.id===x.id))]:data.entries);
    setExpires(data.expiry);setCursor(data.cursor);setState("ready");
    if(!before)select(data.entries.find(x=>x.id===previous)||data.entries[0]);
  },[select]);
  useEffect(()=>{void perform(()=>load(),true);},[perform,load]);
  useEffect(()=>{
    if(!expires)return;
    const timer=window.setTimeout(()=>{signout();setError("Your session has ended. Please sign in again.");},Math.max(0,expires-Date.now()));
    function restore(e:PageTransitionEvent){if(e.persisted||Date.now()>=expires)signout();}
    window.addEventListener("pageshow",restore);
    return ()=>{clearTimeout(timer);window.removeEventListener("pageshow",restore);};
  },[expires,signout]);
  useEffect(()=>{
    if(!dirty)return;
    const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true;};
    window.addEventListener("beforeunload",warn);return()=>window.removeEventListener("beforeunload",warn);
  },[dirty]);
  function login(e:FormEvent){
    e.preventDefault();if(busy)return;
    const key=pass.current?.value.trim();
    if(pass.current)pass.current.value="";
    void perform(async()=>{await request({key},"/api/login");await load();});
  }
  function save(e:FormEvent){
    e.preventDefault();if(!active||busy)return;
    if(edit.currency==="Other"&&(edit.received||edit.quote)){
      setError("Choose a specific deal currency before saving a quote or receipt.");return;
    }
    void perform(async()=>{
      const r=await request<{entry:Entry}>({action:"save",id:active.id,rev:active.rev,edit});
      setItems(rows=>rows.map(x=>x.id===active.id?r.entry:x));
      select(r.entry);setNotice("Saved · "+r.entry.ref);
    });
  }
  function change(p:Partial<Editing>){setEdit(e=>({...e,...p}));setNotice("");setError("");}
  const banner=<>{error&&<p className="form-warning" role="alert">{error}</p>}{notice&&<p className="success" role="status">{notice}</p>}</>;
  if(state!=="ready")return <main className="desk gate"><div>
    <Logo/><div className="gate-head"><LockKeyhole size={21}/> Studio access</div>
    <h1>Enquiry inbox</h1>
    {state==="signin"?<form onSubmit={login}>
    <label>Studio access key<input ref={pass} name="key" type="password" required autoComplete="current-password" maxLength={120} placeholder="Paste your private key"/></label>
    <button className="pill blue" disabled={busy}>{busy?"Checking…":"Sign in"} <ArrowUpRight size={19}/></button>
    <p>Private to Webby. Signing in ends your previous session. Access expires after two hours.</p></form>:<p>Checking your session…</p>}
    {banner}<a className="gate-link" href="/">View public site ↗</a>
  </div></main>;
  const entries=inboxRows(items,{status:filter,term,owner,source,sort,currency:money,today:today()});
  const {quoted,balance,received}=totals(items,money);
  const show=(value:string)=>{
    setFilter(value);setTerm("");setOwner("All");setSource("All");setSort(value==="Due"?"next":"newest");setMobileDetail(false);
  };
  const amount=(n:number)=>money+" "+n.toLocaleString(money==="INR"?"en-IN":"en-US",{maximumFractionDigits:2});
  return <main className="desk">
    <header className="desk-top"><Logo/><a href="/" target="_blank" rel="noopener noreferrer">View site ↗</a>
      <button className="tool" disabled={busy} onClick={()=>safeSwitch()&&perform(()=>load(undefined,selected))}><RefreshCw size={16}/>Refresh</button>
      <button className="tool" disabled={busy} onClick={()=>safeSwitch()&&perform(async()=>{await request({action:"logout"});signout();})}><LogOut size={16}/>Sign out</button>
    </header>
    <div className="desk-title"><div><p className="kicker">Studio desk</p><h1>Enquiries</h1></div>
      <div className="desk-actions">
      <select aria-label="Summary currency" value={money} onChange={e=>setMoney(e.target.value)}>{currencies.map(c=><option key={c}>{c}</option>)}</select>
      <button className="tool" disabled={!entries.length||busy} onClick={()=>{if(window.confirm("Download a private CSV of the "+entries.length+" filtered enquiries on this device?"))download(new Blob([asCSV(entries)],{type:"text/csv;charset=utf-8"}),"webby-enquiries-"+today()+".csv");}}><Download size={15}/>Export visible</button></div>
    </div>
    <div className="stats">
      <button aria-pressed={filter==="New"} onClick={()=>show(filter==="New"?"All":"New")}>New briefs<b>{items.filter(e=>e.stage==="New").length}</b></button>
      <button aria-pressed={filter==="Due"} onClick={()=>show(filter==="Due"?"All":"Due")}>Follow-ups due<b>{items.filter(due).length}</b></button>
      <button aria-pressed={filter==="Estimate"} onClick={()=>show(filter==="Estimate"?"All":"Estimate")}>Pending quotes<b>{amount(quoted)}</b></button>
      <button aria-pressed={filter==="Balance"} onClick={()=>show(filter==="Balance"?"All":"Balance")}>Won &amp; delivered balance<b>{amount(balance)}</b></button>
      <button aria-pressed={filter==="Receipt"} onClick={()=>show(filter==="Receipt"?"All":"Receipt")}>Receipts logged<b>{amount(received)}</b></button>
    </div>
    <p className="stats-foot">{cursor?"Only loaded enquiries are included. Load more below. ":""}Totals cover all loaded records. Choose a total to filter below. Values are entered manually, with no bank sync or currency conversion. {busy&&"Working…"}</p>
    {banner}
    <div className={"desk-grid"+(mobileDetail&&active?" detail-open":"")}>
    <aside className="queue">
      <label className="lookup"><Search size={17}/><input type="search" placeholder="Name, company, service, ID…" aria-label="Find an enquiry" value={term} onChange={e=>setTerm(e.target.value)}/></label>
      <div className="selectors">
       <select aria-label="Filter stage" value={filter} onChange={e=>setFilter(e.target.value)}><option value="All">All stages</option><option value="Due">Due now</option><option value="Estimate">Quotes · {money}</option><option value="Balance">Balance · {money}</option><option value="Receipt">Receipts · {money}</option>{stages.map(s=><option key={s}>{s}</option>)}</select>
       <select aria-label="Filter owner" value={owner} onChange={e=>setOwner(e.target.value)}><option value="All">All owners</option><option>Unassigned</option><option>Bhavesh</option><option>Arjun</option></select>
      </div>
      <div className="selectors">
       <select aria-label="Filter source" value={source} onChange={e=>setSource(e.target.value)}><option value="All">All sources</option>{sources.map(s=><option key={s}>{s}</option>)}</select>
       <select aria-label="Sort enquiries" value={sort} onChange={e=>setSort(e.target.value)}><option value="newest">Newest</option><option value="oldest">Oldest</option><option value="next">Follow-up date</option></select>
      </div>
      <div className="queue-count"><span aria-live="polite">{entries.length} of {items.length} loaded</span><button onClick={()=>show("All")}>Clear filters</button></div>
      <div className="desk-list">{entries.map(e=><button key={e.id} className={e.id===selected?"current":""} disabled={busy}
        onClick={()=>{if(e.id!==selected){if(!safeSwitch())return;select(e);}setMobileDetail(true);}}>
        <span><b>{e.business||e.name}</b><small>{e.stage}</small></span><span>{e.services.join(" · ")}</span>
        <span>{e.ref} · {when(e.created)}{due(e)&&<small className="flag">Due</small>}</span>
        {e.nextDate&&<span>Follow-up · {e.nextDate}</span>}
        {remaining(e)>0&&<span>Balance · {e.currency} {remaining(e).toLocaleString("en-IN")}</span>}
      </button>)}
      {!entries.length&&<p className="blank">{items.length?"No matches in the loaded records.":"Your inbox is clear. New briefs will appear here when you refresh."}</p>}</div>
      {cursor&&<button className="tool" disabled={busy} onClick={()=>perform(()=>load(cursor))}>Load more</button>}
    </aside>
    <section className="detail">
     {active?<div key={active.id}>
      <button className="back tool" onClick={()=>setMobileDetail(false)}><ArrowLeft size={15}/>All enquiries</button>
      {!entries.some(e=>e.id===active.id)&&<p className="filter-hint" role="status">This open enquiry is outside your filters. Select a match or clear the filters.</p>}
      <div className="detail-top"><span>{active.ref} · {when(active.created)}</span><b>{active.source}</b></div>
      <h2>{active.name}</h2><p>{active.business||"Individual"} · Prefers {active.preferred}</p>
      <div className="contact-options">
       {active.email&&<a href={"mailto:"+active.email+"?subject="+encodeURIComponent("Your enquiry at Webby · "+active.ref)}><Mail size={15}/>{active.email}</a>}
       {active.phone&&<a href={"tel:"+active.phone.replace(/[^\d+]/g,"")}><Phone size={15}/>{active.phone}</a>}
       {active.phone&&active.preferred==="WhatsApp"&&<a href={"https://wa.me/"+active.phone.replace(/\D/g,"")} target="_blank" rel="noreferrer"><MessageCircle size={15}/>WhatsApp ↗</a>}
      </div>
      <div className="details-brief"><b>{active.services.join(" · ")}</b><p>{active.message}</p>
       <dl><dt>Budget</dt><dd>{active.budget?active.budgetCurrency+" "+active.budget:"Open"}</dd>
        <dt>Target date</dt><dd>{active.deadline||"Flexible"}</dd><dt>Best time</dt><dd>{active.timezone||"Not given"}</dd>
        {active.link&&<><dt>External link</dt><dd><a href={active.link} target="_blank" rel="noopener noreferrer nofollow">{active.link} ↗</a></dd></>}
       </dl>
       {active.file&&<><button className="tool" disabled={busy} onClick={()=>perform(async()=>{
        const blob=await request<Blob>({action:"file",id:active.id});
        download(blob,active.ref+"."+active.file!.type.split("/")[1]);
       })}><Download size={16}/> {active.file.name} · {Math.ceil(active.file.size/1000)} KB</button><small>Customer attachment. Check the file before opening.</small></>}
      </div>
      <form onSubmit={save}><fieldset disabled={busy} className="desk-form">
       <div className="form-two"><label>Status<select value={edit.stage} onChange={e=>change({stage:e.target.value as Editing["stage"]})}>{stages.map(s=><option key={s}>{s}</option>)}</select></label>
        <label>Owner<select value={edit.owner} onChange={e=>change({owner:e.target.value as Editing["owner"]})}><option>Unassigned</option><option>Bhavesh</option><option>Arjun</option></select></label></div>
       <label>Internal notes<textarea rows={3} maxLength={4000} placeholder="Next decision, scope, risks and client questions" value={edit.note} onChange={e=>change({note:e.target.value})}/></label>
       <div className="form-two"><label>Next follow-up<input type="date" value={edit.nextDate} onChange={e=>change({nextDate:e.target.value})}/></label>
       <label>Deal currency<select value={edit.currency} onChange={e=>change({currency:e.target.value as Editing["currency"]})}>{currencies.map(c=><option key={c}>{c}</option>)}</select></label></div>
       <div className="form-two"><label>Quoted amount<input type="number" min="0" max="9999999999" step="0.01" value={edit.quote||""} placeholder="0" onChange={e=>change({quote:Number(e.target.value)})} /></label>
       <label>Total received<input type="number" min="0" max="9999999999" step="0.01" value={edit.received||""} placeholder="0" onChange={e=>change({received:Number(e.target.value),...(+e.target.value===0?{receivedOn:"",receiptNote:""}:{})})}/></label></div>
       {edit.received>0&&<div className="form-two"><label>Last payment date<input type="date" required max={today()} value={edit.receivedOn} onChange={e=>change({receivedOn:e.target.value})}/></label>
       <label>Receipt reference<input maxLength={160} minLength={3} required value={edit.receiptNote} onChange={e=>change({receiptNote:e.target.value})} placeholder="Internal ID only"/></label></div>}
       <p>Enter only cleared payments. Keep bank details, card data and passwords out of notes.</p>
       <div className="desk-actions"><button type="submit" className="pill blue compact" disabled={!dirty||busy}>Save changes</button>{dirty&&<button className="tool" type="button" onClick={()=>select(active)}>Discard</button>}
        {notice&&<span className="success">{notice}</span>}</div>{error&&<p role="alert" className="form-warning">{error}</p>}
      </fieldset></form>
      <details className="history"><summary>Activity · {active.activity.length}</summary>{active.activity.map((a,i)=><p key={i}>{when(a.date)} · {a.change}</p>)}</details>
      <details className="history erase"><summary>Delete enquiry</summary>
       <label>Type {active.ref} to permanently delete the brief and attachment.<input autoComplete="off" value={confirm} onChange={e=>setConfirm(e.target.value)}/></label>
       <button type="button" className="tool" disabled={busy||confirm!==active.ref} onClick={()=>perform(async()=>{
        await request({action:"erase",id:active.id,rev:active.rev,ref:confirm});select();setMobileDetail(false);setItems(rows=>rows.filter(r=>r.id!==active.id));await load();
       })}>Permanently delete</button>
      </details>
     </div>:<p className="blank">Select a brief to review its details, prepare a reply and plan the next step.</p>}
    </section>
    </div>
  </main>;
}
