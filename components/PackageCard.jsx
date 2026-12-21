const Screen=({bg,fg,title,className,z=0,small})=><div className={`absolute overflow-hidden rounded-lg border-[3px] border-[#22252a] shadow-2xl ${className}`} style={{background:bg,color:fg,transform:`translateZ(${z}px)`}}>
<div className="flex gap-1 p-2">{[0,1,2].map(i=><i key={i} className="h-1.5 w-1.5 rounded-full bg-current opacity-40"/>)}</div>
<p className={`px-3 font-bold leading-tight ${small?"text-[10px]":"text-lg"}`}>{title}</p><span className="mx-3 mt-2 block h-2 w-10 rounded bg-current"/>
<div className="m-3 grid grid-cols-3 gap-2"><i className="col-span-3 h-12 rounded-t-full bg-current opacity-25"/>{[1,2,3].map(i=><i key={i} className="h-8 rounded bg-current opacity-15"/>)}</div></div>;
export function Mockup({bg,fg,kind}){const t={launch:"Hello, we are open.",business:"Work with people who know.",signature:"Crafted to stand apart.",commerce:"Shop the collection."}[kind];
const p={bg,fg,title:t};
return <div aria-hidden className="relative aspect-[4/3] w-full overflow-hidden" style={{perspective:"900px",background:`linear-gradient(160deg,#fff,${kind==="business"?"#AAB8EE":"#D9D5CC"})`}}>
<div className="absolute inset-0 transition-transform duration-700 [transform-style:preserve-3d] [transform:rotateX(14deg)_rotateY(-20deg)] group-hover:[transform:rotateX(4deg)_rotateY(-6deg)]">
{kind==="signature"&&<><Screen {...p} title="" className="left-[24%] top-[6%] h-[66%] w-[66%] opacity-60" z={-60}/><Screen {...p} className="left-[15%] top-[14%] h-[68%] w-[66%]"/><Screen {...p} small className="left-[60%] top-[42%] h-[46%] w-[30%]" z={70}/></>}
{kind==="launch"&&<Screen {...p} className="left-[32%] top-[8%] h-[84%] w-[38%] !rounded-3xl" z={30}/>}
{(kind==="business"||kind==="commerce")&&<><Screen {...p} className="left-[7%] top-[13%] h-[68%] w-[76%]"/><Screen {...p} small className="left-[68%] top-[34%] h-[58%] w-[24%] !rounded-2xl" z={60}/></>}
</div></div>}
export default function PackageCard(p){const rec=p.slug==="business";
const list=<ul className="space-y-2 text-sm">{p.includes.map(i=><li key={i} className="border-b border-ink/10 pb-2">{i}</li>)}</ul>;
return <article className={`group flex flex-col bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl ${rec?"ring-2 ring-blue":""} ${p.slug==="signature"?"md:col-span-2 xl:col-span-1":""}`}>
<Mockup bg={p.bg} fg={p.fg} kind={p.slug}/><div className="flex flex-1 flex-col p-7">
<p className="h-6 text-sm font-bold text-blue">{rec&&"Recommended"}</p><h3 className="text-2xl font-semibold">{p.name}</h3><p className="mt-2 text-4xl font-extrabold tracking-tight">{p.price}</p><p className="mt-3 text-ink/70">{p.text}</p>
<p className="mt-4 text-sm"><b>Best for:</b> {p.best}</p><p className="mt-2 text-sm"><b>Timeline:</b> {p.time}</p>
<a href={"/contact?package="+p.slug} className="btn mt-6 text-center">Choose {p.name.slice(5)}</a>
<details className="mt-6 md:hidden"><summary className="cursor-pointer py-2 font-semibold">What is included</summary>{list}</details>
<div className="mt-6 hidden md:block">{list}</div></div></article>}
