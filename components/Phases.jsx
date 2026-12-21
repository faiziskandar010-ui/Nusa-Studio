"use client";
import {useEffect,useRef} from "react";
import {phases} from "@/lib/phases";
const list=[["You reach out","Send us a WhatsApp or an enquiry. We guide you to the right package and agree the scope."],["We build your website","We design and develop it, sharing progress so you can give feedback."],["We deliver","We test, launch and hand your website over to you, ready to support your business as it grows."]];
const art=[
<div key="a" className="phone"><p className="msg">Hi NUSA, I need a website.</p><p className="msg us">Happy to help! What is your business?</p><p className="msg">A small café.</p><p className="msg us dots"><i/><i/><i/></p></div>,
<div key="b" className="win"><i className="bar"/><i className="blk a"/><i className="blk b"/><i className="blk c"/><i className="blk d"/><code>{"<YourBrand />"}</code><svg className="cursor" viewBox="0 0 24 24"><path d="M4 2l16 11-7 1-4 7z" fill="#121416" stroke="#fff" strokeWidth="1.5"/></svg><i className="click"/></div>,
<div key="c" className="launch"><div className="screen"><p className="url"><span>www.yourbrand.com</span></p><div className="page"><b/><b/><b/><b/></div></div><div className="grow"><p>Your business</p><svg viewBox="0 0 120 80">{[14,24,36,50,68].map((h,k)=><rect key={k} x={k*24+4} y={80-h} width="16" height={h} rx="3" style={{"--i":k}}/>)}<path d="M6 56 L38 46 L62 34 L112 6 M98 6 H112 V20" pathLength="1"/></svg></div><p className="live"><i/>Live</p></div>];
export default function Phases(){const ref=useRef(null);useEffect(()=>phases(ref.current),[]);
return <section id="phases" ref={ref} className="overflow-hidden bg-ink py-24 text-paper"><div className="wrap"><h2 className="h2">The whole journey</h2><p className="mt-4 text-paper/70">Swipe sideways or tap a phase.</p>
</div><div className="track mt-10">{list.map(([h,p],i)=><div key={h} className="slide"><div><p className="font-bold text-[#96AAFF]">Phase {i+1}</p><h3 className="mt-2 text-3xl font-semibold">{h}</h3><p className="mt-4 text-paper/70">{p}</p></div><div className="stage" aria-hidden>{art[i]}</div></div>)}</div>
<div className="mt-6 flex justify-center gap-3 px-4">{list.map(([h],i)=><button key={h} data-go={i} className="rounded-full border border-paper/40 px-5 py-2 aria-[current=true]:border-blue aria-[current=true]:bg-blue">Phase {i+1}</button>)}</div></section>}
