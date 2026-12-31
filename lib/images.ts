export type PageImages = {
  hero: string;
  heroAlt: string;
  content: { src: string; alt: string; caption: string }[];
};

const img = (name: string) => `/images/${name}`;

export const pageImages: Record<string, PageImages> = {
  "/services/construction-estimating/": {
    hero: img("svc-construction-hero.jpg"),
    heroAlt: "Construction estimating services - tower cranes over a building frame",
    content: [
      { src: img("svc-construction-content.jpg"), alt: "Site engineer in a hard hat checking drawings against the structure", caption: "Estimates measured from the drawings, checked against how the job is actually built." },
    ],
  },
  "/services/quantity-takeoff/": {
    hero: img("svc-takeoff-hero.jpg"),
    heroAlt: "Quantity takeoff services - drawings being measured on site",
    content: [
      { src: img("svc-takeoff-content.jpg"), alt: "Hands marking up a floor plan during a takeoff", caption: "Every quantity traces back to a marked-up sheet you can audit." },
    ],
  },
  "/services/cost-estimating/": {
    hero: img("svc-cost-hero.jpg"),
    heroAlt: "Construction cost estimating services - tape measure on floor plans",
    content: [
      { src: img("svc-cost-content.jpg"), alt: "Pointing at a floor plan on a laptop screen during an estimate review", caption: "Labour, material and plant build-ups you can adjust to your own rates." },
    ],
  },
  "/services/bill-of-quantities/": {
    hero: img("svc-boq-hero.jpg"),
    heroAlt: "Bill of quantities services - blueprints and drawing tools on a desk",
    content: [
      { src: img("svc-boq-content.jpg"), alt: "Reviewing tender documents at a desk before submission", caption: "Measured to your standard, in a format your tender team can price directly." },
    ],
  },
  "/pricing/": {
    hero: img("pricing-hero.jpg"),
    heroAlt: "How much does construction estimating cost - pricing clipboard and calculator",
    content: [
      { src: img("pricing-content.jpg"), alt: "Discussing a quote over project documents at a desk", caption: "One fixed fee, confirmed in writing before any work starts." },
    ],
  },
  "/samples/": {
    hero: img("samples-hero.jpg"),
    heroAlt: "Sample takeoff - colour-marked construction plans showing measured areas",
    content: [
      { src: img("samples-content.jpg"), alt: "Printed estimate spreadsheet next to marked plans", caption: "The spreadsheet and the marked plans always arrive together." },
    ],
  },
  "/get-a-quote/": {
    hero: img("quote-hero.jpg"),
    heroAlt: "Fixed price estimating quote - reviewing drawings before a bid deadline",
    content: [
      { src: img("quote-content.jpg"), alt: "Engineer reviewing drawings while discussing a project", caption: "Send the drawing set and your bid date. We reply with a fixed fee." },
    ],
  },
  "/us/": {
    hero: img("country-us-hero.jpg"),
    heroAlt: "Construction estimating services USA - steel frame site in the United States",
    content: [
      { src: img("country-us-content.jpg"), alt: "Contractor reviewing plans on a US construction site", caption: "USD pricing, imperial units and CSI division format." },
    ],
  },
  "/uk/": {
    hero: img("country-uk-hero.jpg"),
    heroAlt: "Estimating services UK - brick housing under construction",
    content: [
      { src: img("country-uk-content.jpg"), alt: "Two builders in hard hats checking notes on a construction site", caption: "GBP, metric measurement and NRM2 bills for tender teams." },
    ],
  },
  "/ie/": {
    hero: img("country-ie-hero.jpg"),
    heroAlt: "Estimating services Ireland - new housing under construction",
    content: [
      { src: img("country-ie-content.jpg"), alt: "Engineer reviewing tender drawings at a desk", caption: "EUR tender estimating measured to ARM, ready for eTenders." },
    ],
  },
  "/ca/": {
    hero: img("country-ca-hero.jpg"),
    heroAlt: "Estimating service Canada - wood frame construction on site",
    content: [
      { src: img("country-ca-content.jpg"), alt: "Contractor measuring framing lumber on site", caption: "CAD estimates for ICI and multi-unit residential work." },
    ],
  },
  "/au/": {
    hero: img("country-au-hero.jpg"),
    heroAlt: "Estimating Australia - timber frame house under construction",
    content: [
      { src: img("country-au-content.jpg"), alt: "Timber house frame under construction", caption: "AUD takeoff and BOQs to ASMM and ANZSMM." },
    ],
  },
  "/trades/": {
    hero: img("trades-hub-hero.jpg"),
    heroAlt: "Trade estimating services - several trades working on site",
    content: [
      { src: img("trades-hub-content.jpg"), alt: "Tradespeople working on building framing", caption: "Single-trade takeoff when bids stack up in the same week." },
    ],
  },
  "/trades/electrical-estimating/": {
    hero: img("trade-electrical-hero.jpg"),
    heroAlt: "Electrical estimating services - electrician wiring a panel",
    content: [
      { src: img("trade-electrical-content.jpg"), alt: "Electrical conduit and cable runs inside a building", caption: "Devices, conduit, wire and gear counted from the electrical drawings." },
    ],
  },
  "/trades/drywall-estimating/": {
    hero: img("trade-drywall-hero.jpg"),
    heroAlt: "Drywall estimating - worker finishing a drywall surface",
    content: [
      { src: img("trade-drywall-content.jpg"), alt: "Finishing drywall joints on a construction site", caption: "Board, studs and finishing measured by wall type and ceiling." },
    ],
  },
  "/for/subcontractors/": {
    hero: img("subcontractors-hero.jpg"),
    heroAlt: "Estimating services for subcontractors - team reviewing drawings",
    content: [
      { src: img("subcontractors-content.jpg"), alt: "Hands drawing up plans with a ruler at a desk", caption: "Overflow estimating support without another full-time hire." },
    ],
  },
  "/guides/takeoff-vs-estimate-vs-boq/": {
    hero: img("guide-hero.jpg"),
    heroAlt: "Quantity takeoff vs estimate vs BOQ - plans compared side by side",
    content: [
      { src: img("guide-content.jpg"), alt: "Pencil and pen resting on a detailed construction blueprint", caption: "Takeoff, estimate and BOQ are three different deliverables." },
    ],
  },
  "/about/": {
    hero: img("about-hero.jpg"),
    heroAlt: "About Linden Estimating - estimators working with plans",
    content: [
      { src: img("about-content.jpg"), alt: "Hands working over drawings next to a laptop", caption: "A remote estimating desk, and we say so plainly." },
    ],
  },
  "/contact/": {
    hero: img("contact-hero.jpg"),
    heroAlt: "Contact Linden Estimating - desk with phone, laptop and drawings",
    content: [
      { src: img("contact-content.jpg"), alt: "Writing project notes beside a set of plans", caption: "Drawings in by email or link, estimate back by email." },
    ],
  },
  "/privacy-policy/": {
    hero: img("privacy-hero.jpg"),
    heroAlt: "Privacy policy - project documents kept securely on a desk",
    content: [
      { src: img("privacy-content.jpg"), alt: "Reviewing documents carefully before sharing", caption: "Your drawings stay your drawings." },
    ],
  },
  "/terms/": {
    hero: img("terms-hero.jpg"),
    heroAlt: "Terms of service - signing an agreement over project documents",
    content: [
      { src: img("terms-content.jpg"), alt: "Reading through contract terms with drawings nearby", caption: "Scope, fee and delivery date agreed in writing first." },
    ],
  },
};

