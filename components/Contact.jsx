"use client";
import Deco from "@/components/Deco";
import {useState,useEffect} from "react";
import {services,packages} from "@/lib/content";
export default function Contact(){
const [url,setUrl]=useState("");
const [pkg,setPkg]=useState("Not sure yet");
const opts=[...packages.map(p=>[p.slug,p.name+" ("+p.price+")"]),["commerce","NUSA Commerce (custom quotation)"]];
useEffect(()=>{const k=new URLSearchParams(location.search).get("package");const o=opts.find(x=>x[0]===k);if(o)setPkg(o[1])},[]);
function send(e){
e.preventDefault();const d=new FormData(e.currentTarget);
const u="https://wa.me/60122702005?text="+encodeURIComponent("Hi NUSA Studio, I have a project enquiry.\n"+[...d].map(([k,v])=>k+": "+(v||"-")).join("\n"));
setUrl(u);window.open(u,"_blank","noopener");}
return <section id="contact" className="relative isolate overflow-hidden border-t border-ink/10 py-24 md:py-32"><Deco kind="bubbles"/><div className="wrap grid gap-14 md:grid-cols-2">
<div><h1 className="h2">Tell us about your project</h1><p className="mt-6 max-w-md text-lg text-ink/70">Share what you need and where you are now. A few lines is enough to start.</p></div>
<form onSubmit={send} className="space-y-7">
{[["Full name","text",true],["Business or company name","text"],["Email address","email",true],["Contact number","tel",true]].map(([l,t,r])=><label key={l} className="block">{l}<input name={l} type={t} required={r} maxLength={100} className="field"/></label>)}
<label className="block">Required service<select name="Service" className="field"><option>Website Development (available now)</option><option disabled>Creative Design (coming soon)</option><option disabled>Motion Graphics and AI Production (coming soon)</option></select></label>
<label className="block">Package<select name="Package" value={pkg} onChange={e=>setPkg(e.target.value)} className="field"><option>Not sure yet</option>{opts.map(([k,v])=><option key={k} data-k={k}>{v}</option>)}</select></label>
{[["Website type",[...services[0].items,"Not sure yet"]],["Estimated budget",["Not sure yet","Around RM1,490","Around RM3,290","RM5,490 or more"]],["Timeline",["Flexible","Within 1 month","1 to 3 months"]]].map(([l,o])=><label key={l} className="block">{l}<select name={l} className="field">{o.map(v=><option key={v}>{v}</option>)}</select></label>)}
<label className="block">Project description<textarea name="Description" required maxLength={1500} rows={4} className="field"/></label>
<button className="btn">Send enquiry on WhatsApp</button>
{url&&<p role="status">WhatsApp did not open? <a href={url} target="_blank" rel="noopener" className="underline">Open the message</a></p>}</form></div></section>}
