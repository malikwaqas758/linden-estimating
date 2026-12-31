import type { Metadata } from "next";
import type { PageContent } from "./types";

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
    },
    twitter: { card: "summary", title: p.title, description: p.description },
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
