import type { PageImages } from "./images";

const img = (name: string) => `/images/${name}`;

// Phase 4 batch D images. Country heroes plausibly match the region;
// content images are topic-matched site/desk photographs and their alt text
// does not claim a specific location where the photo is generic.
export const p4dImages: Record<string, PageImages> = {
  "/ae/": {
    hero: img("p4-ae-hero.jpg"),
    heroAlt: "BOQ preparation services UAE - Dubai tower under construction with cranes",
    content: [
      { src: img("p4-ae-1.jpg"), alt: "BOQ preparation services UAE - workers on a glazed high-rise frame", caption: "Facade and frame quantities separated by system, not blended into one rate." },
      { src: img("p4-ae-2.jpg"), alt: "BOQ preparation services UAE - measuring drawings with a scale rule", caption: "Every quantity traces back to a marked drawing your team can audit." },
    ],
  },
  "/sa/": {
    hero: img("p4-sa-hero.jpg"),
    heroAlt: "BOQ preparation Saudi Arabia - Riyadh cityscape from above",
    content: [
      { src: img("p4-sa-1.jpg"), alt: "BOQ preparation Saudi Arabia - large building under construction in arid terrain", caption: "Distance, heat and logistics shown in preliminaries, not hidden in rates." },
      { src: img("p4-sa-2.jpg"), alt: "BOQ preparation Saudi Arabia - reviewing tender plans and documents at a desk", caption: "Bills structured to the issued tender format for clean submission." },
    ],
  },
  "/qa/": {
    hero: img("p4-qa-hero.jpg"),
    heroAlt: "BOQ preparation Qatar - Doha skyline across the bay at sunset",
    content: [
      { src: img("p4-qa-1.jpg"), alt: "BOQ preparation Qatar - reinforcement fixing on a civil works slab", caption: "Civil quantities itemised for remeasurement, with assumptions stated." },
      { src: img("p4-qa-2.jpg"), alt: "BOQ preparation Qatar - MEP plant pipework and valves", caption: "Specification requirements read with the drawings, QCS sections included." },
    ],
  },
  "/nz/": {
    hero: img("p4-nz-hero.jpg"),
    heroAlt: "Construction estimating New Zealand - Auckland waterfront skyline",
    content: [
      { src: img("p4-nz-1.jpg"), alt: "Construction estimating New Zealand - timber wall framing under construction", caption: "Framing measured by element, bracing and fixings included." },
      { src: img("p4-nz-2.jpg"), alt: "Construction estimating New Zealand - checking plans and quantities on a laptop", caption: "ANZSMM bills in NZD, with GST shown separately from build cost." },
    ],
  },
  "/kw/": {
    hero: img("p4-kw-hero.jpg"),
    heroAlt: "Quantity surveying Kuwait - Kuwait City towers under a clear sky",
    content: [
      { src: img("p4-kw-1.jpg"), alt: "Quantity surveying Kuwait - engineers reviewing a concrete frame on an arid site", caption: "Heat, dust and welfare allowances priced openly in preliminaries." },
      { src: img("p4-kw-2.jpg"), alt: "Quantity surveying Kuwait - pricing documents and calculator on a desk", caption: "Measured bills in KWD, ready for your team to rate and submit." },
    ],
  },
  "/om/": {
    hero: img("p4-om-hero.jpg"),
    heroAlt: "Quantity surveying Oman - Muscat bay and low-rise city against the hills",
    content: [
      { src: img("p4-om-1.jpg"), alt: "Quantity surveying Oman - concrete and reinforcement works on a tight site", caption: "External works and services measured visibly, not folded into building rates." },
      { src: img("p4-om-2.jpg"), alt: "Quantity surveying Oman - road through arid terrain from above", caption: "Dispersed-site logistics allowed for as testable preliminaries lines." },
    ],
  },
  "/trust/confidentiality-nda/": {
    hero: img("p4-nda-hero.jpg"),
    heroAlt: "NDA estimating services - signing a confidentiality agreement",
    content: [
      { src: img("p4-nda-1.jpg"), alt: "NDA estimating services - project documents handled under controlled access", caption: "Access limited to the people measuring your project." },
      { src: img("p4-nda-2.jpg"), alt: "NDA estimating services - agreeing terms before drawings are shared", caption: "Confidentiality agreed first; documents move only after signing." },
    ],
  },
  "/tools/bid-deadline-planner/": {
    hero: img("p4-bidplanner-hero.jpg"),
    heroAlt: "Bid deadline planner - calendar planning with milestone notes",
    content: [
      { src: img("p4-bidplanner-1.jpg"), alt: "Bid deadline planner - clock and notebook beside the plan", caption: "Work backwards from submission and protect the review buffer." },
      { src: img("p4-bidplanner-2.jpg"), alt: "Bid deadline planner - team sequencing tasks on a planning board", caption: "Each milestone gets a date and an owner before measuring starts." },
    ],
  },
  "/services/consultant-company/": {
    hero: img("p4-consultant-hero.jpg"),
    heroAlt: "Construction estimating consultants - reviewing drawings with a client team",
    content: [
      { src: img("p4-consultant-1.jpg"), alt: "Construction estimating consultants - estimator checking scope beside tower cranes", caption: "Independent eyes on scope, interfaces and preliminaries." },
      { src: img("p4-consultant-2.jpg"), alt: "Construction estimating consultants - line-by-line estimate review at a desk", caption: "Reviews prioritised by value, with document references for each point." },
    ],
  },
};
