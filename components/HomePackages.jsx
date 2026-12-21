import {packages} from "@/lib/content";
import {Mockup} from "@/components/PackageCard";
export default function HomePackages(){return <section className="wrap py-24 md:py-32"><h2 className="h2 text-center">Choose your package</h2>
<div className="mt-16 grid items-start gap-7 md:grid-cols-3">{packages.map(p=>{const rec=p.slug==="business";return <a key={p.slug} href={"/packages/"+p.slug} className={`group block overflow-hidden transition duration-500 hover:-translate-y-2 ${rec?"bg-ink text-paper md:-mt-8":"bg-white"}`}>
<Mockup bg={p.bg} fg={p.fg} kind={p.slug}/><div className="p-6 lg:p-8"><p className="h-5 text-sm font-bold">{rec&&"Recommended"}</p><h3 className="mt-2 text-2xl font-semibold">{p.name}</h3><p className="mt-2 text-4xl font-extrabold tracking-tight">{p.price}</p><p className="mt-4 opacity-70">{p.text}</p><span className="mt-7 inline-block font-semibold underline underline-offset-8 group-hover:decoration-4">View details</span></div></a>})}</div></section>}
