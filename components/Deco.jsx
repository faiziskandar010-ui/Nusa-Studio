export default function Deco({kind}){const n={layers:3,orbit:3,cubes:3,bubbles:5,floor:1}[kind];
return <div aria-hidden className={"deco "+kind}>{Array.from({length:n},(_,i)=><i key={i} style={{"--i":i}}>{kind==="cubes"&&[0,1,2,3,4,5].map(f=><b key={f}/>)}</i>)}</div>}
