import Deco from "@/components/Deco";
import {notFound} from "next/navigation";
import {packages} from "@/lib/content";
export const dynamicParams=false;
export const generateStaticParams=()=>packages.map(({slug})=>({slug}));
export async function generateMetadata({params}){const {slug}=await params;const p=packages.find(x=>x.slug===slug);return{title:p?.name,description:p?.text,alternates:{canonical:"/packages/"+slug}}}
export default async function Page({params}){const {slug}=await params;const p=packages.find(x=>x.slug===slug);if(!p)notFound();
return <section className="relative isolate overflow-hidden wrap py-24"><Deco kind="cubes"/><h1 className="h2">{p.name}</h1><p className="mt-6 max-w-xl text-lg">{p.text}</p><p className="mt-4 max-w-xl"><b>Best for:</b> {p.best}</p><p className="mt-2"><b>Timeline:</b> {p.time}</p>{p.price&&<p className="mt-6 text-2xl font-semibold">{p.price}</p>}<ul className="mt-6 space-y-2">{p.includes.map(i=><li key={i}>{i}</li>)}</ul><p className="mb-8 mt-6">Domain, hosting and third-party fees are not included.</p><a href={"/contact?package="+slug} className="btn">Enquire about this website</a></section>}
