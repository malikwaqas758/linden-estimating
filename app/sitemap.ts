import type { MetadataRoute } from "next";
import { allPages } from "@/lib/content";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = { url: SITE + "/", changeFrequency: "weekly" as const, priority: 1 };
  const pages = allPages.map((p) => ({
    url: SITE + p.slug,
    changeFrequency: "monthly" as const,
    priority: p.slug.startsWith("/services/") ? 0.9 : 0.7,
  }));
  return [home, ...pages];
}
