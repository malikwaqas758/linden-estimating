import type { PageImages } from "./images";

const img = (name: string) => `/images/${name}`;

export const p4eImages: Record<string, PageImages> = {
  "/guides/what-is-quantity-takeoff/": {
    hero: img("p4-takeoff-def-hero.jpg"),
    heroAlt: "What is a quantity takeoff - measuring a floor plan with a scale ruler",
    content: [
      { src: img("p4-takeoff-def-1.jpg"), alt: "What is a quantity takeoff - counting doors and windows from schedules", caption: "Countable items are checked against schedules, not guessed from plans." },
      { src: img("p4-takeoff-def-2.jpg"), alt: "What is a quantity takeoff - colour marked plans showing measured scope", caption: "Marked sheets show exactly what was measured." },
    ],
  },
  "/guides/how-estimating-fees-are-calculated/": {
    hero: img("p4-fees-hero.jpg"),
    heroAlt: "How are estimating fees calculated - fee documents and money on a desk",
    content: [
      { src: img("p4-fees-1.jpg"), alt: "How are estimating fees calculated - reviewing sheet count and scope", caption: "Sheet count, trades and completeness set the measuring effort." },
      { src: img("p4-fees-2.jpg"), alt: "How are estimating fees calculated - rush deadline work in the office", caption: "Deadline pressure is a real fee driver; send documents early." },
    ],
  },
  "/guides/what-to-send-for-a-quote/": {
    hero: img("p4-send-quote-hero.jpg"),
    heroAlt: "What drawings are needed for a takeoff - rolled drawing set and specifications",
    content: [
      { src: img("p4-send-quote-1.jpg"), alt: "What drawings are needed for a takeoff - sending PDF drawings for a quote", caption: "PDF drawings plus specification make a firm quote possible." },
      { src: img("p4-send-quote-2.jpg"), alt: "What drawings are needed for a takeoff - site photos of existing conditions", caption: "Site photos sharpen measures on existing buildings." },
    ],
  },
  "/guides/bid-checklist/": {
    hero: img("p4-bid-check-hero.jpg"),
    heroAlt: "Construction bid checklist - checking scope on site with a clipboard",
    content: [
      { src: img("p4-bid-check-1.jpg"), alt: "Construction bid checklist - team reviewing the tender submission", caption: "One owner runs the checklist while others price." },
      { src: img("p4-bid-check-2.jpg"), alt: "Construction bid checklist - signing bid forms before submission", caption: "Forms and signatures checked before bid day, not during it." },
    ],
  },
  "/guides/hire-estimator-freelance-agency-in-house/": {
    hero: img("p4-hire-estimator-hero.jpg"),
    heroAlt: "Hire a construction estimator - estimator measuring drawings at a workstation",
    content: [
      { src: img("p4-hire-estimator-1.jpg"), alt: "Hire a construction estimator - freelance estimator working remotely", caption: "Freelance capacity suits spiky bid volume." },
      { src: img("p4-hire-estimator-2.jpg"), alt: "Hire a construction estimator - in-house estimating team meeting", caption: "In-house teams carry company knowledge into every bid." },
    ],
  },
  "/guides/takeoff-software-vs-service/": {
    hero: img("p4-software-hero.jpg"),
    heroAlt: "Takeoff software vs service - digital takeoff on a computer screen",
    content: [
      { src: img("p4-software-1.jpg"), alt: "Takeoff software vs service - digital drawing measured on screen", caption: "Software multiplies a skilled estimator; it does not replace one." },
      { src: img("p4-software-2.jpg"), alt: "Takeoff software vs service - marked plans beside the measuring screen", caption: "A service returns quantities; your review still matters." },
    ],
  },
  "/guides/csi-divisions-explained/": {
    hero: img("p4-csi-hero.jpg"),
    heroAlt: "CSI MasterFormat divisions explained - steel and concrete frame on site",
    content: [
      { src: img("p4-csi-1.jpg"), alt: "CSI MasterFormat divisions explained - electrical division work in a panel", caption: "Electrical work sits in Division 26, boundaries stated in the spec." },
      { src: img("p4-csi-2.jpg"), alt: "CSI MasterFormat divisions explained - finishes division interior fit-out", caption: "Finishes, openings and specialties each have their division." },
    ],
  },
  "/guides/nrm2-explained/": {
    hero: img("p4-nrm2-hero.jpg"),
    heroAlt: "NRM2 explained - city housing under construction measured for a bill",
    content: [
      { src: img("p4-nrm2-1.jpg"), alt: "NRM2 explained - measuring drawings in metric units", caption: "Metric measurement, descriptions built from the tabulated rules." },
      { src: img("p4-nrm2-2.jpg"), alt: "NRM2 explained - brickwork and roofing work sections in a bill", caption: "Work sections follow how the building is actually built." },
    ],
  },
  "/guides/arm-ireland-explained/": {
    hero: img("p4-arm-ie-hero.jpg"),
    heroAlt: "ARM4 ARM5 Ireland explained - new housing measured under ARM rules",
    content: [
      { src: img("p4-arm-ie-1.jpg"), alt: "ARM4 ARM5 Ireland explained - pricing an Irish tender bill", caption: "Pricing an ARM bill starts with the preambles and edition." },
      { src: img("p4-arm-ie-2.jpg"), alt: "ARM4 ARM5 Ireland explained - concrete frame quantities in Ireland", caption: "Concrete frame quantities measured to the named ARM edition." },
    ],
  },
  "/guides/pomi-nrm2-cesmm4/": {
    hero: img("p4-pomi-hero.jpg"),
    heroAlt: "POMI vs NRM2 vs CESMM4 - civil engineering earthworks measured by CESMM4",
    content: [
      { src: img("p4-pomi-1.jpg"), alt: "POMI vs NRM2 vs CESMM4 - infrastructure work under civil measurement rules", caption: "Civil structures belong to CESMM4, buildings to a building method." },
      { src: img("p4-pomi-2.jpg"), alt: "POMI vs NRM2 vs CESMM4 - foundation work in a building bill", caption: "External works are where method boundaries must be stated." },
    ],
  },
  "/guides/anzsmm-explained/": {
    hero: img("p4-anzsmm-hero.jpg"),
    heroAlt: "ASMM ANZSMM explained - timber house frame measured for a bill",
    content: [
      { src: img("p4-anzsmm-1.jpg"), alt: "ASMM ANZSMM explained - checking quantities against plans on site", caption: "Plans checked against the schedule before rates are built." },
      { src: img("p4-anzsmm-2.jpg"), alt: "ASMM ANZSMM explained - roof framing quantities in a bill", caption: "Timber framing measured by size, length and grade." },
    ],
  },
  "/guides/estimate-accuracy-by-stage/": {
    hero: img("p4-accuracy-stage-hero.jpg"),
    heroAlt: "Preliminary estimate accuracy range - early concept model for a budget estimate",
    content: [
      { src: img("p4-accuracy-stage-1.jpg"), alt: "Preliminary estimate accuracy range - sketch design stage cost planning", caption: "Sketch design supports a range, not a point promise." },
      { src: img("p4-accuracy-stage-2.jpg"), alt: "Preliminary estimate accuracy range - detailed drawings narrow the range", caption: "Detailed drawings are what narrow the range." },
    ],
  },
  "/guides/revisions-and-addenda/": {
    hero: img("p4-revisions-hero.jpg"),
    heroAlt: "Estimating revisions addenda - redline markups on revised drawings",
    content: [
      { src: img("p4-revisions-1.jpg"), alt: "Estimating revisions addenda - reviewing addendum changes before pricing", caption: "Addenda logged, measured and acknowledged as one discipline." },
      { src: img("p4-revisions-2.jpg"), alt: "Estimating revisions addenda - marking drawing changes before repricing", caption: "Delta pricing keeps changes on the original rate basis." },
    ],
  },
};
