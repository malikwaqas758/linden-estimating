import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="logo" aria-label="Linden Estimating home">
              <span className="logo-mark" aria-hidden="true">L</span>
              <span className="logo-text">
                <span className="logo-name">Linden <span>Estimating</span></span>
                <span className="logo-tag" style={{ display: "block" }}>Takeoff - Estimating - BOQ</span>
              </span>
            </Link>
            <p>
              A remote estimating service for contractors, subcontractors and builders.
              Send your drawings, get a fixed quote first, then a measured takeoff or
              priced estimate you can check line by line.
            </p>
            <Link href="/get-a-quote/" className="btn btn-primary">Get a Quote</Link>
          </div>
          <div className="footer-col">
            <h2>Categories - Services</h2>
            <ul>
              <li><Link href="/services/construction-estimating/">Construction Estimating</Link></li>
              <li><Link href="/services/quantity-takeoff/">Quantity Takeoff</Link></li>
              <li><Link href="/services/cost-estimating/">Cost Estimating</Link></li>
              <li><Link href="/services/bill-of-quantities/">Bill of Quantities</Link></li>
              <li><Link href="/services/bid-estimating-support/">Bid Estimating Support</Link></li>
              <li><Link href="/services/outsourced-estimating/">Outsourced Estimating</Link></li>
              <li><Link href="/services/tender-pricing/">Tender Pricing</Link></li>
              <li><Link href="/services/consultant-company/">Estimating Consultants</Link></li>
              <li><Link href="/pricing/">Pricing</Link></li>
              <li><Link href="/samples/">Samples</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2>Categories - Trades</h2>
            <ul>
              <li><Link href="/trades/">All Trade Estimating</Link></li>
              <li><Link href="/trades/electrical-estimating/">Electrical Estimating</Link></li>
              <li><Link href="/trades/drywall-estimating/">Drywall Estimating</Link></li>
              <li><Link href="/trades/hvac-estimating/">HVAC Estimating</Link></li>
              <li><Link href="/trades/plumbing-estimating/">Plumbing Estimating</Link></li>
              <li><Link href="/trades/concrete-estimating/">Concrete Estimating</Link></li>
              <li><Link href="/trades/mep-estimating/">MEP Estimating</Link></li>
              <li><Link href="/for/subcontractors/">For Subcontractors</Link></li>
              <li><Link href="/for/builders/">For Builders</Link></li>
              <li><Link href="/for/general-contractors/">For General Contractors</Link></li>
              <li><Link href="/guides/takeoff-vs-estimate-vs-boq/">Takeoff vs Estimate vs BOQ</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2>Categories - Countries</h2>
            <ul>
              <li><Link href="/us/">United States</Link></li>
              <li><Link href="/uk/">United Kingdom</Link></li>
              <li><Link href="/ie/">Ireland</Link></li>
              <li><Link href="/ca/">Canada</Link></li>
              <li><Link href="/au/">Australia</Link></li>
              <li><Link href="/ae/">UAE</Link></li>
              <li><Link href="/sa/">Saudi Arabia</Link></li>
              <li><Link href="/qa/">Qatar</Link></li>
              <li><Link href="/nz/">New Zealand</Link></li>
              <li><Link href="/kw/">Kuwait</Link></li>
              <li><Link href="/om/">Oman</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2>Quick Links</h2>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog/">Blog and Guides</Link></li>
              <li><Link href="/tools/">Tools</Link></li>
              <li><Link href="/tools/scope-planner/">Scope Planner</Link></li>
              <li><Link href="/tools/estimating-fee-calculator/">Fee Calculator</Link></li>
              <li><Link href="/tools/bid-deadline-planner/">Bid Deadline Planner</Link></li>
              <li><Link href="/trust/confidentiality-nda/">Confidentiality and NDA</Link></li>
              <li><Link href="/search/">Search</Link></li>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
              <li><Link href="/get-a-quote/">Get a Quote</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h2>Contact</h2>
            <ul className="footer-contact">
              <li>
                <span className="fc-label">Email</span>
                <a href="mailto:info@lindenestimating.com">info@lindenestimating.com</a>
              </li>
              <li>
                <span className="fc-label">How we work</span>
                <span>Remote service. Drawings in by email or link, estimate back by email.</span>
              </li>
              <li>
                <span className="fc-label">Quotes</span>
                <span>Fixed fee confirmed in writing before any work starts.</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container" style={{ width: "100%" }}>
            <span>&copy; {new Date().getFullYear()} Linden Estimating. Remote estimating service.</span>
            <span>
              <Link href="/about/">About</Link>
              <Link href="/contact/">Contact</Link>
              <Link href="/privacy-policy/">Privacy Policy</Link>
              <Link href="/cookie-policy/">Cookie Policy</Link>
              <Link href="/disclaimer/">Disclaimer</Link>
              <Link href="/terms/">Terms</Link>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
