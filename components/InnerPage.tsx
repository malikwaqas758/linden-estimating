import Link from "next/link";
import type { PageContent } from "@/lib/types";
import { pageImages } from "@/lib/images";
import QuoteForm from "./QuoteForm";
import Faq from "./Faq";
import JsonLd from "./JsonLd";
import { faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export default function InnerPage({
  page,
  showQuoteForm = true,
}: {
  page: PageContent;
  showQuoteForm?: boolean;
}) {
  const images = pageImages[page.slug];
  const midImage = images?.content[0];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page)} />
      <JsonLd data={faqJsonLd(page)} />
      <section className="page-hero">
        {images && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="page-hero-photo" src={images.hero} alt={images.heroAlt} width={1600} height={900} fetchPriority="high" />
        )}
        <div className="page-hero-shade" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              {page.breadcrumb.map((b, i) => (
                <span key={b.href + b.label}>
                  {i > 0 && <span className="sep"> / </span>}
                  {i === page.breadcrumb.length - 1 ? (
                    <span aria-current="page">{b.label}</span>
                  ) : (
                    <Link href={b.href}>{b.label}</Link>
                  )}
                </span>
              ))}
            </nav>
            <p className="kicker">{page.eyebrow}</p>
            <h1>{page.h1}</h1>
            <p className="page-hero-sub">{page.description}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={midImage ? "intro-split" : undefined}>
            <article className="article">
              <div className="intro">
                {page.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {page.sections.slice(0, 2).map((s) => (
                <SectionBlock key={s.heading} s={s} />
              ))}
            </article>
            {midImage && (
              <figure className="photo tall">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={midImage.src} alt={midImage.alt} width={1100} height={1265} loading="lazy" />
                <figcaption>{midImage.caption}</figcaption>
              </figure>
            )}
          </div>

          <article className="article">
            {page.sections.slice(2).map((s) => (
              <SectionBlock key={s.heading} s={s} />
            ))}
          </article>

          {page.related.length > 0 && (
            <div className="related-wrap">
              <h2>Related services</h2>
              <div className="related-grid">
                {page.related.map((r) => (
                  <Link key={r.href + r.label} href={r.href}>
                    <h3>{r.label}</h3>
                    <p>{r.note}</p>
                    <span className="text-link">Read more</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {showQuoteForm && (
        <section className="section-tight" style={{ paddingTop: 0 }}>
          <div className="container">
            <QuoteForm />
          </div>
        </section>
      )}

      <Faq faqs={page.faqs} />
    </>
  );
}

function SectionBlock({ s }: { s: PageContent["sections"][number] }) {
  return (
    <div>
      <h2>{s.heading}</h2>
      {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
      {s.bullets && (
        <ul>
          {s.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
      {s.table && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {s.table.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {s.callout && <div className="callout">{s.callout}</div>}
    </div>
  );
}
