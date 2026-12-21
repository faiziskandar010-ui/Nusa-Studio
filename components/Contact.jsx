"use client";
import {useState} from "react";
import {services} from "@/lib/content";
export default function Contact(){
const [url,setUrl]=useState("");
function send(e){
e.preventDefault();const d=new FormData(e.currentTarget);
const u="https://wa.me/60122702005?text="+encodeURIComponent(`Hi NUSA Studio, I'm ${d.get("name")}.\nService: ${d.get("service")}\n\n${d.get("message")}`);
setUrl(u);window.open(u,"_blank","noopener");}
return <section id="contact" className="border-t border-ink/10 py-24 md:py-32"><div className="wrap grid gap-14 md:grid-cols-2">
<div><h2 className="h2">Tell us about your project</h2><p className="mt-6 max-w-md text-lg text-ink/70">Share what you need and where you are now. A few lines is enough to start.</p></div>
<form onSubmit={send} className="space-y-7">
<label className="block">Name<input name="name" required maxLength={100} autoComplete="name" className="field"/></label>
<label className="block">Website type<select name="service" className="field">{services[0].items.map(i=><option key={i}>{i}</option>)}<option>Not sure yet</option></select></label>
<label className="block">Project details<textarea name="message" required maxLength={3000} rows={4} className="field"/></label>
<button className="btn">Send enquiry on WhatsApp</button>
{url&&<p role="status">WhatsApp did not open? <a href={url} target="_blank" rel="noopener" className="underline">Open the message</a></p>}</form></div></section>}
