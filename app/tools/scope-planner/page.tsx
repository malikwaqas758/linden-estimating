import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import ScopePlanner from "@/components/ScopePlanner";
import { SITE } from "@/lib/seo";

const faqs = [
  {
    q: "Does the planner give me a price?",
    a: "No, deliberately. Estimating fees depend on the actual drawing set, so any price from dropdowns alone would be invented. The planner scopes deliverables and documents; we then confirm one fixed fee in writing after seeing your drawings.",
  },
  {
    q: "What does the complexity band mean?",
    a: "It is a planning signal based on trades, drawing pages and document type - straightforward, moderate, detailed or complex. It helps you judge how much checking and coordination the job needs, not what it will cost.",
  },
  {
    q: "Is my information sent anywhere?",
    a: "No. The planner runs entirely in your browser. Nothing is uploaded or stored until you choose to copy the summary and email it to us with your drawings.",
  },
  {
    q: "Which countries does the planner cover?",
    a: "The United States, United Kingdom, Ireland, Canada and Australia, with the measurement standard and units for each market shown in the result.",
  },
];

export const metadata: Metadata = {
  title: "Estimating Scope Planner | Linden Estimating",
  description:
    "Free estimating scope planner - recommended deliverables, documents to send and complexity band. No sign-up, runs in your browser.",
  alternates: { canonical: SITE + "/tools/scope-planner/" },
  openGraph: {
    title: "Estimating Scope and Deliverables Planner | Linden Estimating",
    description: "Plan deliverables and documents before requesting a fixed estimating quote.",
    url: SITE + "/tools/scope-planner/",
    siteName: "Linden Estimating",
    type: "website",
    images: [{ url: SITE + "/images/tool-planner.jpg" }],
  },
};

export default function ScopePlannerPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Tools", item: SITE + "/tools/" },
          { "@type": "ListItem", position: 3, name: "Scope Planner", item: SITE + "/tools/scope-planner/" },
        ],
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }} />
      <section className="page-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="page-hero-photo" src="/images/tool-planner.jpg" alt="Estimating scope planner - checklist clipboard beside plans" width={1600} height={900} fetchPriority="high" />
        <div className="page-hero-shade" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span className="sep"> / </span>
              <Link href="/tools/">Tools</Link><span className="sep"> / </span>
              <span aria-current="page">Scope Planner</span>
            </nav>
            <p className="kicker">Free tool</p>
            <h1>Estimating Scope Planner</h1>
            <p className="page-hero-sub">
              Five answers in, a deliverables list and sending checklist out -
              so your fixed quote request is right first time.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ScopePlanner />
          <article className="article" style={{ marginTop: 48 }}>
            <h2>How to use your estimating scope planner result</h2>
            <p>
              Copy the enquiry summary, attach or link your drawings, and email both
              to info@lindenestimating.com. We review the documents and reply with a
              fixed quote, confirmed scope and delivery date in writing. New to
              ordering estimating work? Read{" "}
              <Link href="/blog/what-to-send-an-estimator/">what to send an estimator</Link>{" "}
              and <Link href="/blog/how-to-read-a-quantity-takeoff/">how to read a quantity takeoff</Link>{" "}
              before the documents come back.
            </p>
          </article>
        </div>
      </section>
      <Faq faqs={faqs} />
    </>
  );
}
