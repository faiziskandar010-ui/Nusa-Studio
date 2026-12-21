export function fx(){
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return()=>{};
const all=s=>[...document.querySelectorAll(s)],off=[];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
e.target.animate([{opacity:0,transform:"perspective(900px) translateY(50px) rotateX(22deg)"},{opacity:1,transform:"perspective(900px) translateY(0) rotateX(0)"}],{duration:800,easing:"cubic-bezier(.2,.7,.2,1)"})}),{threshold:.1});
all("main h1,main h2,main article,main ol li,main ul.grid>li,main details,main form,main table,main a.group,main .aspect-video").forEach(e=>io.observe(e));
if(matchMedia("(hover:hover)").matches)all("main article,main a.group,main ol li,main li.bg-white,main .aspect-video").forEach(e=>{
const move=v=>{const r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;e.style.transition="transform .15s";e.style.transform=`perspective(900px) rotateX(${-y*8}deg) rotateY(${x*10}deg) translateY(-6px)`};
const out=()=>{e.style.transform=""};e.addEventListener("pointermove",move);e.addEventListener("pointerleave",out);off.push(()=>{e.removeEventListener("pointermove",move);e.removeEventListener("pointerleave",out)})});
const v=document.getElementById("rise");
if(v){const roll=()=>{const p=Math.min(1,Math.max(0,(innerHeight-v.getBoundingClientRect().top)/(innerHeight*.75)));v.style.transform=`perspective(1000px) rotateX(${(1-p)*40}deg) scale(${.8+p*.2})`};
addEventListener("scroll",roll,{passive:true});roll();off.push(()=>removeEventListener("scroll",roll))}
return()=>{io.disconnect();off.forEach(f=>f())}}
