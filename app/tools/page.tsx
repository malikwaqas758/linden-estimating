import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Free Estimating Tools | Linden Estimating",
  description:
    "Free estimating tools from Linden Estimating - plan scope and deliverables before you send drawings for a fixed quote.",
  alternates: { canonical: SITE + "/tools/" },
  openGraph: {
    title: "Free Estimating Tools | Linden Estimating",
    description: "Free estimating tools to plan scope and deliverables before you send drawings.",
    url: SITE + "/tools/",
    siteName: "Linden Estimating",
    type: "website",
    images: [{ url: SITE + "/images/tools-hero.jpg" }],
  },
  twitter: { card: "summary_large_image", images: [SITE + "/images/tools-hero.jpg"] },
};

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Tools", item: SITE + "/tools/" },
        ],
      }} />
      <section className="page-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="page-hero-photo" src="/images/tools-hero.jpg" alt="Estimating tools - calculator and drawings on a planning desk" width={1600} height={900} fetchPriority="high" />
        <div className="page-hero-shade" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span className="sep"> / </span><span aria-current="page">Tools</span>
            </nav>
            <p className="kicker">Tools</p>
            <h1>Free Estimating Tools</h1>
            <p className="page-hero-sub">
              Small, honest tools that help you scope estimating work before you
              commit to anything. No sign-up, no email required.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="blog-grid">
            <article className="blog-card">
              <Link href="/tools/scope-planner/" className="blog-card-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/tool-planner.jpg" alt="Checklist clipboard beside construction plans" width={1100} height={688} loading="lazy" />
              </Link>
              <div className="blog-card-body">
                <p className="blog-meta">Planner - 2 minutes</p>
                <h2><Link href="/tools/scope-planner/">Estimating Scope and Deliverables Planner</Link></h2>
                <p>
                  Answer five questions about your project and get a recommended
                  deliverables list, a documents-to-send checklist, a complexity
                  band and a ready-to-paste enquiry summary.
                </p>
                <Link href="/tools/scope-planner/" className="text-link">Open the planner</Link>
              </div>
            </article>
            <article className="blog-card">
              <Link href="/tools/estimating-fee-calculator/" className="blog-card-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/p23-fee-calc-hero.jpg" alt="Estimating fee calculator - working out estimating scope" width={1100} height={688} loading="lazy" />
              </Link>
              <div className="blog-card-body">
                <p className="blog-meta">Calculator - 1 minute</p>
                <h2><Link href="/tools/estimating-fee-calculator/">Estimating Fee Calculator</Link></h2>
                <p>
                  Answer five scope questions and get a complexity band plus the
                  factors that drive your fixed fee. Honest scope, never an invented price.
                </p>
                <Link href="/tools/estimating-fee-calculator/" className="text-link">Open the calculator</Link>
              </div>
            </article>
            <article className="blog-card">
              <Link href="/tools/bid-deadline-planner/" className="blog-card-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/p4-bidplanner-hero.jpg" alt="Bid deadline planner - calendar beside tender drawings" width={1100} height={688} loading="lazy" />
              </Link>
              <div className="blog-card-body">
                <p className="blog-meta">Planner - 1 minute</p>
                <h2><Link href="/tools/bid-deadline-planner/">Bid Deadline Planner</Link></h2>
                <p>
                  Enter your bid date, trades and drawing sheets and get a
                  milestone timeline that works backwards to the day drawings
                  need to leave your desk. A planning aid, not a promise.
                </p>
                <Link href="/tools/bid-deadline-planner/" className="text-link">Open the planner</Link>
              </div>
            </article>
          </div>
          <article className="article" style={{ marginTop: 44 }}>
            <h2>Estimating tools built for scope, not guesswork</h2>
            <p>
              Estimating fees depend on the actual documents - drawing quality,
              completeness, trades and deadline. A calculator that invents a price
              from three dropdowns would mislead you. The planner instead scopes the
              work properly, so the fixed quote you receive after sending drawings
              matches the job you actually have.
            </p>
            <p>
              Read more in our guide on{" "}
              <Link href="/blog/what-to-send-an-estimator/">what to send an estimator</Link>,
              or go straight to <Link href="/get-a-quote/">requesting a quote</Link>.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
