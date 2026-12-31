import type { PageImages } from "./images";

const img = (name: string) => `/images/${name}`;

export const p4bImages: Record<string, PageImages> = {
  "/projects/multifamily-estimating/": {
    hero: img("p4-multifamily-hero.jpg"),
    heroAlt: "multifamily estimating services - apartment building frame under construction",
    content: [
      { src: img("p4-multifamily-1.jpg"), alt: "multifamily estimating services - finished apartment interior measured unit by unit", caption: "Finished apartment interior measured unit by unit." },
      { src: img("p4-multifamily-2.jpg"), alt: "multifamily estimating services - apartment building exterior with repeated balconies", caption: "Apartment building exterior with repeated balconies." },
    ],
  },
  "/projects/healthcare-estimating/": {
    hero: img("p4-healthcare-hero.jpg"),
    heroAlt: "healthcare construction estimating - hospital corridor with clinical rooms off it",
    content: [
      { src: img("p4-healthcare-1.jpg"), alt: "healthcare construction estimating - medical office rooms measured for fit-out", caption: "Medical office rooms measured for fit-out." },
      { src: img("p4-healthcare-2.jpg"), alt: "healthcare construction estimating - healthcare building exterior and entrance works", caption: "Healthcare building exterior and entrance works." },
    ],
  },
  "/projects/education-estimating/": {
    hero: img("p4-education-hero.jpg"),
    heroAlt: "education construction estimating - school building exterior measured for a tender",
    content: [
      { src: img("p4-education-1.jpg"), alt: "education construction estimating - classroom interior with teaching wall and finishes", caption: "Classroom interior with teaching wall and finishes." },
      { src: img("p4-education-2.jpg"), alt: "education construction estimating - campus building with lecture and support spaces", caption: "Campus building with lecture and support spaces." },
    ],
  },
  "/projects/hospitality-estimating/": {
    hero: img("p4-hospitality-hero.jpg"),
    heroAlt: "hospitality construction estimating - hotel building exterior and entrance",
    content: [
      { src: img("p4-hospitality-1.jpg"), alt: "hospitality construction estimating - hotel lobby finishes measured as public areas", caption: "Hotel lobby finishes measured as public areas." },
      { src: img("p4-hospitality-2.jpg"), alt: "hospitality construction estimating - guest room fit-out measured room by room", caption: "Guest room fit-out measured room by room." },
    ],
  },
  "/for/developers/": {
    hero: img("p4-developers-hero.jpg"),
    heroAlt: "estimating for developers - development site under construction seen from above",
    content: [
      { src: img("p4-developers-1.jpg"), alt: "estimating for developers - development model used for early cost planning", caption: "Development model used for early cost planning." },
      { src: img("p4-developers-2.jpg"), alt: "estimating for developers - multi-building development rising on site", caption: "Multi-building development rising on site." },
    ],
  },
  "/for/restoration-contractors/": {
    hero: img("p4-restoration-hero.jpg"),
    heroAlt: "restoration estimating services - restoration work inside a damaged home",
    content: [
      { src: img("p4-restoration-1.jpg"), alt: "restoration estimating services - repair work measured room by room", caption: "Repair work measured room by room." },
      { src: img("p4-restoration-2.jpg"), alt: "restoration estimating services - strip-out and reinstatement framing in progress", caption: "Strip-out and reinstatement framing in progress." },
    ],
  },
  "/services/quantity-surveying-support/": {
    hero: img("p4-qs-support-hero.jpg"),
    heroAlt: "quantity surveying support services - measuring drawings for a bill of quantities",
    content: [
      { src: img("p4-qs-support-1.jpg"), alt: "quantity surveying support services - cost documents and quantities checked at a desk", caption: "Cost documents and quantities checked at a desk." },
      { src: img("p4-qs-support-2.jpg"), alt: "quantity surveying support services - checking dimensions against the drawings", caption: "Checking dimensions against the drawings." },
    ],
  },
  "/services/bim-quantity-takeoff/": {
    hero: img("p4-bim-takeoff-hero.jpg"),
    heroAlt: "BIM quantity takeoff services - building model used as the measurement source",
    content: [
      { src: img("p4-bim-takeoff-1.jpg"), alt: "BIM quantity takeoff services - reviewing a digital building model on screen", caption: "Reviewing a digital building model on screen." },
      { src: img("p4-bim-takeoff-2.jpg"), alt: "BIM quantity takeoff services - modelled building facade measured by element", caption: "Modelled building facade measured by element." },
    ],
  },
  "/software/bluebeam-takeoff-services/": {
    hero: img("p4-bluebeam-hero.jpg"),
    heroAlt: "Bluebeam takeoff services - checking marked-up plans on a tablet",
    content: [
      { src: img("p4-bluebeam-1.jpg"), alt: "Bluebeam takeoff services - digital plan markup reviewed on a laptop", caption: "Digital plan markup reviewed on a laptop." },
      { src: img("p4-bluebeam-2.jpg"), alt: "Bluebeam takeoff services - drawings measured and marked sheet by sheet", caption: "Drawings measured and marked sheet by sheet." },
    ],
  },
  "/software/planswift-takeoff-services/": {
    hero: img("p4-planswift-hero.jpg"),
    heroAlt: "PlanSwift takeoff services - floor plan measured on screen",
    content: [
      { src: img("p4-planswift-1.jpg"), alt: "PlanSwift takeoff services - takeoff quantities built up beside the drawings", caption: "Takeoff quantities built up beside the drawings." },
      { src: img("p4-planswift-2.jpg"), alt: "PlanSwift takeoff services - plan areas and lengths checked against the sheet", caption: "Plan areas and lengths checked against the sheet." },
    ],
  },
  "/software/xactimate-estimating/": {
    hero: img("p4-xactimate-hero.jpg"),
    heroAlt: "Xactimate estimating services - damage scope recorded during an inspection",
    content: [
      { src: img("p4-xactimate-1.jpg"), alt: "Xactimate estimating services - damaged rooms scoped for reinstatement", caption: "Damaged rooms scoped for reinstatement." },
      { src: img("p4-xactimate-2.jpg"), alt: "Xactimate estimating services - repair items checked against the property", caption: "Repair items checked against the property." },
    ],
  },
  "/software/stack-takeoff-services/": {
    hero: img("p4-stack-hero.jpg"),
    heroAlt: "STACK takeoff services - plans reviewed together on a tablet",
    content: [
      { src: img("p4-stack-1.jpg"), alt: "STACK takeoff services - cloud takeoff quantities checked on a laptop", caption: "Cloud takeoff quantities checked on a laptop." },
      { src: img("p4-stack-2.jpg"), alt: "STACK takeoff services - takeoff scope agreed from the drawing set", caption: "Takeoff scope agreed from the drawing set." },
    ],
  },
  "/software/ai-takeoff-checking/": {
    hero: img("p4-ai-checking-hero.jpg"),
    heroAlt: "Togal AI takeoff checking - automated takeoff output checked by a person",
    content: [
      { src: img("p4-ai-checking-1.jpg"), alt: "Togal AI takeoff checking - comparing automated quantities with the drawings", caption: "Comparing automated quantities with the drawings." },
      { src: img("p4-ai-checking-2.jpg"), alt: "Togal AI takeoff checking - marked sheets checked line by line", caption: "Marked sheets checked line by line." },
    ],
  },
};
