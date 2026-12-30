import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/motion/", "/ember/", "/workshop/", "/exam/", "/catalogue/", "/appointment/", "/privacy/", "/terms/"].map(path => ({url: siteConfig.url + path}));
}
