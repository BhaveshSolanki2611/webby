import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import {guideKeys,guideUrl} from "@/lib/guide-plans";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths=[
    "/", "/motion/", "/ember/", "/workshop/", "/exam/", "/catalogue/", "/appointment/",
    "/guides/", ...guideKeys.map(guideUrl), "/privacy/", "/terms/"
  ];
  return paths.map(path => ({url: new URL(path,siteConfig.url).href}));
}
