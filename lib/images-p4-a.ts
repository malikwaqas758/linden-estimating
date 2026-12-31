import type { PageImages } from "./images";

const img = (name: string) => `/images/${name}`;

export const p4aImages: Record<string, PageImages> = {
  "/trades/mechanical-estimating/": {
    hero: img("p4-mechanical-hero.jpg"),
    heroAlt: "Mechanical estimating services for plant room pipework, valves and equipment",
    content: [
      { src: img("p4-mechanical-1.jpg"), alt: "Mechanical estimating services covering boiler and heating pipe runs", caption: "Pipework measured by diameter, material and system." },
      { src: img("p4-mechanical-2.jpg"), alt: "Mechanical estimating services for welded steel pipework measured by size", caption: "Valves, fittings and plant counted from schedules." },
    ],
  },
  "/trades/millwork-joinery-estimating/": {
    hero: img("p4-millwork-hero.jpg"),
    heroAlt: "Millwork estimating services for custom cabinetry and interior woodwork",
    content: [
      { src: img("p4-millwork-1.jpg"), alt: "Millwork estimating services covering joinery measured in the workshop", caption: "Cabinetry broken into carcass, fronts, hardware and finish." },
      { src: img("p4-millwork-2.jpg"), alt: "Millwork estimating services for timber wall panels and bespoke joinery", caption: "Panels and bespoke joinery measured from elevations." },
    ],
  },
  "/trades/demolition-estimating/": {
    hero: img("p4-demolition-hero.jpg"),
    heroAlt: "Demolition estimating for excavator-led building demolition",
    content: [
      { src: img("p4-demolition-1.jpg"), alt: "Demolition estimating covering rubble volumes and disposal loads", caption: "Removal quantities split by element and waste stream." },
      { src: img("p4-demolition-2.jpg"), alt: "Demolition estimating for selective strip-out inside an existing building", caption: "Selective strip-out scheduled room by room." },
    ],
  },
  "/trades/landscaping-estimating/": {
    hero: img("p4-landscaping-hero.jpg"),
    heroAlt: "Landscaping estimating services for garden construction and planting works",
    content: [
      { src: img("p4-landscaping-1.jpg"), alt: "Landscaping estimating services covering trees, shrubs and planting beds", caption: "Planting counted by species and size, beds by area." },
      { src: img("p4-landscaping-2.jpg"), alt: "Landscaping estimating services for garden paths, stepping stones and hard landscaping", caption: "Hard landscaping measured with its full build-up." },
    ],
  },
  "/trades/civil-infrastructure-estimating/": {
    hero: img("p4-civil-hero.jpg"),
    heroAlt: "Civil estimating for highway and road construction works",
    content: [
      { src: img("p4-civil-1.jpg"), alt: "Civil estimating covering bridge and structures quantities", caption: "Roads and pavements measured layer by layer." },
      { src: img("p4-civil-2.jpg"), alt: "Civil estimating for drainage and utility infrastructure in trench", caption: "Drainage banded by diameter and depth." },
    ],
  },
  "/trades/glazing-estimating/": {
    hero: img("p4-glazing-hero.jpg"),
    heroAlt: "Glazing estimating for curtain walling and glazed facades",
    content: [
      { src: img("p4-glazing-1.jpg"), alt: "Glazing estimating covering window units measured by size and type", caption: "Glass units scheduled by size and specification." },
      { src: img("p4-glazing-2.jpg"), alt: "Glazing estimating for glass balustrades and internal partitions", caption: "Partitions and balustrades measured by area and length." },
    ],
  },
  "/trades/ceilings-estimating/": {
    hero: img("p4-ceilings-hero.jpg"),
    heroAlt: "Ceilings estimating for suspended acoustic tile ceilings",
    content: [
      { src: img("p4-ceilings-1.jpg"), alt: "Ceilings estimating covering ceiling grid and framework installation", caption: "Grid components derived from module and room shape." },
      { src: img("p4-ceilings-2.jpg"), alt: "Ceilings estimating for feature ceiling panels and lighting zones", caption: "Ceiling types separated so each prices on its own build-up." },
    ],
  },
  "/trades/doors-windows-hardware/": {
    hero: img("p4-doors-hero.jpg"),
    heroAlt: "Doors and hardware takeoff covering handles, locks and ironmongery sets",
    content: [
      { src: img("p4-doors-1.jpg"), alt: "Doors and hardware takeoff for door leaves counted by type and rating", caption: "Every opening reconciled between plan and schedule." },
      { src: img("p4-doors-2.jpg"), alt: "Doors and hardware takeoff including windows measured by opening size", caption: "Windows counted by type, size and frame material." },
    ],
  },
  "/trades/fire-protection-estimating/": {
    hero: img("p4-fire-hero.jpg"),
    heroAlt: "Fire protection estimating for sprinkler pipework above ceilings",
    content: [
      { src: img("p4-fire-1.jpg"), alt: "Fire protection estimating covering sprinkler heads counted by type", caption: "Sprinkler networks measured as mains, branches and heads." },
      { src: img("p4-fire-2.jpg"), alt: "Fire protection estimating for hydrants and fire safety equipment", caption: "Alarm devices and equipment counted each." },
    ],
  },
  "/trades/groundworks-estimating/": {
    hero: img("p4-groundworks-hero.jpg"),
    heroAlt: "Groundworks estimating for foundation excavation and footings",
    content: [
      { src: img("p4-groundworks-1.jpg"), alt: "Groundworks estimating covering trench excavation and backfill", caption: "Excavation banded by depth with arisings tracked." },
      { src: img("p4-groundworks-2.jpg"), alt: "Groundworks estimating for concrete foundations and ground slabs", caption: "Foundations measured with reinforcement and formwork." },
    ],
  },
  "/trades/fit-out-estimating/": {
    hero: img("p4-fitout-hero.jpg"),
    heroAlt: "Fit out estimating for office interior construction works",
    content: [
      { src: img("p4-fitout-1.jpg"), alt: "Fit out estimating covering retail shopfitting and shelving", caption: "Interior packages split by trade and by floor." },
      { src: img("p4-fitout-2.jpg"), alt: "Fit out estimating for finished workspace interiors and finishes", caption: "Finishes measured room by room from the plans." },
    ],
  },
  "/trades/fence-gutter-estimating/": {
    hero: img("p4-fence-hero.jpg"),
    heroAlt: "Fence estimating for timber fence panels measured by length",
    content: [
      { src: img("p4-fence-1.jpg"), alt: "Fence estimating with gutter estimating services for rainwater gutters below a tiled roof", caption: "Gutters and downpipes scheduled with every fitting." },
      { src: img("p4-fence-2.jpg"), alt: "Fence estimating covering metal fencing and gates by type", caption: "Fence runs split by type, height and boundary." },
    ],
  },
};
