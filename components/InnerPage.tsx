import Link from "next/link";
import type { PageContent } from "@/lib/types";
import { pageImages, extraImages } from "@/lib/images";
import QuoteForm from "./QuoteForm";
import Faq from "./Faq";
import JsonLd from "./JsonLd";
import AuthorBox from "./AuthorBox";
import { faqJsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { clusterLinks } from "@/lib/cluster-links";

const NON_LANDING = new Set([
  "/about/",
  "/contact/",
  "/privacy-policy/",
  "/terms/",
  "/disclaimer/",
  "/cookie-policy/",
]);


const TRADE_LINKS = [
  ["Electrical Estimating","/trades/electrical-estimating/"],["Drywall Estimating","/trades/drywall-estimating/"],
  ["HVAC Estimating","/trades/hvac-estimating/"],["Plumbing Estimating","/trades/plumbing-estimating/"],
  ["Concrete Estimating","/trades/concrete-estimating/"],["Flooring Estimating","/trades/flooring-estimating/"],
  ["Roofing Estimating","/trades/roofing-estimating/"],["Framing and Lumber","/trades/framing-lumber-estimating/"],
  ["MEP Estimating","/trades/mep-estimating/"],["Earthwork and Sitework","/trades/earthwork-sitework-estimating/"],
  ["Masonry Estimating","/trades/masonry-estimating/"],["Steel and Metals","/trades/steel-metals-estimating/"],
  ["Painting Estimating","/trades/painting-estimating/"],["Insulation and Envelope","/trades/insulation-envelope-estimating/"],
  ["Waterproofing Estimating","/trades/waterproofing-estimating/"],["Fireproofing Estimating","/trades/fireproofing-estimating/"],
  ["Mechanical Estimating","/trades/mechanical-estimating/"],["Millwork and Joinery","/trades/millwork-joinery-estimating/"],
  ["Demolition Estimating","/trades/demolition-estimating/"],["Landscaping Estimating","/trades/landscaping-estimating/"],
  ["Civil and Infrastructure","/trades/civil-infrastructure-estimating/"],["Glazing Estimating","/trades/glazing-estimating/"],
  ["Ceilings Estimating","/trades/ceilings-estimating/"],["Doors, Windows and Hardware","/trades/doors-windows-hardware/"],
  ["Fire Protection Estimating","/trades/fire-protection-estimating/"],["Groundworks Estimating","/trades/groundworks-estimating/"],
  ["Fit-Out Estimating","/trades/fit-out-estimating/"],["Fence and Gutter Estimating","/trades/fence-gutter-estimating/"],
].map(([label, href]) => ({ label, href }));

const COUNTRY_CHILDREN: Record<string, { label: string; href: string }[]> = {
  "/us/": [{ label: "Quantity Takeoff Services USA", href: "/us/quantity-takeoff/" }, { label: "Subcontractor Estimating USA", href: "/us/subcontractor-estimating/" }, { label: "General Contractor Estimating USA", href: "/us/general-contractor-estimating/" }, { label: "Public Works Estimating USA", href: "/us/public-bid-estimating/" }, { label: "Public Bid Estimating", href: "/services/public-bid-estimating/" }],
  "/uk/": [{ label: "Bill of Quantities Service UK", href: "/uk/bill-of-quantities/" }, { label: "Quantity Takeoff Service UK", href: "/uk/quantity-takeoff/" }, { label: "Tender Pricing UK", href: "/uk/tender-pricing/" }, { label: "Extension Estimating UK", href: "/uk/extension-estimating/" }, { label: "Quantity Surveying Support UK", href: "/uk/quantity-surveying-support/" }, { label: "Extension and Renovation Estimating", href: "/projects/extension-renovation-estimating/" }],
  "/ie/": [{ label: "Bill of Quantities Ireland", href: "/ie/bill-of-quantities/" }, { label: "Tender Pricing Ireland", href: "/ie/tender-pricing/" }, { label: "Quantity Surveying Support Ireland", href: "/ie/quantity-surveying-support/" }, { label: "Extension and Renovation Estimating Ireland", href: "/ie/extension-renovation-estimating/" }],
  "/ca/": [{ label: "Quantity Takeoff Canada CAD", href: "/ca/pricing/" }, { label: "Subcontractor Takeoff Canada", href: "/ca/subcontractor-takeoff/" }, { label: "Bid Leveling Canada", href: "/ca/bid-leveling/" }, { label: "Quantity Takeoff", href: "/services/quantity-takeoff/" }],
  "/au/": [{ label: "Quantity Surveying Services Australia", href: "/au/quantity-surveying-boq/" }, { label: "Construction Takeoff Services Australia", href: "/au/quantity-takeoff/" }, { label: "Residential Estimating Australia", href: "/au/residential-estimating/" }, { label: "Commercial Estimating Australia", href: "/au/commercial-estimating/" }],
  "/ae/": [{ label: "Bill of Quantities", href: "/services/bill-of-quantities/" }, { label: "Tender Pricing", href: "/services/tender-pricing/" }, { label: "Saudi Arabia BOQ", href: "/sa/" }, { label: "Qatar BOQ", href: "/qa/" }],
  "/sa/": [{ label: "Bill of Quantities", href: "/services/bill-of-quantities/" }, { label: "Tender Pricing", href: "/services/tender-pricing/" }, { label: "UAE BOQ", href: "/ae/" }, { label: "Qatar BOQ", href: "/qa/" }],
  "/qa/": [{ label: "Bill of Quantities", href: "/services/bill-of-quantities/" }, { label: "Civil and Infrastructure Estimating", href: "/trades/civil-infrastructure-estimating/" }, { label: "UAE BOQ", href: "/ae/" }, { label: "Saudi Arabia BOQ", href: "/sa/" }],
  "/nz/": [{ label: "Bill of Quantities", href: "/services/bill-of-quantities/" }, { label: "Australia Estimating", href: "/au/" }, { label: "Quantity Takeoff", href: "/services/quantity-takeoff/" }],
  "/kw/": [{ label: "Bill of Quantities", href: "/services/bill-of-quantities/" }, { label: "UAE BOQ", href: "/ae/" }, { label: "Oman Quantity Surveying", href: "/om/" }],
  "/om/": [{ label: "Bill of Quantities", href: "/services/bill-of-quantities/" }, { label: "UAE BOQ", href: "/ae/" }, { label: "Kuwait Quantity Surveying", href: "/kw/" }],
};

const PROCESS = [
  { n: "01", t: "Send the drawings", d: "Email the drawing set or a download link, with your bid date and the scope you need priced or measured." },
  { n: "02", t: "Fixed quote in writing", d: "We look at the drawings first, then confirm one fixed fee and a delivery date before any work starts." },
  { n: "03", t: "Measure and price", d: "Quantities are taken off sheet by sheet, with assumptions, exclusions and allowances written down, not hidden." },
  { n: "04", t: "Check and deliver", d: "You receive the spreadsheet and the colour-marked plans together, so every line can be traced back to a sheet." },
];

const SEND_LIST = [
  "Latest drawing set, with revision date and addenda",
  "Specification sections that affect quantities or rates",
  "Bid form or bill format, if your tender has one",
  "Bid deadline, and the date you need numbers back",
  "Trades or packages in scope, and anything to exclude",
  "Site location, so regional rates and units are right",
];

function anchorId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function InnerPage({
  page,
  showQuoteForm = true,
  children,
  afterArticle,
}: {
  page: PageContent;
  showQuoteForm?: boolean;
  children?: React.ReactNode;
  afterArticle?: React.ReactNode;
}) {
  const images = pageImages[page.slug];
  const extras = extraImages[page.slug] || [];
  const landing = !NON_LANDING.has(page.slug);
  const splitImages = [...(images?.content || []), ...extras];
  const relatedAll = [...page.related, ...(clusterLinks[page.slug] || [])].filter(
    (r, i, arr) => r.href !== page.slug && arr.findIndex((x) => x.href === r.href) === i
  );
  const ctaImage = extras[1] || extras[0] || images?.content[0];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page)} />
      <JsonLd data={faqJsonLd(page)} />
      <JsonLd data={serviceJsonLd(page)} />
      <section className="page-hero landing-hero">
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
            {landing && (
              <div className="hero-ctas landing-ctas">
                <a className="btn btn-primary" href="#quote">Get a fixed quote</a>
                <Link className="btn btn-outline" href="/samples/">See sample format</Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {children}

      {showQuoteForm && (
        <section className="quote-section" id="quote" aria-label="Request a fixed quote">
          <div className="container">
            <QuoteForm />
          </div>
        </section>
      )}

      {landing && (
        <section className="trust-strip-wrap" aria-label="Why contractors use Linden Estimating">
          <div className="container">
            <div className="hero-points landing-points landing-trust">
              <div><strong>Fixed fee first</strong>Quoted after seeing your drawings, agreed in writing.</div>
              <div><strong>Marked plans included</strong>Every quantity traces back to a sheet you can audit.</div>
              <div><strong>Worldwide, Tier 1 first</strong>US, UK, Canada, Australia and Ireland standards.</div>
            </div>
          </div>
        </section>
      )}

      {landing && (
        <section className="quote-band-wrap">
          <div className="container">
            <div className="quote-band">
              <div className="quote-band-text">
                <p className="kicker">Fixed quote first</p>
                <h2>Send drawings, get one fixed fee</h2>
                <p>No hourly meter. We review the set, confirm scope, fee and delivery date in writing.</p>
              </div>
              <div className="quote-band-actions">
                <a className="btn btn-primary" href="#quote">Get a fixed quote</a>
                <a className="quote-band-email" href="mailto:info@lindenestimating.com">info@lindenestimating.com</a>
              </div>
            </div>
            <nav className="toc-row" aria-label="On this page">
              <span className="toc-label">On this page</span>
              <ul className="toc-chips">
                {page.sections.map((s) => (
                  <li key={s.heading}><a href={`#${anchorId(s.heading)}`}>{s.heading}</a></li>
                ))}
                <li><a href="#how-it-runs">How it runs</a></li>
                <li><a href="#what-to-send">What to send</a></li>
              </ul>
            </nav>
          </div>
        </section>
      )}

      <section className="section landing-section">
        <div className="container">
            <article className="article landing-article">
              <div className="intro">
                {page.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {page.sections.map((s, idx) => (
                <div key={s.heading}>
                  <SectionBlock s={s} />
                  {landing && idx === 0 && splitImages[0] && (
                    <figure className="photo wide landing-figure">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={splitImages[0].src} alt={splitImages[0].alt} width={1200} height={750} loading="lazy" />
                      <figcaption>{splitImages[0].caption}</figcaption>
                    </figure>
                  )}
                  {landing && idx === 2 && splitImages[1] && (
                    <div className="landing-split">
                      <figure className="photo">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={splitImages[1].src} alt={splitImages[1].alt} width={1100} height={825} loading="lazy" />
                        <figcaption>{splitImages[1].caption}</figcaption>
                      </figure>
                      <div className="landing-split-text">
                        <h3>Measured from your drawings, not guessed</h3>
                        <p>
                          Scope, assumptions and exclusions are written into the deliverable, so your bid team
                          can see exactly what was counted, what was allowed for, and what still needs a rate
                          or a decision from you before submission.
                        </p>
                        <Link className="text-link" href="/tools/scope-planner/">Plan your scope with our free planner</Link>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {landing && splitImages[2] && (
                <figure className="photo wide landing-figure">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={splitImages[2].src} alt={splitImages[2].alt} width={1200} height={750} loading="lazy" />
                  <figcaption>{splitImages[2].caption}</figcaption>
                </figure>
              )}
            </article>

        </div>
      </section>

      {afterArticle}

      {landing && (
        <section className="section band-white landing-band" id="how-it-runs">
          <div className="container">
            <div className="section-head rule-head">
              <p className="kicker">Process</p>
              <h2>How it runs, from drawings to delivery</h2>
              <p>Four steps, agreed up front. The same discipline on a single trade or a full tender.</p>
            </div>
            <div className="process-grid">
              {PROCESS.map((s) => (
                <div className="process-card" key={s.n}>
                  <span className="process-num">{s.n}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
            <div className="landing-two-col" id="what-to-send">
              <div>
                <h3 className="landing-h3">What to send to start</h3>
                <ul className="check-list">
                  {SEND_LIST.map((item) => (
                    <li key={item}><span className="tick">&#10003;</span>{item}</li>
                  ))}
                </ul>
                <Link className="text-link" href="/blog/what-to-send-an-estimator/">Read the full sending checklist</Link>
              </div>
              <div className="sample-panel">
                <div className="sample-head">
                  <h3>What lands in your inbox</h3>
                  <span className="sample-tag">Format example</span>
                </div>
                <p className="sample-note">Illustrative layout only. Your quantities, rates and totals come from your drawings.</p>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr><th>Item</th><th>Unit</th><th>Qty</th><th>Sheet</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>Measured work item, described</td><td>m2 / SF</td><td>From drawings</td><td>A-101</td></tr>
                      <tr><td>Allowance, stated openly</td><td>Item</td><td>Agreed basis</td><td>Spec</td></tr>
                      <tr><td>Exclusion, listed in writing</td><td>-</td><td>Not counted</td><td>Notes</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="sample-note">Spreadsheet, marked plans, assumptions and exclusions arrive together.</p>
                <Link className="text-link" href="/samples/">See the sample format</Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {(page.slug === "/trades/" || ["/us/","/uk/","/ie/","/ca/","/au/","/ae/","/sa/","/qa/","/nz/","/kw/","/om/"].includes(page.slug)) && (
        <section className="section landing-related">
          <div className="container">
            <div className="section-head rule-head">
              <p className="kicker">Browse</p>
              <h2>{page.slug === "/trades/" ? "All trade estimating pages" : "Services for this country"}</h2>
            </div>
            <div className="hub-link-grid">
              {(page.slug === "/trades/" ? TRADE_LINKS : COUNTRY_CHILDREN[page.slug] || []).map((l) => (
                <Link key={l.href} href={l.href} className="hub-link">{l.label}</Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.slug.startsWith("/guides/") && (<section className="section"><div className="container"><AuthorBox /></div></section>)}

      {landing && relatedAll.length > 0 && (
        <section className="section landing-related">
          <div className="container">
            <div className="section-head rule-head">
              <p className="kicker">Keep exploring</p>
              <h2>Related estimating services</h2>
            </div>
            <div className={relatedAll.length % 4 === 0 ? "related-cards four" : "related-cards"}>
              {relatedAll.map((r) => {
                const rel = pageImages[r.href];
                return (
                  <article className="service-card" key={r.href + r.label}>
                    {rel && (
                      <div className="ph">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={rel.hero} alt={rel.heroAlt} width={900} height={563} loading="lazy" />
                      </div>
                    )}
                    <div className="service-body">
                      <h3>{r.label}</h3>
                      <p>{r.note}</p>
                      <Link className="text-link" href={r.href}>Explore this service</Link>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="related-link-row">
              <Link className="text-link" href="/pricing/">Estimating pricing basis</Link>
              <Link className="text-link" href="/tools/scope-planner/">Scope and deliverables planner</Link>
            </div>
          </div>
        </section>
      )}

      <Faq faqs={page.faqs} wide={landing} />

      {landing && ctaImage && (
        <section className="cta-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bg" src={ctaImage.src} alt={ctaImage.alt} width={1600} height={900} loading="lazy" />
          <div className="shade" aria-hidden="true" />
          <div className="container">
            <div className="cta-inner cta-left">
              <p className="kicker">Next step</p>
              <h2>Have drawings and a bid date?</h2>
              <p>Send the set over. We will confirm scope, one fixed fee and a delivery date in writing before any work starts.</p>
              <div className="hero-ctas landing-ctas">
                <a className="btn btn-primary" href="#quote">Get a fixed quote</a>
                <Link className="btn btn-outline" href="/pricing/">How pricing works</Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function SectionBlock({ s }: { s: PageContent["sections"][number] }) {
  return (
    <div className="landing-block" id={anchorId(s.heading)}>
      <h2>{s.heading}</h2>
      {s.paragraphs && (
        <div className={s.paragraphs.length > 1 ? "prose-cols" : "prose-single"}>
          {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      )}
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
