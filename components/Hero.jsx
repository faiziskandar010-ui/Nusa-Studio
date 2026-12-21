"use client";
import {motion} from "framer-motion";
const isles=[["Websites","left-[8%] top-[10%] h-[42%] w-[58%] rounded-[58%_42%_55%_45%] bg-paper text-ink"],
["Design","right-[7%] top-[40%] h-[30%] w-[38%] rounded-[40%_60%_45%_55%] bg-stone text-ink"],
["Motion","left-[18%] bottom-[8%] h-[28%] w-[40%] rounded-[50%_50%_38%_62%] bg-ink text-paper"]];
export default function Hero(){
return <section id="top" className="wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
<div><h1 className="text-5xl font-semibold leading-[1.02] tracking-tighter sm:text-7xl xl:text-8xl">Make your business worth landing on.</h1>
<p className="mt-8 max-w-lg text-lg leading-relaxed text-ink/70">NUSA Studio is a digital creative studio. We design and develop websites that help businesses show up well online.</p>
<div className="mt-10 flex flex-wrap items-center gap-7"><a href="#contact" className="btn">Start a project</a><a href="#services" className="font-semibold underline underline-offset-8">See our services</a></div></div>
<div className="relative aspect-square overflow-hidden rounded-t-full bg-blue">
{isles.map(([n,c],i)=><motion.a key={n} href="#services" initial={{scale:.92,opacity:0}} animate={{scale:1,opacity:1}} whileHover={{y:-8}} transition={{duration:.7,delay:i*.12}}
className={`absolute grid place-items-center text-lg font-semibold shadow-[0_0_0_14px_rgba(255,255,255,.12),0_0_0_32px_rgba(255,255,255,.06)] md:text-2xl ${c}`}><span className="text-center">{n}{i>0&&<small className="block text-xs font-normal">Coming soon</small>}</span></motion.a>)}
</div></section>}
