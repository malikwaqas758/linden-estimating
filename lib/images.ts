import { p4aImages } from "./images-p4-a";
import { p4bImages } from "./images-p4-b";
import { p4cImages } from "./images-p4-c";
import { p4dImages } from "./images-p4-d";
import { p4eImages } from "./images-p4-e";
export type PageImages = {
  hero: string;
  heroAlt: string;
  content: { src: string; alt: string; caption: string }[];
};

const img = (name: string) => `/images/${name}`;

const basePageImages: Record<string, PageImages> = {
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
  "/services/bid-estimating-support/": {
    hero: img("p23-bid-support-hero.jpg"),
    heroAlt: "Bid estimating services support reviewing drawings against a bid deadline",
    content: [
      { src: img("p23-bid-support-1.jpg"), alt: "Bid estimating services markup showing scope checked on the drawings", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-bid-support-2.jpg"), alt: "Bid estimating services team discussion over tender documents", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/services/public-bid-estimating/": {
    hero: img("p23-public-bid-hero.jpg"),
    heroAlt: "Public bid estimating services for a civic building under construction",
    content: [
      { src: img("p23-public-bid-1.jpg"), alt: "Public bid estimating services review of formal tender documents", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-public-bid-2.jpg"), alt: "Public bid estimating services for infrastructure and public works", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/services/bid-leveling-scope-gap/": {
    hero: img("p23-bid-leveling-hero.jpg"),
    heroAlt: "Bid leveling services comparing subcontractor quotes side by side",
    content: [
      { src: img("p23-bid-leveling-1.jpg"), alt: "Bid leveling services spreadsheet normalising quote figures", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-bid-leveling-2.jpg"), alt: "Bid leveling services discussion of scope gaps with bidders", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/services/material-takeoff/": {
    hero: img("p23-material-takeoff-hero.jpg"),
    heroAlt: "Material takeoff services quantities for lumber and building materials",
    content: [
      { src: img("p23-material-takeoff-1.jpg"), alt: "Material takeoff services measuring materials on site", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-material-takeoff-2.jpg"), alt: "Material takeoff services counts for steel, block and pipe materials", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/services/preliminary-budget-estimates/": {
    hero: img("p23-prelim-budget-hero.jpg"),
    heroAlt: "Preliminary estimating services budget based on an early design model",
    content: [
      { src: img("p23-prelim-budget-1.jpg"), alt: "Preliminary estimating services from concept sketches and early plans", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-prelim-budget-2.jpg"), alt: "Preliminary estimating services feasibility discussion with a developer", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/services/tender-pricing/": {
    hero: img("p23-tender-pricing-hero.jpg"),
    heroAlt: "Tender pricing services pricing measured items against the drawings",
    content: [
      { src: img("p23-tender-pricing-1.jpg"), alt: "Tender pricing services checking supplier prices before submission", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-tender-pricing-2.jpg"), alt: "Tender pricing services final tender submission documents ready to send", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/services/outsourced-estimating/": {
    hero: img("p23-outsourced-hero.jpg"),
    heroAlt: "Outsource estimating services remote estimator working on your drawings",
    content: [
      { src: img("p23-outsourced-1.jpg"), alt: "Outsource estimating services video call to agree scope and deadline", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-outsourced-2.jpg"), alt: "Outsource estimating services drawings shared digitally for pricing", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/services/dedicated-estimator/": {
    hero: img("p23-dedicated-hero.jpg"),
    heroAlt: "Dedicated estimator services workstation with drawings on screen",
    content: [
      { src: img("p23-dedicated-1.jpg"), alt: "Dedicated estimator services focused estimating work in progress", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-dedicated-2.jpg"), alt: "Dedicated estimator services planned weekly estimating workload", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/services/monthly-estimating-plan/": {
    hero: img("p23-monthly-plan-hero.jpg"),
    heroAlt: "Monthly estimating package planning the month of bid deadlines",
    content: [
      { src: img("p23-monthly-plan-1.jpg"), alt: "Monthly estimating package steady flow of project drawing sets", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-monthly-plan-2.jpg"), alt: "Monthly estimating package support for a busy contractor office", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/guides/how-to-choose-estimating-service/": {
    hero: img("p23-choose-guide-hero.jpg"),
    heroAlt: "How to choose a construction estimating service comparing your options",
    content: [
      { src: img("p23-choose-guide-1.jpg"), alt: "How to choose a construction estimating service reviewing a sample estimate", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-choose-guide-2.jpg"), alt: "How to choose a construction estimating service agreeing terms with confidence", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/hvac-estimating/": {
    hero: img("p23-hvac-hero.jpg"),
    heroAlt: "HVAC estimating services for ductwork installed above a ceiling",
    content: [
      { src: img("p23-hvac-1.jpg"), alt: "HVAC estimating services covering sheet metal duct runs and fittings", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-hvac-2.jpg"), alt: "HVAC estimating services for rooftop plant and equipment schedules", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/plumbing-estimating/": {
    hero: img("p23-plumbing-hero.jpg"),
    heroAlt: "Plumbing estimating services for pipework installed by a plumber",
    content: [
      { src: img("p23-plumbing-1.jpg"), alt: "Plumbing estimating services covering copper pipe runs and valves", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-plumbing-2.jpg"), alt: "Plumbing estimating services for sanitary fixtures and fittings", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/concrete-estimating/": {
    hero: img("p23-concrete-hero.jpg"),
    heroAlt: "Concrete estimating services for a foundation pour on site",
    content: [
      { src: img("p23-concrete-1.jpg"), alt: "Concrete estimating services covering rebar reinforcement before a pour", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-concrete-2.jpg"), alt: "Concrete estimating services for slab finishing and curing areas", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/flooring-estimating/": {
    hero: img("p23-flooring-hero.jpg"),
    heroAlt: "Flooring estimating services for hardwood floor installation",
    content: [
      { src: img("p23-flooring-1.jpg"), alt: "Flooring estimating services covering tile layouts and setting materials", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-flooring-2.jpg"), alt: "Flooring estimating services for plank flooring measured room by room", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/roofing-estimating/": {
    hero: img("p23-roofing-hero.jpg"),
    heroAlt: "Roofing estimating services for shingle roof installation",
    content: [
      { src: img("p23-roofing-1.jpg"), alt: "Roofing estimating services covering metal roof panels and trims", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-roofing-2.jpg"), alt: "Roofing estimating services for underlayment battens and roof build-up", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/framing-lumber-estimating/": {
    hero: img("p23-framing-hero.jpg"),
    heroAlt: "Framing estimating services for a timber framed house under construction",
    content: [
      { src: img("p23-framing-1.jpg"), alt: "Framing estimating services covering lumber quantities by size and length", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-framing-2.jpg"), alt: "Framing estimating services for stud walls plates and blocking", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/mep-estimating/": {
    hero: img("p23-mep-hero.jpg"),
    heroAlt: "MEP estimating for pipes and ducts coordinated above a ceiling",
    content: [
      { src: img("p23-mep-1.jpg"), alt: "MEP estimating covering plant room equipment pipes and valves", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-mep-2.jpg"), alt: "MEP estimating for cable containment and electrical distribution runs", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/earthwork-sitework-estimating/": {
    hero: img("p23-earthwork-hero.jpg"),
    heroAlt: "Sitework estimating services for excavation with a tracked excavator",
    content: [
      { src: img("p23-earthwork-1.jpg"), alt: "Sitework estimating services covering grading and bulk earthworks plant", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-earthwork-2.jpg"), alt: "Sitework estimating services for trench excavation and backfill", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/masonry-estimating/": {
    hero: img("p23-masonry-hero.jpg"),
    heroAlt: "Masonry estimating services for brickwork laid course by course",
    content: [
      { src: img("p23-masonry-1.jpg"), alt: "Masonry estimating services covering concrete block walls and mortar", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-masonry-2.jpg"), alt: "Masonry estimating services for stone walling measured by area and volume", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/steel-metals-estimating/": {
    hero: img("p23-steel-hero.jpg"),
    heroAlt: "Steel estimating for a structural steel frame under erection",
    content: [
      { src: img("p23-steel-1.jpg"), alt: "Steel estimating covering fabricated sections and welded connections", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-steel-2.jpg"), alt: "Steel estimating for columns beams and bolted connections on site", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/painting-estimating/": {
    hero: img("p23-painting-hero.jpg"),
    heroAlt: "painting estimating services - painter rolling paint onto an interior wall",
    content: [
      { src: img("p23-painting-1.jpg"), alt: "painting estimating services - brush work on trim and edges measured by linear length", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-painting-2.jpg"), alt: "painting estimating services - paint, primer and rollers allowed for by coated area", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/insulation-envelope-estimating/": {
    hero: img("p23-insulation-hero.jpg"),
    heroAlt: "insulation estimating services - insulation batts fitted between wall studs",
    content: [
      { src: img("p23-insulation-1.jpg"), alt: "insulation estimating services - worker installing insulation by area and thickness", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-insulation-2.jpg"), alt: "insulation estimating services - roof insulation layers measured by area and thickness", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/waterproofing-estimating/": {
    hero: img("p23-waterproofing-hero.jpg"),
    heroAlt: "waterproofing estimating services - membrane being applied to a flat roof",
    content: [
      { src: img("p23-waterproofing-1.jpg"), alt: "waterproofing estimating services - waterproof coating on a foundation wall", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-waterproofing-2.jpg"), alt: "waterproofing estimating services - membrane laps, seams and upstands in the measure", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/trades/fireproofing-estimating/": {
    hero: img("p23-fireproofing-hero.jpg"),
    heroAlt: "fireproofing estimating services - structural steel frame measured for fire protection",
    content: [
      { src: img("p23-fireproofing-1.jpg"), alt: "fireproofing estimating services - steel beams and columns measured for fire protection", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-fireproofing-2.jpg"), alt: "fireproofing estimating services - protective coating thickness on steelwork", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/projects/industrial-estimating/": {
    hero: img("p23-industrial-hero.jpg"),
    heroAlt: "industrial estimating services - warehouse steel frame under construction",
    content: [
      { src: img("p23-industrial-1.jpg"), alt: "industrial estimating services - process areas and services inside an industrial building", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-industrial-2.jpg"), alt: "industrial estimating services - external plant, pipework and hardstanding scope", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/for/builders/": {
    hero: img("p23-builders-hero.jpg"),
    heroAlt: "estimating services for builders - builders framing a new house",
    content: [
      { src: img("p23-builders-1.jpg"), alt: "estimating services for builders - builder reviewing house plans on site", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-builders-2.jpg"), alt: "estimating services for builders - several houses under construction on one site", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/for/general-contractors/": {
    hero: img("p23-gc-hero.jpg"),
    heroAlt: "estimating services for general contractors - large site with cranes and multiple trades",
    content: [
      { src: img("p23-gc-1.jpg"), alt: "estimating services for general contractors - bid team reviewing drawings and scope", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-gc-2.jpg"), alt: "estimating services for general contractors - commercial building frame in progress", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/projects/residential-estimating/": {
    hero: img("p23-residential-hero.jpg"),
    heroAlt: "residential construction estimating services - new house frame under construction",
    content: [
      { src: img("p23-residential-1.jpg"), alt: "residential construction estimating services - foundation and slab work measured first", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-residential-2.jpg"), alt: "residential construction estimating services - completed house exterior and finishes", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/projects/commercial-estimating/": {
    hero: img("p23-commercial-hero.jpg"),
    heroAlt: "commercial estimating services - office building under construction",
    content: [
      { src: img("p23-commercial-1.jpg"), alt: "commercial estimating services - completed office interior measured for fit-out", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-commercial-2.jpg"), alt: "commercial estimating services - retail frontage and external works", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/projects/extension-renovation-estimating/": {
    hero: img("p23-extension-hero.jpg"),
    heroAlt: "estimating building costs uk - brick house extension under construction",
    content: [
      { src: img("p23-extension-1.jpg"), alt: "estimating building costs uk - renovation work inside an existing home", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-extension-2.jpg"), alt: "estimating building costs uk - terraced houses where extensions and conversions are priced", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/uk/bill-of-quantities/": {
    hero: img("p23-uk-boq-hero.jpg"),
    heroAlt: "Bill of quantities service UK - brick housing under construction",
    content: [
      { src: img("p23-uk-boq-1.jpg"), alt: "Measuring drawings for a UK bill of quantities in metric units", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-uk-boq-2.jpg"), alt: "Brickwork measured in square metres for a UK tender bill", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/ie/bill-of-quantities/": {
    hero: img("p23-ie-boq-hero.jpg"),
    heroAlt: "Bill of quantities Ireland - new housing under construction",
    content: [
      { src: img("p23-ie-boq-1.jpg"), alt: "Tender documents and drawings measured under ARM rules in Ireland", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-ie-boq-2.jpg"), alt: "Concrete frame quantities in an Irish bill of quantities", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/guides/estimating-accuracy-checking/": {
    hero: img("p23-accuracy-hero.jpg"),
    heroAlt: "How accurate are outsourced takeoffs - checking a marked plan",
    content: [
      { src: img("p23-accuracy-1.jpg"), alt: "Independent check of takeoff quantities against marked drawings", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-accuracy-2.jpg"), alt: "Takeoff checking checklist used before an estimate is issued", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/for/architects/": {
    hero: img("p23-architects-hero.jpg"),
    heroAlt: "Estimating for architects - design team reviewing building plans",
    content: [
      { src: img("p23-architects-1.jpg"), alt: "Architect sketching early design options for a cost check", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-architects-2.jpg"), alt: "Modern building facade costed at design stage for architects", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/for/suppliers-merchants/": {
    hero: img("p23-suppliers-hero.jpg"),
    heroAlt: "Takeoff services for suppliers - building materials warehouse",
    content: [
      { src: img("p23-suppliers-1.jpg"), alt: "Timber stacks measured for a supplier material list", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-suppliers-2.jpg"), alt: "Pallets of bricks counted for a merchant material takeoff", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/us/quantity-takeoff/": {
    hero: img("p23-us-takeoff-hero.jpg"),
    heroAlt: "Quantity takeoff services USA - steel frame commercial site",
    content: [
      { src: img("p23-us-takeoff-1.jpg"), alt: "Tape measure on plans for an imperial quantity takeoff in the USA", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-us-takeoff-2.jpg"), alt: "Concrete work measured in cubic yards for a US quantity takeoff", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/uk/quantity-takeoff/": {
    hero: img("p23-uk-takeoff-hero.jpg"),
    heroAlt: "Quantity takeoff service UK - new housing construction site",
    content: [
      { src: img("p23-uk-takeoff-1.jpg"), alt: "Measuring a brick wall in metres for a UK quantity takeoff", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-uk-takeoff-2.jpg"), alt: "Roof timbers measured for a metric UK takeoff", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/ie/tender-pricing/": {
    hero: img("p23-ie-tender-hero.jpg"),
    heroAlt: "Tender pricing Ireland - signing tender documents",
    content: [
      { src: img("p23-ie-tender-1.jpg"), alt: "Public works building tendered through eTenders in Ireland", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-ie-tender-2.jpg"), alt: "Preparing a tender pricing submission on a laptop in Ireland", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/au/quantity-surveying-boq/": {
    hero: img("p23-au-qs-hero.jpg"),
    heroAlt: "Quantity surveying services Australia - house construction site",
    content: [
      { src: img("p23-au-qs-1.jpg"), alt: "Quantity surveyor checking plans and quantities in Australia", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-au-qs-2.jpg"), alt: "Roof and wall quantities measured to ASMM in Australia", caption: "Quantities you can trace back to a sheet and check." },
    ],
  },
  "/tools/estimating-fee-calculator/": {
    hero: img("p23-fee-calc-hero.jpg"),
    heroAlt: "Estimating fee calculator - calculator and spreadsheet on a desk",
    content: [
      { src: img("p23-fee-calc-1.jpg"), alt: "Scope documents used to place an estimating job in a band", caption: "Measured from your drawings, with assumptions written down." },
      { src: img("p23-fee-calc-2.jpg"), alt: "Reviewing drawing scope before requesting an estimating quote", caption: "Quantities you can trace back to a sheet and check." },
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

export const pageImages: Record<string, PageImages> = { ...basePageImages, ...p4aImages, ...p4bImages, ...p4cImages, ...p4dImages, ...p4eImages };
