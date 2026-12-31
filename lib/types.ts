export type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  callout?: string;
};

export type Faq = { q: string; a: string };

export type PageContent = {
  slug: string; // e.g. "/services/quantity-takeoff/" or "/" for home
  title: string; // max 60 chars, includes brand where sensible
  description: string; // max 160 chars
  eyebrow: string;
  h1: string;
  intro: string[]; // 2 paragraphs, direct answer first
  sections: Section[]; // 4 to 6 unique sections
  faqs: Faq[]; // 5 to 6 on money pages
  related: { label: string; href: string; note: string }[];
  breadcrumb: { label: string; href: string }[];
};
