import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { orgJsonLd, websiteJsonLd, faqJsonLd } from "@/lib/seo";
import { blogPosts } from "@/lib/blog";
import type { PageContent } from "@/lib/types";

const homeFaqs = [
  {
    q: "What estimating services do you offer?",
    a: "Construction estimating, quantity takeoff, cost estimating and bill of quantities preparation, plus single-trade estimating such as electrical and drywall. You can order measured quantities on their own, or a fully priced estimate ready for your bid.",
  },
  {
    q: "How much does an estimate cost?",
    a: "It depends on the size of the drawing set, the number of trades and how complete the documents are. Send the drawings and we confirm one fixed fee in writing before any work starts, so you know the full cost up front.",
  },
  {
    q: "What do I need to send for a quote?",
    a: "The drawing set in PDF, the project country, the trades you need measured or priced, and your bid date. Specifications, addenda and a scope letter help if you have them. A download link works for large sets.",
  },
  {
    q: "How fast can you turn an estimate around?",
    a: "Turnaround depends on scope and drawing quality, so we confirm the delivery date in the written quote before starting. If your bid date is tight, tell us in the first message and we will say honestly whether we can meet it.",
  },
  {
    q: "Which countries do you work in?",
    a: "We work remotely with contractors, subcontractors and builders in the United States, the United Kingdom, Ireland, Canada and Australia. Each estimate uses your currency, your units and your measurement standard, from CSI format in the US to NRM2 in the UK and ARM in Ireland.",
  },
  {
    q: "Are you a local company near me?",
    a: "No, and we will not pretend otherwise. Linden Estimating is a remote service, so there is no local office to visit. What you get instead is a fixed quote, marked plans and a spreadsheet you can check line by line before you bid.",
  },
];

const homeMeta: PageContent = {
  slug: "/",
  title: "Estimating Services for Contractors | Linden Estimating",
  description:
    "Estimating services for contractors in the US, UK, Ireland, Canada and Australia - takeoff, BOQ and cost estimating, fixed quote first.",
  eyebrow: "",
  h1: "",
  intro: [],
  sections: [],
  faqs: homeFaqs,
  related: [],
  breadcrumb: [{ label: "Home", href: "/" }],
};

export const metadata: Metadata = {
  title: homeMeta.title,
  description: homeMeta.description,
  alternates: { canonical: "https://lindenestimating.com/" },
  openGraph: {
    title: homeMeta.title,
    description: homeMeta.description,
    url: "https://lindenestimating.com/",
    siteName: "Linden Estimating",
    type: "website",
    images: [{ url: "https://lindenestimating.com/images/home-hero.jpg", alt: "Estimating services for contractors - estimator reviewing construction drawings" }],
  },
  twitter: { card: "summary_large_image", title: homeMeta.title, description: homeMeta.description, images: ["https://lindenestimating.com/images/home-hero.jpg"] },
  robots: { index: true, follow: true },
};
const services = [
  {
    title: "Construction Estimating",
    text: "A complete estimate for the whole job or your package, measured from the drawings and priced trade by trade so you can bid with your eyes open. You get the spreadsheet, the marked plans and every assumption in writing.",
    href: "/services/construction-estimating/",
    img: "/images/home-service-construction.jpg",
    alt: "Building under construction with a tower crane on site",
    feature: true,
  },
  {
    title: "Quantity Takeoff",
    text: "Measured quantities with colour-marked plans showing exactly what was counted, where it sits and how each line was built up.",
    href: "/services/quantity-takeoff/",
    img: "/images/home-service-takeoff.jpg",
    alt: "Measuring quantities from construction drawings on screen",
  },
  {
    title: "Cost Estimating",
    text: "Quantities turned into money with labour, material and plant build-ups you can adjust to your own rates before the bid goes in.",
    href: "/services/cost-estimating/",
    img: "/images/home-service-cost.jpg",
    alt: "Calculator and drawings used to build up construction costs",
  },
  {
    title: "Bill of Quantities",
    text: "BOQ preparation measured to your standard, NRM2, ARM or ASMM and ANZSMM, in a clean format your tender team can price directly.",
    href: "/services/bill-of-quantities/",
    img: "/images/home-service-boq.jpg",
    alt: "Bill of quantities documents and drawings on a desk",
  },
];

