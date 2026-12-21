import Hero from "@/components/Hero";
import {Founder,Extras} from "@/components/HomeExtras";
import Phases from "@/components/Phases";
import HomePackages from "@/components/HomePackages";
import Types from "@/components/Types";
export const metadata={alternates:{canonical:"/"}};
export default function Page(){return <><Hero/><Founder/><Phases/><HomePackages/><Types/><Extras/></>}
