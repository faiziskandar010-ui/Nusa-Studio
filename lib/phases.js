export function phases(root){
const t=root.querySelector(".track"),s=[...t.children],b=[...root.querySelectorAll("[data-go]")];let cur=0,seen=false;
root.classList.add("js");
const paint=()=>{s.forEach((e,j)=>{e.classList.toggle("cur",j===cur);e.classList.toggle("on",seen&&j===cur)});b.forEach((e,j)=>e.setAttribute("aria-current",j===cur))};
const go=i=>t.scrollTo({left:s[i].offsetLeft+s[i].offsetWidth/2-t.clientWidth/2,behavior:"smooth"});
const scroll=()=>{const m=t.scrollLeft+t.clientWidth/2,d=e=>Math.abs(e.offsetLeft+e.offsetWidth/2-m);const i=s.reduce((a,e,j)=>d(e)<d(s[a])?j:a,0);if(i!==cur){cur=i;paint()}};
t.addEventListener("scroll",scroll,{passive:true});
const io=new IntersectionObserver(([e])=>{if(e.intersectionRatio>=.5)seen=true;else if(!e.isIntersecting)seen=false;paint()},{threshold:[0,.5]});io.observe(t);
b.forEach((e,i)=>e.onclick=()=>go(i));s.forEach((e,i)=>e.onclick=()=>go(i));paint();
return()=>{io.disconnect();t.removeEventListener("scroll",scroll)}}