const steps = [
  { title: "Send the drawings", text: "Email the PDF set or a download link, with the country, the trades you need and your bid date. Specifications and addenda help if you have them." },
  { title: "Get a fixed quote", text: "We look through the documents first, then confirm one fixed fee and a delivery date in writing. No hourly meter running in the background." },
  { title: "We measure and price", text: "Quantities come off the drawings, get marked up sheet by sheet, and are built into your estimate in your format and currency." },
  { title: "You check and bid", text: "You receive the spreadsheet, marked plans and a list of assumptions and exclusions, in time to review before the deadline." },
];

const countries = [
  { code: "US", name: "United States", text: "USD pricing, imperial units and CSI division format for GCs and subcontractors.", href: "/us/", img: "/images/home-country-us.jpg", alt: "Construction cranes over a building site in the United States" },
  { code: "UK", name: "United Kingdom", text: "GBP, metric measurement and NRM2 bills for builders and tender teams.", href: "/uk/", img: "/images/home-country-uk.jpg", alt: "Brick construction work on a UK building site" },
  { code: "IE", name: "Ireland", text: "EUR tender estimating measured to ARM, ready for eTenders deadlines.", href: "/ie/", img: "/images/home-country-ie.jpg", alt: "Housing under construction in Ireland" },
  { code: "CA", name: "Canada", text: "CAD estimates for ICI and multi-unit residential work, metric or imperial.", href: "/ca/", img: "/images/home-country-ca.jpg", alt: "Construction site in Canada with framing under way" },
  { code: "AU", name: "Australia", text: "AUD takeoff and BOQs to ASMM and ANZSMM for builders and contractors.", href: "/au/", img: "/images/home-country-au.jpg", alt: "House frame under construction in Australia" },
];

