import {Manrope} from "next/font/google";
import "./globals.css";
const font=Manrope({subsets:["latin"],variable:"--font"});
const title="NUSA Studio | Digital creative agency";
const description="Website design and development for businesses building a stronger digital presence.";
export const metadata={metadataBase:new URL("https://nusastudio.online"),title,description,alternates:{canonical:"/"},openGraph:{title,description,url:"/",siteName:"NUSA Studio",type:"website"}};
export default function Layout({children}){return <html lang="en" className={font.variable}><body className="bg-paper font-sans text-ink antialiased">{children}</body></html>}
