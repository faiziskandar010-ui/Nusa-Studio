"use client";
import {useState} from "react";
import {links} from "@/lib/content";
export default function Nav(){
const [open,setOpen]=useState(false);
return <header className="sticky top-0 z-20 border-b border-ink/10 bg-paper">
<nav aria-label="Main" className="wrap flex h-20 items-center justify-between">
<a href="/" className="text-xl font-extrabold tracking-tight">NUSA<span className="font-normal"> Studio</span></a>
<button className="lg:hidden font-semibold" aria-expanded={open} aria-controls="menu" onClick={()=>setOpen(!open)}>{open?"Close":"Menu"}</button>
<ul id="menu" className={`${open?"flex":"hidden"} absolute inset-x-0 top-20 flex-col gap-5 border-b bg-paper p-6 lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:p-0`}>
{links.map(([l,id])=><li key={id}><a href={id} onClick={()=>setOpen(false)} className="hover:text-blue">{l}</a></li>)}
<li><a href="/contact" onClick={()=>setOpen(false)} className="btn !py-2.5">Start a project</a></li>
</ul></nav></header>}
