import {links,packages} from "@/lib/content";
export default function sitemap(){return[...links.map(l=>l[1]),...packages.map(p=>"/packages/"+p.slug)].map(u=>({url:"https://nusastudio.online"+u}))}
