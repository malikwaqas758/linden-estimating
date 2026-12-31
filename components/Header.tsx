"use client";

import { useState } from "react";
import Link from "next/link";

const services = [
  { label: "Construction Estimating", href: "/services/construction-estimating/", note: "Full estimates priced from your drawings" },
  { label: "Quantity Takeoff", href: "/services/quantity-takeoff/", note: "Measured quantities with marked plans" },
  { label: "Cost Estimating", href: "/services/cost-estimating/", note: "Priced estimates built trade by trade" },
  { label: "Bill of Quantities", href: "/services/bill-of-quantities/", note: "BOQ preparation to your standard" },
  { label: "Bid Estimating Support", href: "/services/bid-estimating-support/", note: "Help through the bid deadline" },
  { label: "Material Takeoff", href: "/services/material-takeoff/", note: "Order-ready material lists" },
  { label: "Preliminary Budget Estimates", href: "/services/preliminary-budget-estimates/", note: "Early-stage cost checks" },
  { label: "Outsourced Estimating", href: "/services/outsourced-estimating/", note: "Overflow estimating capacity" },
  { label: "Estimating Consultants", href: "/services/consultant-company/", note: "Production, review and advisory support" },
  { label: "Quantity Surveying Support", href: "/services/quantity-surveying-support/", note: "Remote QS support under your direction" },
  { label: "BIM Quantity Takeoff", href: "/services/bim-quantity-takeoff/", note: "Model-based quantities, checked" },
];
const trades = [
  { label: "All Trade Estimating", href: "/trades/", note: "Single-trade takeoff and estimating" },
  { label: "Electrical Estimating", href: "/trades/electrical-estimating/", note: "Devices, conduit, wire and gear" },
  { label: "Drywall Estimating", href: "/trades/drywall-estimating/", note: "Board, framing and finishing" },
  { label: "HVAC Estimating", href: "/trades/hvac-estimating/", note: "Duct, equipment and piping" },
  { label: "Plumbing Estimating", href: "/trades/plumbing-estimating/", note: "Pipe, fittings and fixtures" },
  { label: "Concrete Estimating", href: "/trades/concrete-estimating/", note: "Yards, rebar and formwork" },
  { label: "MEP Estimating", href: "/trades/mep-estimating/", note: "Mechanical, electrical, plumbing" },
  { label: "For Subcontractors", href: "/for/subcontractors/", note: "Overflow help when bids stack up" },
];
const tools = [
  { label: "All Tools", href: "/tools/", note: "Free planning tools, no sign-up" },
  { label: "Scope and Deliverables Planner", href: "/tools/scope-planner/", note: "Plan deliverables before you send drawings" },
  { label: "Estimating Fee Calculator", href: "/tools/estimating-fee-calculator/", note: "Scope band before you request a quote" },
  { label: "Bid Deadline Planner", href: "/tools/bid-deadline-planner/", note: "Work backwards from your bid date" },
  { label: "Blog and Guides", href: "/blog/", note: "Estimating guides from the measuring desk" },
  { label: "Search", href: "/search/", note: "Find a service, trade or country page" },
];
const countries = [
  { label: "United States", href: "/us/", note: "USD, imperial units, CSI format" },
  { label: "United Kingdom", href: "/uk/", note: "GBP, metric, NRM2 measurement" },
  { label: "Ireland", href: "/ie/", note: "EUR, ARM measurement, tender work" },
  { label: "Canada", href: "/ca/", note: "CAD, ICI and multi-unit work" },
  { label: "Australia", href: "/au/", note: "AUD, metric, ASMM and ANZSMM" },
  { label: "UAE", href: "/ae/", note: "AED, POMI and CESMM BOQ" },
  { label: "Saudi Arabia", href: "/sa/", note: "SAR, POMI BOQ and tender support" },
  { label: "Qatar", href: "/qa/", note: "QAR, QCS and CESMM BOQ" },
  { label: "New Zealand", href: "/nz/", note: "NZD, ANZSMM measurement" },
  { label: "Kuwait", href: "/kw/", note: "KWD, POMI quantity surveying support" },
  { label: "Oman", href: "/om/", note: "OMR, POMI quantity surveying support" },
];

function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Linden Estimating home">
      <span className="logo-mark" aria-hidden="true">L</span>
      <span className="logo-text">
        <span className="logo-name">Linden <span>Estimating</span></span>
        <span className="logo-tag" style={{ display: "block" }}>Takeoff - Estimating - BOQ</span>
      </span>
    </Link>
  );
}

function Dropdown({ label, items }: { label: string; items: typeof services }) {
  return (
    <div className="nav-item">
      <button className="nav-link" type="button" aria-haspopup="true">
        {label} <span className="chev" aria-hidden="true">&#9662;</span>
      </button>
      <div className="dropdown">
        {items.map((i) => (
          <Link key={i.href} href={i.href}>
            <span className="dd-title">{i.label}</span>
            <span className="dd-note">{i.note}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>Remote estimating for the US, UK, Ireland, Canada and Australia</span>
          <span className="tb-right">
            Send drawings for a fixed quote: <a href="mailto:info@lindenestimating.com">info@lindenestimating.com</a>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Logo />
          <nav className="main-nav" aria-label="Main navigation">
            <Dropdown label="Services" items={services} />
            <Dropdown label="Trades" items={trades} />
            <Dropdown label="Countries" items={countries} />
            <div className="nav-item"><Link className="nav-link" href="/pricing/">Pricing</Link></div>
            <div className="nav-item"><Link className="nav-link" href="/samples/">Samples</Link></div>
            <Dropdown label="Tools" items={tools} />
            <div className="nav-item"><Link className="nav-link" href="/blog/">Blog</Link></div>
            <div className="nav-item"><Link className="nav-link" href="/about/">About</Link></div>
          </nav>
          <div className="header-cta">
            <Link href="/get-a-quote/" className="btn btn-primary">Get a Quote</Link>
          </div>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "\u2715" : "\u2630"}
          </button>
        </div>
        <div className={`mobile-nav${open ? " open" : ""}`}>
          <div className="container">
            <p className="m-group">Services</p>
            {services.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</Link>)}
            <p className="m-group">Trades</p>
            {trades.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</Link>)}
            <p className="m-group">Countries</p>
            {countries.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</Link>)}
            <p className="m-group">Tools</p>
            {tools.map((i) => <Link key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</Link>)}
            <p className="m-group">Company</p>
            <Link href="/blog/" onClick={() => setOpen(false)}>Blog</Link>
            <Link href="/pricing/" onClick={() => setOpen(false)}>Pricing</Link>
            <Link href="/samples/" onClick={() => setOpen(false)}>Samples</Link>
            <Link href="/about/" onClick={() => setOpen(false)}>About</Link>
            <Link href="/contact/" onClick={() => setOpen(false)}>Contact</Link>
            <Link href="/get-a-quote/" className="btn btn-primary" onClick={() => setOpen(false)}>Get a Quote</Link>
          </div>
        </div>
      </header>
    </>
  );
}
