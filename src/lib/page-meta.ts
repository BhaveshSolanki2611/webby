import type {Metadata} from "next";
import {siteConfig} from "../data/site";

// Search, social previews and the sitemap should all use the same URL.
export function pageMeta(path:string,title:string,description:string,film=false):Metadata {
  const shareTitle=path==="/"?title:title+" · Webby";
  const image=film?"/film-cover.jpg":"/social.jpg";
  const alt=film?"Three short product films from Webby":"Webby digital studio in New Delhi";
  return {
    title,description,alternates:{canonical:path},
    openGraph:{type:"website",url:path,siteName:siteConfig.name,title:shareTitle,description,
      images:[{url:image,width:1200,height:630,alt}]},
    twitter:{card:"summary_large_image",title:shareTitle,description,images:[{url:image,alt}]}
  };
}
