import {Manrope} from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import WhatsApp from "@/components/WhatsApp";
import Fx from "@/components/Fx";
import Nav from "@/components/Nav";
import {Footer} from "@/components/Sections";
const font=Manrope({subsets:["latin"],variable:"--font"});
const title="NUSA Studio | Digital creative agency";
const description="Website design and development for businesses building a stronger digital presence.";
export const metadata={metadataBase:new URL("https://nusastudio.online"),title:{default:title,template:"%s | NUSA Studio"},description,openGraph:{title,description,siteName:"NUSA Studio",type:"website"}};
export default function Layout({children}){return <html lang="en" className={font.variable}><body className="bg-paper font-sans text-ink antialiased"><Providers><Nav/><main>{children}</main><Footer/><WhatsApp/><Fx/></Providers></body></html>}