const trades = [
  {
    title: "Electrical Estimating",
    text: "Devices, fixtures, conduit runs, wire, panels and switchgear counted and measured from the electrical drawings, with clarifications listed where the documents leave gaps.",
    href: "/trades/electrical-estimating/",
    link: "Electrical takeoff",
    img: "/images/home-trades-electrical.jpg",
    alt: "Electrician working on wiring in a panel",
  },
  {
    title: "Drywall Estimating",
    text: "Board, studs, track, insulation and finishing measured by wall type and ceiling, with waste allowances shown separately instead of buried in the number.",
    href: "/trades/drywall-estimating/",
    link: "Drywall takeoff",
    img: "/images/home-trades-drywall.jpg",
    alt: "Drywall installer fitting plasterboard to stud framing",
  },
  {
    title: "Estimating for Subcontractors",
    text: "Overflow estimating support for subcontractors who need to bid more work without hiring another full-time estimator. Start with one package and judge the work.",
    href: "/for/subcontractors/",
    link: "How it helps subcontractors",
    img: "/images/home-about-working.jpg",
    alt: "Estimator working through drawings at dual monitors",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={orgJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={faqJsonLd(homeMeta)} />

      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-photo" src="/images/home-hero.jpg" alt="Estimating services team reviewing construction drawings together" width={1920} height={1080} fetchPriority="high" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="container">
          <div className="hero-inner">
            <p className="kicker">Construction estimating, done remotely</p>
            <h1>Estimating services that help you <em>bid more work</em>, with numbers you can check</h1>
            <p className="hero-sub">
              We are Linden Estimating, a remote estimating service for contractors,
              subcontractors and builders. Send us your drawings and we return a measured
              takeoff or a fully priced estimate, with marked plans and a fixed fee agreed
              before we start.
            </p>
            <div className="hero-ctas">
              <a href="#quote" className="btn btn-primary">Get a Fixed Quote</a>
              <Link href="/samples/" className="btn btn-outline">See Sample Formats</Link>
            </div>
          </div>
          <div className="hero-points">
            <div><strong>Fixed fee first</strong>Quoted on your actual drawings, confirmed in writing before work starts.</div>
            <div><strong>Marked plans included</strong>Every takeoff shows what was measured, sheet by sheet.</div>
            <div><strong>Five markets, local rules</strong>US, UK, Ireland, Canada and Australia, each in its own currency and standard.</div>
          </div>
        </div>
      </section>

      <div className="container quote-wrap" id="quote">
        <QuoteForm />
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head rule-head">
            <h2>Estimating services, from takeoff to tender</h2>
            <p>
              Order measured quantities on their own, or hand us the whole package and get
              back a priced estimate. Either way, you see exactly how every number was built.
            </p>
          </div>
          <div className="service-grid">
            {services.slice(0, 3).map((s) => (
              <article key={s.href} className={`service-card${s.feature ? " feature" : ""}`}>
                <div className="ph">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt={s.alt} width={1100} height={688} loading="lazy" />
                </div>
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Link href={s.href} className="text-link">Explore {s.title.toLowerCase()}</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="service-row">
            <article className="service-card">
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={services[3].img} alt={services[3].alt} width={800} height={700} loading="lazy" />
              </div>
              <div className="service-body">
                <h3>{services[3].title}</h3>
                <p>{services[3].text}</p>
                <Link href={services[3].href} className="text-link">Explore bill of quantities</Link>
              </div>
            </article>
            <article className="service-card">
              <div className="service-body" style={{ justifyContent: "center" }}>
                <h3>Not sure which one you need?</h3>
                <p>
                  A takeoff is measured quantities. An estimate adds prices. A BOQ is a
                  measured bill your team prices itself. Our guide walks through the
                  difference with examples, so you order the right thing first time.
                </p>
                <Link href="/guides/takeoff-vs-estimate-vs-boq/" className="text-link">Takeoff vs estimate vs BOQ</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section band-white">
        <div className="container split wide-img">
          <figure className="photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home-process.jpg" alt="Bid team reviewing drawings around a table" width={1200} height={900} loading="lazy" />
            <figcaption>Built around your bid date, not our diary. Tell us the deadline in the first message.</figcaption>
          </figure>
          <div>
            <h2>From drawings to bid in four steps</h2>
            <p className="lead">
              No retainer, no software to learn, no guessing what it will cost. Just a
              clear process that starts with your documents and ends with a number you
              can defend.
            </p>
            <div className="steps-list">
              {steps.map((s, i) => (
                <div key={s.title} className="step-row">
                  <span className="num">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2>An estimate you can actually check</h2>
            <p className="lead">
              A number on its own is not much use at bid time. We show our working, so
              your team can spot-check quantities, swap in your own rates and defend the
              bid internally before it goes out.
            </p>
            <ul className="check-list">
              <li><span className="tick">&#10003;</span><span><strong>Spreadsheet estimate</strong> organised by trade or division, with quantities, units and rates in separate columns.</span></li>
              <li><span className="tick">&#10003;</span><span><strong>Colour-marked plans</strong> showing what was measured on every sheet, so nothing is taken on trust.</span></li>
              <li><span className="tick">&#10003;</span><span><strong>Assumptions and exclusions list</strong> covering anything the drawings left unclear, flagged before you bid.</span></li>
              <li><span className="tick">&#10003;</span><span><strong>Your format, your currency</strong> - CSI divisions, NRM2, ARM or ASMM, in USD, GBP, EUR, CAD or AUD.</span></li>
            </ul>
            <Link href="/samples/" className="btn btn-outline-dark">See the Sample Formats</Link>
          </div>
          <div>
            <figure className="photo wide" style={{ marginBottom: 28 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/home-deliverables.jpg" alt="Marked-up architectural plans with measurement annotations" width={1100} height={688} loading="lazy" />
              <figcaption>Marked plans come with every takeoff, so your team can audit the measure.</figcaption>
            </figure>
            <div className="sample-panel" aria-label="Illustrative estimate format example">
              <div className="sample-head">
                <h3>Estimate summary</h3>
                <span className="sample-tag">Format example</span>
              </div>
              <p className="sample-note">
                Illustrative layout only. Your estimate carries your project, your trades
                and your rates.
              </p>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr><th>Trade / section</th><th>Qty</th><th>Unit</th><th>Rate</th><th>Amount</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Concrete footings</td><td>48.5</td><td>CY</td><td>-</td><td>-</td></tr>
                    <tr><td>Structural steel</td><td>12.4</td><td>ton</td><td>-</td><td>-</td></tr>
                    <tr><td>Drywall partitions</td><td>6,280</td><td>SF</td><td>-</td><td>-</td></tr>
                    <tr><td>Electrical devices</td><td>214</td><td>ea</td><td>-</td><td>-</td></tr>
                    <tr><td>Painting, walls</td><td>9,150</td><td>SF</td><td>-</td><td>-</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section band-white">
        <div className="container">
          <div className="section-head rule-head">
            <h2>One service, five markets, local standards</h2>
            <p>
              We are a remote team, and we say so plainly. What changes by country is the
              work itself: currency, units, measurement rules and tender language are set
              for your market on every job.
            </p>
          </div>
          <div className="country-grid">
            {countries.map((c) => (
              <article key={c.href} className="country-card">
                <div className="ph">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.alt} width={800} height={600} loading="lazy" />
                </div>
                <div className="country-body">
                  <span className="code">{c.code}</span>
                  <h3>{c.name}</h3>
                  <p>{c.text}</p>
                  <Link href={c.href} className="text-link">Estimating in the {c.name}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head rule-head">
            <h2>Single-trade takeoff for busy subcontractors</h2>
            <p>
              When three bids land in the same week, something has to give. We take the
              measuring off your plate so your estimators can focus on pricing strategy
              and winning the work.
            </p>
          </div>
          <div className="trade-rows">
            {trades.map((t) => (
              <article key={t.href} className="trade-row">
                <div className="ph">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.img} alt={t.alt} width={760} height={475} loading="lazy" />
                </div>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
                <Link href={t.href} className="text-link">{t.link}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-navy">
        <div className="container split wide-text">
          <div>
            <p className="kicker">Pricing, honestly</p>
            <h2 style={{ marginBottom: 16 }}>No price list games. One fixed quote, in writing.</h2>
            <p style={{ color: "#c9d6e2", fontSize: 17.5, marginBottom: 24 }}>
              Estimating fees depend on the drawing set in front of us, so a generic
              price table would mislead you. Send the drawings and we quote the actual
              job: one fixed fee, a delivery date, and exactly what is included.
            </p>
            <ul className="check-list">
              <li><span className="tick" style={{ color: "var(--copper-soft)" }}>&#10003;</span><span>Fee based on sheet count, trades and document quality, not a percentage of job value.</span></li>
              <li><span className="tick" style={{ color: "var(--copper-soft)" }}>&#10003;</span><span>Scope confirmed in writing, including what is excluded, before you commit.</span></li>
              <li><span className="tick" style={{ color: "var(--copper-soft)" }}>&#10003;</span><span>If the drawings are too incomplete to price fairly, we tell you before charging anything.</span></li>
            </ul>
            <Link href="/pricing/" className="btn btn-primary">How Our Pricing Works</Link>
          </div>
          <figure className="photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home-pricing.jpg" alt="Working through estimate costs with drawings and a calculator" width={1100} height={825} loading="lazy" />
            <figcaption>New to outsourcing estimating? Start with one trade and judge the work.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section band-white">
        <div className="container">
          <div className="section-head rule-head">
            <h2>Plan the job before you send drawings</h2>
            <p>Free tools and guides from the measuring desk - no sign-up.</p>
          </div>
          <div className="blog-grid">
            <article className="blog-card">
              <Link href="/tools/scope-planner/" className="blog-card-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/tool-planner.jpg" alt="Checklist clipboard beside construction plans" width={1100} height={688} loading="lazy" />
              </Link>
              <div className="blog-card-body">
                <p className="blog-meta">Free tool - 2 minutes</p>
                <h3><Link href="/tools/scope-planner/">Scope and Deliverables Planner</Link></h3>
                <p>Recommended deliverables, documents to send and a complexity band for your project, plus a ready-to-paste enquiry summary.</p>
                <Link href="/tools/scope-planner/" className="text-link">Open the planner</Link>
              </div>
            </article>
            {blogPosts.slice(0, 2).map((post) => (
              <article key={post.slug} className="blog-card">
                <Link href={post.slug} className="blog-card-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.image} alt={post.imageAlt} width={1100} height={688} loading="lazy" />
                </Link>
                <div className="blog-card-body">
                  <p className="blog-meta">{post.category} - {post.readingTime}</p>
                  <h3><Link href={post.slug}>{post.h1}</Link></h3>
                  <p>{post.description}</p>
                  <Link href={post.slug} className="text-link">Read the guide</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Faq faqs={homeFaqs} heading="Estimating services, answered" />

      <section className="cta-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="bg" src="/images/home-cta.jpg" alt="Contractor reviewing an estimate before a bid deadline" width={1920} height={900} loading="lazy" aria-hidden="true" />
        <div className="shade" aria-hidden="true" />
        <div className="container">
          <div className="cta-inner cta-left">
            <h2>Have a bid coming up?</h2>
            <p>
              Send the drawings today and we will come back with a fixed fee and a
              delivery date you can plan around. No obligation if the number does not
              work for you.
            </p>
            <div className="hero-ctas">
              <a href="#quote" className="btn btn-primary">Request a Fixed Quote</a>
              <Link href="/about/" className="btn btn-outline">Who We Are</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
