export type PageImages = {
  hero: string;
  heroAlt: string;
  content: { src: string; alt: string; caption: string }[];
};

const img = (name: string) => `/images/${name}`;

export const pageImages: Record<string, PageImages> = {
  "/services/construction-estimating/": {
    hero: img("svc-construction-hero.jpg"),
    heroAlt: "Tower cranes over a building frame on a large construction site",
    content: [
      { src: img("svc-construction-content.jpg"), alt: "Site engineer in a hard hat checking drawings against the structure", caption: "Estimates measured from the drawings, checked against how the job is actually built." },
    ],
  },
  "/services/quantity-takeoff/": {
    hero: img("svc-takeoff-hero.jpg"),
    heroAlt: "Construction drawings being measured during a quantity takeoff",
    content: [
      { src: img("svc-takeoff-content.jpg"), alt: "Hands marking up a floor plan during a takeoff", caption: "Every quantity traces back to a marked-up sheet you can audit." },
    ],
  },
  "/services/cost-estimating/": {
    hero: img("svc-cost-hero.jpg"),
    heroAlt: "Tape measure and pen on architectural floor plans",
    content: [
      { src: img("svc-cost-content.jpg"), alt: "Pointing at a floor plan on a laptop screen during an estimate review", caption: "Labour, material and plant build-ups you can adjust to your own rates." },
    ],
  },
  "/services/bill-of-quantities/": {
    hero: img("svc-boq-hero.jpg"),
    heroAlt: "Architectural sketches, blueprints and drawing tools on a desk",
    content: [
      { src: img("svc-boq-content.jpg"), alt: "Reviewing tender documents at a desk before submission", caption: "Measured to your standard, in a format your tender team can price directly." },
    ],
  },
  "/pricing/": {
    hero: img("pricing-hero.jpg"),
    heroAlt: "Pricing formula clipboard with a calculator app beside a laptop",
    content: [
      { src: img("pricing-content.jpg"), alt: "Discussing a quote over project documents at a desk", caption: "One fixed fee, confirmed in writing before any work starts." },
    ],
  },
  "/samples/": {
    hero: img("samples-hero.jpg"),
    heroAlt: "Colour-marked construction plans showing measured areas",
    content: [
      { src: img("samples-content.jpg"), alt: "Printed estimate spreadsheet next to marked plans", caption: "The spreadsheet and the marked plans always arrive together." },
    ],
  },
  "/get-a-quote/": {
    hero: img("quote-hero.jpg"),
    heroAlt: "Reviewing project drawings on a laptop ahead of a bid deadline",
    content: [
      { src: img("quote-content.jpg"), alt: "Engineer reviewing drawings while discussing a project", caption: "Send the drawing set and your bid date. We reply with a fixed fee." },
    ],
  },
  "/us/": {
    hero: img("country-us-hero.jpg"),
    heroAlt: "Steel frame commercial construction site in the United States",
    content: [
      { src: img("country-us-content.jpg"), alt: "Contractor reviewing plans on a US construction site", caption: "USD pricing, imperial units and CSI division format." },
    ],
  },
  "/uk/": {
    hero: img("country-uk-hero.jpg"),
    heroAlt: "Brick housing under construction on a UK building site",
    content: [
      { src: img("country-uk-content.jpg"), alt: "Two builders in hard hats checking notes on a construction site", caption: "GBP, metric measurement and NRM2 bills for tender teams." },
    ],
  },
  "/ie/": {
    hero: img("country-ie-hero.jpg"),
    heroAlt: "New housing development under construction in Ireland",
    content: [
      { src: img("country-ie-content.jpg"), alt: "Engineer reviewing tender drawings at a desk", caption: "EUR tender estimating measured to ARM, ready for eTenders." },
    ],
  },
  "/ca/": {
    hero: img("country-ca-hero.jpg"),
    heroAlt: "Wood frame construction on a Canadian building site",
    content: [
      { src: img("country-ca-content.jpg"), alt: "Contractor measuring framing lumber on site", caption: "CAD estimates for ICI and multi-unit residential work." },
    ],
  },
  "/au/": {
    hero: img("country-au-hero.jpg"),
    heroAlt: "Timber frame house under construction in Australia",
    content: [
      { src: img("country-au-content.jpg"), alt: "Timber house frame under construction", caption: "AUD takeoff and BOQs to ASMM and ANZSMM." },
    ],
  },
  "/trades/": {
    hero: img("trades-hub-hero.jpg"),
    heroAlt: "Several trades working together on a construction site",
    content: [
      { src: img("trades-hub-content.jpg"), alt: "Tradespeople working on building framing", caption: "Single-trade takeoff when bids stack up in the same week." },
    ],
  },
  "/trades/electrical-estimating/": {
    hero: img("trade-electrical-hero.jpg"),
    heroAlt: "Electrician installing wiring in an electrical panel",
    content: [
      { src: img("trade-electrical-content.jpg"), alt: "Electrical conduit and cable runs inside a building", caption: "Devices, conduit, wire and gear counted from the electrical drawings." },
    ],
  },
  "/trades/drywall-estimating/": {
    hero: img("trade-drywall-hero.jpg"),
    heroAlt: "Worker in protective gear finishing a drywall surface",
    content: [
      { src: img("trade-drywall-content.jpg"), alt: "Finishing drywall joints on a construction site", caption: "Board, studs and finishing measured by wall type and ceiling." },
    ],
  },
  "/for/subcontractors/": {
    hero: img("subcontractors-hero.jpg"),
    heroAlt: "Subcontractor team reviewing drawings together on site",
    content: [
      { src: img("subcontractors-content.jpg"), alt: "Hands drawing up plans with a ruler at a desk", caption: "Overflow estimating support without another full-time hire." },
    ],
  },
  "/guides/takeoff-vs-estimate-vs-boq/": {
    hero: img("guide-hero.jpg"),
    heroAlt: "Architectural plans and documents compared side by side on a table",
    content: [
      { src: img("guide-content.jpg"), alt: "Pencil and pen resting on a detailed construction blueprint", caption: "Takeoff, estimate and BOQ are three different deliverables." },
    ],
  },
  "/about/": {
    hero: img("about-hero.jpg"),
    heroAlt: "Estimators working with plans in an office",
    content: [
      { src: img("about-content.jpg"), alt: "Hands working over drawings next to a laptop", caption: "A remote estimating desk, and we say so plainly." },
    ],
  },
  "/contact/": {
    hero: img("contact-hero.jpg"),
    heroAlt: "Office desk with a phone, laptop and construction drawings",
    content: [
      { src: img("contact-content.jpg"), alt: "Writing project notes beside a set of plans", caption: "Drawings in by email or link, estimate back by email." },
    ],
  },
  "/privacy-policy/": {
    hero: img("privacy-hero.jpg"),
    heroAlt: "Project documents kept securely on a desk",
    content: [
      { src: img("privacy-content.jpg"), alt: "Reviewing documents carefully before sharing", caption: "Your drawings stay your drawings." },
    ],
  },
  "/terms/": {
    hero: img("terms-hero.jpg"),
    heroAlt: "Signing an agreement over project documents",
    content: [
      { src: img("terms-content.jpg"), alt: "Reading through contract terms with drawings nearby", caption: "Scope, fee and delivery date agreed in writing first." },
    ],
  },
};
