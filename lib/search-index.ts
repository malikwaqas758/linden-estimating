import { allPages } from "./content";
import { blogPosts } from "./blog";

export type SearchEntry = { title: string; href: string; description: string; kind: string };

export const searchIndex: SearchEntry[] = [
  { title: "Estimating Services - Home", href: "/", description: "Remote construction estimating, quantity takeoff and BOQ services. Fixed quote before work starts.", kind: "Page" },
  ...allPages.map((p) => ({
    title: p.h1,
    href: p.slug,
    description: p.description,
    kind: p.slug.startsWith("/services/") ? "Service" : p.slug.startsWith("/trades/") ? "Trade" : p.slug.startsWith("/guides/") ? "Guide" : p.slug.startsWith("/tools/") ? "Tool" : p.slug.startsWith("/software/") ? "Software" : "Page",
  })),
  { title: "Blog - Estimating Guides", href: "/blog/", description: "Practical estimating guides for contractors and subcontractors.", kind: "Blog" },
  ...blogPosts.map((p) => ({ title: p.h1, href: p.slug, description: p.description, kind: "Article" })),
  { title: "Tools", href: "/tools/", description: "Free planning tools for estimating scope and deliverables.", kind: "Tool" },
  { title: "Estimating Scope and Deliverables Planner", href: "/tools/scope-planner/", description: "Plan deliverables, documents to send and complexity before requesting a quote.", kind: "Tool" },
];