/** Extra in-content images for bulky landing pages (v4). Topic-matched, unique per page. */
export const extraImages: Record<string, { src: string; alt: string; caption: string }[]> = {
  "/services/construction-estimating/": [
    { src: img("svc-construction-extra1.jpg"), alt: "Construction estimating services - commercial frame rising on site", caption: "Whole-job and package estimates measured trade by trade." },
    { src: img("svc-construction-extra2.jpg"), alt: "Construction estimating services - estimator reviewing drawings in the office", caption: "Drawings checked against scope before numbers are built." },
  ],
  "/services/quantity-takeoff/": [
    { src: img("svc-takeoff-extra1.jpg"), alt: "Quantity takeoff services - measuring a plan with a scale ruler", caption: "Measured quantities, not allowances dressed up as counts." },
    { src: img("svc-takeoff-extra2.jpg"), alt: "Quantity takeoff services - marked floor plan close up", caption: "Colour-marked sheets show exactly what was counted." },
  ],
  "/services/cost-estimating/": [
    { src: img("svc-cost-extra1.jpg"), alt: "Construction cost estimating services - calculator over cost documents", caption: "Labour, material and plant separated so rates can move." },
    { src: img("svc-cost-extra2.jpg"), alt: "Construction cost estimating services - budget review meeting", caption: "Build-ups your team can adjust before the bid goes in." },
  ],
  "/services/bill-of-quantities/": [
    { src: img("svc-boq-extra1.jpg"), alt: "Bill of quantities services - tender documents on a desk", caption: "Bills structured for direct tender pricing." },
    { src: img("svc-boq-extra2.jpg"), alt: "Bill of quantities services - quantity surveyor checking plans", caption: "Descriptions written to prevent pricing disputes." },
  ],
  "/pricing/": [
    { src: img("pricing-extra1.jpg"), alt: "Construction estimating cost - calculator beside drawings", caption: "Fee drivers are scope, sheets, trades and deadline." },
    { src: img("pricing-extra2.jpg"), alt: "Construction estimating cost - discussing a fixed quote", caption: "One fixed fee, confirmed after we see the drawings." },
  ],
  "/samples/": [
    { src: img("samples-extra1.jpg"), alt: "Sample takeoff - marked plans beside the quantity sheet", caption: "Sheet and marked plans always arrive together." },
    { src: img("samples-extra2.jpg"), alt: "Sample takeoff - printed estimate over drawings", caption: "Assumptions and exclusions printed, not buried." },
  ],
  "/us/": [
    { src: img("country-us-extra1.jpg"), alt: "Construction estimating services USA - commercial site work", caption: "CSI format, imperial units, USD pricing basis." },
    { src: img("country-us-extra2.jpg"), alt: "Construction estimating services USA - steel crew at work", caption: "Trade packages measured for US bid forms." },
  ],
  "/uk/": [
    { src: img("country-uk-extra1.jpg"), alt: "Estimating services UK - brickwork under construction", caption: "Metric measurement and NRM2 structure." },
    { src: img("country-uk-extra2.jpg"), alt: "Estimating services UK - housing site team reviewing work", caption: "GBP tender support for builders and QS teams." },
  ],
  "/ie/": [
    { src: img("country-ie-extra1.jpg"), alt: "Estimating services Ireland - new homes under construction", caption: "EUR estimates measured under ARM rules." },
    { src: img("country-ie-extra2.jpg"), alt: "Estimating services Ireland - tender drawings review", caption: "Ready for eTenders and public work formats." },
  ],
  "/ca/": [
    { src: img("country-ca-extra1.jpg"), alt: "Estimating service Canada - wood framing on site", caption: "ICI and multi-unit work in CAD." },
    { src: img("country-ca-extra2.jpg"), alt: "Estimating service Canada - winter construction conditions", caption: "Metric or imperial, matched to your drawings." },
  ],
  "/au/": [
    { src: img("country-au-extra1.jpg"), alt: "Estimating Australia - timber frame taking shape", caption: "ASMM and ANZSMM measurement, AUD basis." },
    { src: img("country-au-extra2.jpg"), alt: "Estimating Australia - residential build in progress", caption: "Builder and subcontractor packages across Australia." },
  ],
  "/trades/": [
    { src: img("trades-hub-extra1.jpg"), alt: "Trade estimating services - several trades on one site", caption: "Single-trade depth when deadlines stack up." },
    { src: img("trades-hub-extra2.jpg"), alt: "Trade estimating services - framing crew at work", caption: "Overflow takeoff support, trade by trade." },
  ],
  "/trades/electrical-estimating/": [
    { src: img("trade-electrical-extra1.jpg"), alt: "Electrical estimating services - wiring a distribution panel", caption: "Panels, switchgear and distribution counted." },
    { src: img("trade-electrical-extra2.jpg"), alt: "Electrical estimating services - conduit runs being installed", caption: "Conduit, wire and devices from the drawings." },
  ],
  "/trades/drywall-estimating/": [
    { src: img("trade-drywall-extra1.jpg"), alt: "Drywall estimating - board being installed on studs", caption: "Board measured by wall type and ceiling." },
    { src: img("trade-drywall-extra2.jpg"), alt: "Drywall estimating - metal stud framing in progress", caption: "Studs, track and finishing levels separated." },
  ],
  "/for/subcontractors/": [
    { src: img("subcontractors-extra1.jpg"), alt: "Estimating services for subcontractors - site team planning", caption: "Bid more work without another full-time hire." },
    { src: img("subcontractors-extra2.jpg"), alt: "Estimating services for subcontractors - bid documents on a laptop", caption: "Exclusions listed so your bid stays protected." },
  ],
};
