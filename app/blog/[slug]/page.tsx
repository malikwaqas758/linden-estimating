import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Faq from "@/components/Faq";
import AuthorBox from "@/components/AuthorBox";
import { blogPosts, getPost } from "@/lib/blog";
import { SITE } from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug.replace("/blog/", "").replace(/\/$/, "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === `/blog/${slug}/`);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: SITE + post.slug },
    openGraph: {
      title: post.title,
      description: post.description,
      url: SITE + post.slug,
      siteName: "Linden Estimating",
      type: "article",
      publishedTime: post.date,
      images: [{ url: SITE + post.image }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exists = blogPosts.some((p) => p.slug === `/blog/${slug}/`);
  if (!exists) notFound();
  const post = getPost(`/blog/${slug}/`);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.h1,
        description: post.description,
        image: SITE + post.image,
        datePublished: post.date,
        author: { "@type": "Organization", name: "Linden Estimating", url: SITE + "/about/" },
        publisher: { "@type": "Organization", name: "Linden Estimating", url: SITE + "/" },
        mainEntityOfPage: SITE + post.slug,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: SITE + "/blog/" },
          { "@type": "ListItem", position: 3, name: post.h1, item: SITE + post.slug },
        ],
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }} />
      <section className="page-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="page-hero-photo" src={post.image} alt={post.imageAlt} width={1600} height={900} fetchPriority="high" />
        <div className="page-hero-shade" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span className="sep"> / </span>
              <Link href="/blog/">Blog</Link><span className="sep"> / </span>
              <span aria-current="page">{post.category}</span>
            </nav>
            <p className="kicker">{post.category} - {post.readingTime}</p>
            <h1>{post.h1}</h1>
            <p className="page-hero-sub">By Linden Estimating - {post.date}</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <article className="article">
            <div className="intro">
              {post.intro.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {post.sections.map((s) => (
              <div key={s.heading}>
                <h2>{s.heading}</h2>
                {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
                {s.bullets && (
                  <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                )}
                {s.callout && <div className="callout">{s.callout}</div>}
              </div>
            ))}
          </article>
          <AuthorBox />
          <div className="related-wrap">
            <h2>Keep reading</h2>
            <div className="related-grid">
              {post.related.map((r) => (
                <Link key={r.href} href={r.href}>
                  <h3>{r.label}</h3>
                  <p>{r.note}</p>
                  <span className="text-link">Read more</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Faq faqs={post.faqs} />
    </>
  );
}
