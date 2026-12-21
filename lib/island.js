export function island(c,rgb="52,81,199"){
const x=c.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)").matches;let mx=0,my=0,a=0,id;
const move=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};addEventListener("pointermove",move);
function draw(t){const q=c.getBoundingClientRect();if(!still&&(!q.width||q.bottom<0||q.top>innerHeight)){id=requestAnimationFrame(draw);return}const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2);
if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=w*d;c.height=h*d}
x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);a+=((still?0:t/9000)+mx*1.2-a)*.05;
const R=Math.min(w*.55,620),co=Math.cos(a),si=Math.sin(a),tilt=.45+my*.25;
for(let i=-22;i<=22;i++)for(let j=-22;j<=22;j++){const u=i/22,v=j/22,r=Math.hypot(u,v);if(r>1)continue;
const y=Math.max(0,1-r*1.5)**2*.75+Math.sin(r*14-(still?0:t/600))*.025;
const X=u*co-v*si,Z=u*si+v*co,p=2.6/(2.6+Z);
x.fillStyle=`rgba(${rgb},${.2+y+(1-Z)*.12})`;x.beginPath();x.arc(w/2+X*R*p,h*.72+(Z*tilt-y)*R*.55*p,1.7*p,0,7);x.fill()}
if(!still)id=requestAnimationFrame(draw)}
id=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(id);removeEventListener("pointermove",move)}}
