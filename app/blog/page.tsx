import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { blogPosts } from "@/lib/blog";
import { SITE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Construction Estimating Blog | Linden Estimating",
  description:
    "Construction estimating blog - reading a takeoff, sending drawings for a quote, and BOQ mistakes that cost tenders, from Linden Estimating.",
  alternates: { canonical: SITE + "/blog/" },
  openGraph: {
    title: "Estimating Blog and Guides | Linden Estimating",
    description: "Practical estimating guides for contractors, subcontractors and builders.",
    url: SITE + "/blog/",
    siteName: "Linden Estimating",
    type: "website",
    images: [{ url: SITE + "/images/blog-hero.jpg" }],
  },
  twitter: { card: "summary_large_image", images: [SITE + "/images/blog-hero.jpg"] },
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: SITE + "/blog/" },
        ],
      }} />
      <section className="page-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="page-hero-photo" src="/images/blog-hero.jpg" alt="Construction estimating blog - estimator writing beside drawings" width={1600} height={900} fetchPriority="high" />
        <div className="page-hero-shade" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span className="sep"> / </span><span aria-current="page">Blog</span>
            </nav>
            <p className="kicker">Blog</p>
            <h1>Construction Estimating Blog</h1>
            <p className="page-hero-sub">
              Our construction estimating blog shares practical notes on takeoffs, tender documents and getting a quote right
              first time - written by the Linden Estimating team.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {blogPosts.map((p) => (
              <article key={p.slug} className="blog-card">
                <Link href={p.slug} className="blog-card-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.imageAlt} width={1100} height={688} loading="lazy" />
                </Link>
                <div className="blog-card-body">
                  <p className="blog-meta">{p.category} - {p.readingTime} - Linden Estimating</p>
                  <h2><Link href={p.slug}>{p.h1}</Link></h2>
                  <p>{p.description}</p>
                  <Link href={p.slug} className="text-link">Read the guide</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="callout" style={{ marginTop: 40 }}>
            Planning a bid? Try the free{" "}
            <Link href="/tools/scope-planner/">Estimating Scope and Deliverables Planner</Link>{" "}
            to scope the work before you send drawings.
          </div>
        </div>
      </section>
    </>
  );
}
