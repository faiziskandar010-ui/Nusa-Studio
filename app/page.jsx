import Hero from "@/components/Hero";
import {Founder,Extras} from "@/components/HomeExtras";
import HomePackages from "@/components/HomePackages";
import {Services} from "@/components/Sections";
export const metadata={alternates:{canonical:"/"}};
export default function Page(){return <><Hero/><Founder/><HomePackages/><Services only/><Extras/></>}
