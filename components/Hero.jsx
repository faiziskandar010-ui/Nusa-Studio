"use client";
import {useEffect,useRef} from "react";
import {island} from "@/lib/island";
export default function Hero(){
const ref=useRef(null);
useEffect(()=>island(ref.current),[]);
return <section className="relative overflow-hidden">
<canvas id="island" ref={ref} aria-hidden className="absolute inset-0 h-full w-full"/>
<div className="wrap relative flex min-h-[40rem] flex-col items-center pt-20 text-center md:min-h-[44rem] md:pt-28">
<h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tighter sm:text-7xl xl:text-8xl">Take your business to the next level.</h1>
<p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">NUSA Studio is a digital creative studio. We design and develop websites that help businesses build their digital presence and grow.</p>
<a href="/contact" className="btn mt-10">Start a project</a></div></section>}
