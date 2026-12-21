import {services,steps,links} from "@/lib/content";
export function Services({H="h2",only}){return <section id="services" className="bg-ink py-24 text-paper md:py-32"><div className="wrap">
<H className="h2 max-w-3xl">{only?"Website development":"Our services"}</H>
<div className="mt-16">{services.slice(0,only?1:3).map(s=><article key={s.name} className={`${s.soon?"opacity-60 ":""}grid gap-6 border-t border-paper/20 py-10 md:grid-cols-2 md:gap-16`}>
<div><h3 className="text-2xl font-semibold md:text-3xl">{s.name}{s.soon&&<span className="ml-3 inline-block rounded-full border border-paper/40 px-3 py-1 align-middle text-sm">Coming soon</span>}{!s.soon&&<span className="ml-3 inline-block rounded-full bg-blue px-3 py-1 align-middle text-sm">Available now</span>}</h3><p className="mt-4 max-w-md text-paper/70">{s.text}</p>{!s.soon&&<a href="/contact" className="btn mt-6">Enquire now</a>}</div>
<ul className="space-y-2 text-lg">{s.items.map(i=><li key={i}>{i}</li>)}</ul></article>)}</div></div></section>}
export function Story({H="h2"}){return <>
<section id="about" className="bg-stone py-24 md:py-32"><div className="wrap grid gap-10 md:grid-cols-2">
<H className="h2">A small studio with a clear focus</H>
<div className="space-y-5 text-lg leading-relaxed"><p>NUSA takes its name from the word for island. We see every business as its own place, with its own character, that people should be able to find and understand.</p><p>Today we focus on website development. Creative design and motion production are coming soon.</p></div></div></section>
<section id="approach" className="wrap py-24 md:py-32"><h2 className="h2">Our approach</h2>
<ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([t,d],i)=><li key={t} className="border-t-2 border-ink pt-5"><h3 className="text-2xl font-semibold">{i+1}. {t}</h3><p className="mt-3 text-ink/70">{d}</p></li>)}</ol></section></>}
export function Footer(){return <footer className="bg-ink py-14 text-paper"><div className="wrap flex flex-col gap-8 md:flex-row md:justify-between">
<div><p className="text-2xl font-extrabold">NUSA Studio</p><p className="mt-2 text-paper/60">nusastudio.online</p><a href="https://wa.me/60122702005" className="mt-1 block underline">WhatsApp 012-270 2005</a></div>
<ul className="flex flex-wrap gap-6">{links.map(([l,id])=><li key={id}><a href={id} className="hover:underline">{l}</a></li>)}</ul>
<p className="text-paper/60">© {new Date().getFullYear()} NUSA Studio</p></div></footer>}
