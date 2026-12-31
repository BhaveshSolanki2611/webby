import type { Metadata,Viewport } from "next";
import {siteConfig as site} from "@/data/site";
import Shell from "@/components/Shell";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import "./responsive.css";

export const metadata:Metadata={
  metadataBase:new URL(site.url),
  title:{default:site.title,template:"%s · Webby"},
  description:site.description,
  openGraph:{type:"website",siteName:"Webby",title:site.title,description:site.description,
    images:[{url:"/social.jpg",width:1200,height:630,alt:"Webby, independent digital studio in New Delhi"}]},
  twitter:{card:"summary_large_image",title:site.title,description:site.description,images:["/social.jpg"]},
};
export const viewport:Viewport={themeColor:"#fbfbf9",width:"device-width",initialScale:1};
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><Shell buildYear={new Date().getUTCFullYear()}>{children}</Shell></body></html>;
}
