import type { Metadata } from "next";
import type { PageContent } from "./types";
import { pageImages } from "./images";

export const SITE = "https://lindenestimating.com";
export const EMAIL = "info@lindenestimating.com";

export function pageMetadata(p: PageContent): Metadata {
  const url = SITE + p.slug;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title: p.title,
      description: p.description,
      url,
      siteName: "Linden Estimating",
      type: "website",
      images: [{ url: SITE + (pageImages[p.slug]?.hero || "/images/home-hero.jpg"), alt: pageImages[p.slug]?.heroAlt || "Linden Estimating - estimating services for contractors" }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      images: [SITE + (pageImages[p.slug]?.hero || "/images/home-hero.jpg")],
    },
    robots: { index: true, follow: true },
  };
}

export function faqJsonLd(p: PageContent) {
  if (!p.faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(p: PageContent) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: p.breadcrumb.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.label,
      item: SITE + b.href,
    })),
  };
}

export const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Linden Estimating",
  url: SITE + "/",
  email: EMAIL,
  description:
    "Remote construction estimating, quantity takeoff and bill of quantities service for contractors, subcontractors and builders.",
  areaServed: ["US", "GB", "IE", "CA", "AU"],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Linden Estimating",
  url: SITE + "/",
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: SITE + "/search/?q={search_term_string}" },
    "query-input": "required name=search_term_string",
  },
};

const COUNTRY_AREA: Record<string, string[]> = {
  us: ["US"], uk: ["GB"], ie: ["IE"], ca: ["CA"], au: ["AU"],
  ae: ["AE"], sa: ["SA"], qa: ["QA"], nz: ["NZ"], kw: ["KW"], om: ["OM"],
};

export function serviceJsonLd(p: PageContent) {
  const seg = p.slug.split("/").filter(Boolean)[0] || "";
  const isService = ["services", "trades", "for", "projects", "software"].includes(seg) || seg in COUNTRY_AREA;
  if (!isService) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.h1,
    description: p.description,
    url: SITE + p.slug,
    serviceType: "Construction estimating",
    provider: {
      "@type": "Organization",
      name: "Linden Estimating",
      url: SITE + "/",
      email: EMAIL,
    },
    areaServed: COUNTRY_AREA[seg] || ["US", "GB", "IE", "CA", "AU", "AE", "SA", "QA", "NZ", "KW", "OM"],
  };
}
