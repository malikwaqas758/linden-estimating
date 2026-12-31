import type { PageContent } from "./types";

// Phase 2/3 batch B - trade pages. No prices, turnaround or proof claims:
// those stay unconfirmed until the owner supplies them.
export const p23bPages: PageContent[] = [
  {
    slug: "/trades/hvac-estimating/",
    title: "HVAC Estimating Services | Linden Estimating",
    description: "HVAC estimating services for ductwork by weight and area, piping, equipment and controls, measured from your drawings. Fixed quote first.",
    eyebrow: "Trades - HVAC",
    h1: "HVAC Estimating Services",
    intro: [
      "HVAC estimating services measure the ductwork, piping, equipment and controls on your mechanical drawings, so you can price the package without scaling every run yourself. Quantities come back grouped by system and area, with the assumptions written down where the drawings leave room for judgement.",
      "We work remotely for contractors in the US, UK, Canada, Australia and Ireland, and we measure in imperial or metric units to match your bid. Every job starts with a fixed written quote, and you apply your own labour and material rates to quantities you can check line by line.",
    ],
    sections: [
      {
        heading: "What our HVAC estimating services include",
        paragraphs: [
          "A full HVAC takeoff follows the air side and the water side together - supply, return and exhaust ductwork, refrigerant and hydronic piping, and the equipment those systems connect. Measuring them as one package matters, because a duct run that ends at a unit nobody counted is exactly the kind of gap that eats margin.",
          "We read plans, sections, details, equipment schedules and the specification as one set. If the schedule lists a unit the plan never shows, or a duct size changes between floor plan and section, we flag it in the notes instead of quietly picking a version.",
        ],
        bullets: [
          "Rectangular, round and oval ductwork by size and gauge",
          "Fittings counted individually - elbows, tees, transitions, offsets",
          "Dampers, diffusers, grilles and terminal units by type",
          "Air handling units, fans, coils and rooftop plant from schedules",
          "Refrigerant, chilled water and heating piping by size",
          "Insulation, lining and cladding where the specification calls for it",
        ],
      },
      {
        heading: "Ductwork measured by weight and surface area",
        paragraphs: [
          "Sheet metal is bought and fabricated by weight, so ductwork quantities are most useful in pounds or kilograms, backed by surface area in square feet or square metres. We calculate both from the drawn sizes, lengths and specified gauges, and keep straight duct separate from fittings so your shop or supplier can price fabrication honestly.",
          "Fittings are where duct estimates drift. A long straight run is easy to scale, but elbows, square-to-round transitions and offsets carry real metal and real labour. We count fittings by type and size rather than burying them in a percentage, and we note where a fitting had to be inferred because the drawing shows a change of direction without detailing it.",
        ],
      },
      {
        heading: "Equipment, piping and controls scope lines",
        paragraphs: [
          "Equipment is listed from the schedules with capacities and quantities as documented - air handlers, condensing units, pumps, valves and accessories. Piping between that equipment is measured by linear feet or metres per size and material, with valves, strainers and specialties counted where shown.",
          "Controls and electrical connections are the classic scope dispute on mechanical packages. Tell us whether controls, starters, disconnects and power wiring sit with you, the electrical contractor or a controls specialist, and we will measure to that line and list the rest as exclusions or clarifications in your bid notes.",
        ],
        bullets: [
          "Equipment schedules reconciled against plan locations",
          "Piping by size, material and system, valves counted",
          "Hangers, supports and seismic bracing noted where specified",
          "Controls and power scope confirmed before measuring starts",
        ],
        callout: "Agree the controls and electrical scope line before measuring, and your exclusions will match your takeoff exactly.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive a structured quantity list you can drop straight into your own pricing sheet, grouped the way you asked - by system, floor, area or phase. Marked-up drawings show what was measured, and a short assumptions list covers inferred routes, missing details and document conflicts.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Straight ductwork", "lb / kg and SF / m2", "By size, shape and gauge, per system"],
            ["Duct fittings", "Each, by type and size", "Elbows, tees, transitions and offsets counted"],
            ["Air distribution devices", "Each, by type", "Diffusers, grilles, dampers and terminal units"],
            ["Equipment", "Each, from schedules", "Capacities as documented, conflicts flagged"],
            ["Piping and valves", "LF / m, valves each", "By size, material and system"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "The better the set, the fewer assumptions we have to make. Send what you have - if part of the package is missing, we will list what could not be measured rather than guessing at it, so you can qualify your bid with confidence.",
        ],
        bullets: [
          "Mechanical floor plans, sections and details (PDF)",
          "Equipment schedules and the mechanical specification",
          "Controls scope or points list, if it is in your package",
          "Addenda and any bidder clarifications issued so far",
          "Your bid deadline and how you want quantities grouped",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you measure ductwork by weight or by area?",
        a: "Both. We give you pounds or kilograms for fabrication and purchasing, plus square feet or square metres of surface area, split by size, shape and gauge so your supplier pricing lines up with the takeoff.",
      },
      {
        q: "Are fittings counted separately from straight duct?",
        a: "Yes. Elbows, tees, transitions and offsets are counted by type and size. Fittings carry a real share of metal and labour, and hiding them inside a straight-run quantity makes bids hard to check.",
      },
      {
        q: "Do you include controls and electrical work?",
        a: "Only where we agree it in writing first. Controls and power scope varies by project, so we confirm the line before measuring and list anything outside it as an exclusion or clarification.",
      },
      {
        q: "Can quantities be split by floor or system?",
        a: "Yes. Tell us how you price - by floor, area, system or phase - and we will structure the takeoff that way from the start rather than re-sorting it afterwards.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the drawing set, specification, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "MEP Estimating", href: "/trades/mep-estimating/", note: "Mechanical, electrical and plumbing measured as one package." },
      { label: "Plumbing Estimating Services", href: "/trades/plumbing-estimating/", note: "Pipe, fittings and fixtures measured for your bid." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your mechanical drawings for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "HVAC Estimating", href: "/trades/hvac-estimating/" },
    ],
  },
  {
    slug: "/trades/plumbing-estimating/",
    title: "Plumbing Estimating Services | Linden Estimating",
    description: "Plumbing estimating services for pipe by length and size, fittings, fixtures and equipment, measured from your drawings. Fixed quote first.",
    eyebrow: "Trades - Plumbing",
    h1: "Plumbing Estimating Services",
    intro: [
      "Plumbing estimating services measure the pipe, fittings, fixtures and equipment on your drawings, system by system, so you can price the package without scaling every riser and branch yourself. Quantities are grouped the way you bid, with assumptions and exclusions listed in plain language.",
      "We work remotely across the US, UK, Canada, Australia and Ireland, in imperial or metric units as your project needs. Each job starts with a fixed written quote, and you keep control of pricing by applying your own rates to quantities you can audit.",
    ],
    sections: [
      {
        heading: "What our plumbing estimating services include",
        paragraphs: [
          "A complete plumbing takeoff covers domestic water, sanitary drainage, venting, storm drainage and any gas or specialty systems in your scope. Each system is measured separately, because they use different materials, different labour and often different crews - blending them into one pipe total helps nobody at pricing time.",
          "We measure from plans, riser diagrams, isometrics, fixture schedules and the specification together. A fixture on a plan with no waste connection shown, or a riser size that changes between diagram and floor plan, gets flagged in the notes rather than silently resolved.",
        ],
        bullets: [
          "Pipe by system, size and material - copper, PEX, PVC, cast iron and more",
          "Fittings counted by type and size, not buried in a percentage",
          "Fixtures from schedules, reconciled against plan locations",
          "Water heaters, pumps, tanks and specialties as documented",
          "Valves, cleanouts, floor drains and carriers counted",
          "Insulation and firestopping noted where specified",
        ],
      },
      {
        heading: "Pipe measured by length, fittings counted one by one",
        paragraphs: [
          "Pipe is measured in linear feet or metres for every size and material, following the drawn routes and riser heights. Where a route is shown diagrammatically rather than to scale, we say so and state the basis we used, so you know which lengths are measured and which are reasoned estimates.",
          "Fittings are counted individually - elbows, tees, wyes, couplings and transitions by size. On drainage work especially, fitting counts drive both material cost and labour, and a takeoff that only gives pipe length leaves you guessing at the expensive half of the system.",
        ],
      },
      {
        heading: "Fixtures, equipment and the scope lines around them",
        paragraphs: [
          "Fixtures are listed from the schedule and checked against the plans, so a water closet scheduled but never drawn - or drawn but never scheduled - shows up as a question before it becomes a change order argument. Carriers, flush valves, faucets and trim are kept visible rather than assumed inside a fixture count.",
          "The edges of a plumbing package need agreeing up front: underground versus above-ground split, site utilities, gas piping, medical or lab systems, and who supplies fixtures. Tell us where your scope starts and stops and we will measure to that line, with the rest listed as exclusions for your bid.",
        ],
        bullets: [
          "Fixture schedule reconciled against every floor plan",
          "Equipment listed with capacities as documented",
          "Underground and above-ground quantities kept separate",
          "Site utilities and gas scope confirmed before measuring",
        ],
        callout: "Agree where underground work ends and your package begins, and there will be no gap between trades at bid time.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive a structured quantity list ready for your pricing sheet, grouped by system, floor or area as you prefer. Marked-up drawings show the runs measured, and an assumptions list covers diagrammatic routes, missing details and conflicts between documents.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Pipe by system", "LF / m, by size and material", "Water, waste, vent, storm and gas kept separate"],
            ["Fittings", "Each, by type and size", "Elbows, tees, wyes, couplings and transitions"],
            ["Fixtures", "Each, by type", "Schedule checked against plan locations"],
            ["Equipment and specialties", "Each, as documented", "Heaters, pumps, tanks, valves and cleanouts"],
            ["Insulation", "LF / m, by pipe size", "Where the specification requires it"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "Send the fullest set you have. If risers, schedules or specification sections are missing, we will tell you exactly what could not be measured so your bid can carry the right qualifications instead of silent risk.",
        ],
        bullets: [
          "Plumbing floor plans, riser diagrams and isometrics (PDF)",
          "Fixture schedule and plumbing specification",
          "Civil or site utility drawings if underground work is in scope",
          "Addenda and bidder clarifications issued so far",
          "Your bid deadline and preferred grouping for quantities",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you separate underground from above-ground plumbing?",
        a: "Yes, whenever both are in scope. They are priced differently and often built by different crews, so quantities are kept apart and the split point is stated in the assumptions.",
      },
      {
        q: "Are fittings really counted, or allowed as a percentage?",
        a: "Counted. Elbows, tees, wyes and transitions are listed by type and size. Percentages hide exactly the items that move material and labour cost on drainage-heavy work.",
      },
      {
        q: "What if the fixture schedule and plans disagree?",
        a: "We flag every mismatch in the notes and measure on a stated basis, so you can raise a clarification or qualify your bid instead of discovering the gap after award.",
      },
      {
        q: "Do you include gas piping and site utilities?",
        a: "Only where we agree it first. Gas, site water and site sewer often sit in different packages, so we confirm the scope line before measuring and list the rest as exclusions.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the drawing set, specification, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "MEP Estimating", href: "/trades/mep-estimating/", note: "Mechanical, electrical and plumbing measured as one package." },
      { label: "HVAC Estimating Services", href: "/trades/hvac-estimating/", note: "Ductwork, piping and equipment measured for your bid." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your plumbing drawings for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Plumbing Estimating", href: "/trades/plumbing-estimating/" },
    ],
  },
  {
    slug: "/trades/concrete-estimating/",
    title: "Concrete Estimating Services | Linden Estimating",
    description: "Concrete estimating services for volume, rebar tonnage, formwork and finishes, measured from structural drawings. Fixed quote first.",
    eyebrow: "Trades - Concrete",
    h1: "Concrete Estimating Services",
    intro: [
      "Concrete estimating services measure the volume, reinforcement, formwork and finishes on your structural drawings, element by element, so you can price foundations, slabs and walls without building every calculation from scratch. Quantities arrive grouped for pricing, with the basis for each figure stated.",
      "We work remotely for contractors across the US, UK, Canada, Australia and Ireland, in cubic yards or cubic metres to suit your market. Every job starts with a fixed written quote, and you apply your own supply, placing and labour rates.",
    ],
    sections: [
      {
        heading: "What our concrete estimating services include",
        paragraphs: [
          "A concrete takeoff is really four takeoffs wearing one coat: the concrete itself, the reinforcement inside it, the formwork that shapes it and the finishes applied to it. We measure all four from the structural set, because pricing any one of them without the others leaves the package half described.",
          "Foundations, slabs, walls, columns, beams and stairs are kept as separate elements with their concrete strengths noted. That separation matters when mixes differ across the job - a footing mix and a suspended slab mix should never be averaged into one rate.",
        ],
        bullets: [
          "Concrete volume by element and specified strength",
          "Reinforcing bar by size, with tonnage totalled per element",
          "Welded wire mesh and fibre reinforcement where specified",
          "Formwork contact area by element type and finish",
          "Expansion joints, waterstops and embedded items counted",
          "Curing, sealing and surface finishes by area",
        ],
      },
      {
        heading: "Volume, rebar tonnage and lap allowances",
        paragraphs: [
          "Concrete is measured net from the drawn dimensions in cubic yards or cubic metres, element by element. Where the drawings give a thickness range, a sloped surface or a thickened edge, we show the geometry we used rather than presenting a bare number you cannot check.",
          "Reinforcement is scheduled bar by bar where the details allow, then totalled in tons or tonnes by bar size. Laps, hooks and waste are stated as explicit allowances, not hidden inside the tonnage - so if your supplier or detailer works to a different convention, you can adjust one visible figure instead of unpicking the whole takeoff.",
        ],
      },
      {
        heading: "Formwork, finishes and the items between trades",
        paragraphs: [
          "Formwork is measured as contact area in square feet or square metres, split by element and by finish where the specification distinguishes fair-faced work from buried work. Edge forms, bulkheads and pour strips are listed separately, because they consume labour out of proportion to their area.",
          "Embedded plates, anchor bolts, sleeves and blockouts sit awkwardly between concrete, steel and MEP packages. We list what the structural drawings show and flag what they do not, so you can confirm supply-and-install responsibility before your bid goes in rather than after the pour is booked.",
        ],
        bullets: [
          "Formwork contact area by element and finish class",
          "Edge forms and construction joints measured by length",
          "Anchor bolts and embeds counted from details",
          "Finishes split - broom, trowel, exposed aggregate and sealing",
        ],
        callout: "State your lap and waste convention before we start, and the rebar tonnage will match how you actually buy steel.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive quantities structured for your pricing sheet - by element, pour sequence, floor or area as you prefer. Marked-up drawings and a short assumptions list show the geometry, allowances and document conflicts behind every total.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Concrete volume", "CY / m3, by element and strength", "Footings, slabs, walls, columns and beams separate"],
            ["Reinforcing bar", "Tons / tonnes, by bar size", "Laps and waste shown as stated allowances"],
            ["Mesh and fibre", "SF / m2 and sheets", "Where specified in slabs and toppings"],
            ["Formwork", "SF / m2 contact area", "By element type and finish requirement"],
            ["Joints and embeds", "LF / m and each", "Waterstops, joints, anchor bolts and sleeves"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "Structural drawings carry most of the answer, but specifications decide mixes, finishes and reinforcement conventions. Send both, and tell us if precast or post-tensioned elements sit in someone else's package so we can draw the line cleanly.",
        ],
        bullets: [
          "Structural plans, sections and reinforcement details (PDF)",
          "Concrete and reinforcing specification sections",
          "Geotechnical or foundation notes affecting footing sizes",
          "Addenda and clarifications issued so far",
          "Your bid deadline and how you want pours grouped",
        ],
      },
    ],
    faqs: [
      {
        q: "Is rebar measured bar by bar or by ratio?",
        a: "Bar by bar wherever the details allow, totalled in tons or tonnes by size. Where a detail is genuinely missing, we state the assumption used instead of applying a silent ratio.",
      },
      {
        q: "Do quantities include waste and overbreak?",
        a: "Net quantities are shown first, with waste, laps and overbreak allowances listed separately. You can then apply your own conventions without unpicking our numbers.",
      },
      {
        q: "Do you measure formwork as well as concrete?",
        a: "Yes. Formwork contact area is measured by element and finish, with edge forms and joints by length, because formwork labour is often the deciding cost in the package.",
      },
      {
        q: "Can you split quantities by pour or phase?",
        a: "Yes. Tell us your pour sequence or phasing and we will group volumes, tonnage and formwork to match, which also helps with ordering and scheduling after award.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the structural set, specification, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "Earthwork and Sitework Estimating", href: "/trades/earthwork-sitework-estimating/", note: "Excavation and grading quantities that precede the pour." },
      { label: "Masonry Estimating Services", href: "/trades/masonry-estimating/", note: "Block, brick and mortar measured course by course." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your structural drawings for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Concrete Estimating", href: "/trades/concrete-estimating/" },
    ],
  },
  {
    slug: "/trades/flooring-estimating/",
    title: "Flooring Estimating Services | Linden Estimating",
    description: "Flooring estimating services for tile, wood, vinyl and carpet areas, patterns, trims and waste, measured room by room. Fixed quote first.",
    eyebrow: "Trades - Flooring",
    h1: "Flooring Estimating Services",
    intro: [
      "Flooring estimating services measure every floor finish on your drawings room by room - tile, hardwood, vinyl, laminate, carpet and polished concrete - with patterns, borders and trims accounted for. You get areas you can price and order from, not one blended square footage for the whole building.",
      "We work remotely across the US, UK, Canada, Australia and Ireland, in square feet or square metres as your suppliers sell. Every job starts with a fixed written quote, and you apply your own material and installation rates.",
    ],
    sections: [
      {
        heading: "What our flooring estimating services include",
        paragraphs: [
          "Flooring looks simple until the finish schedule meets the floor plan. Room names change, finishes wrap into closets and thresholds, and a pattern border quietly doubles the cutting. We measure each finish where it actually falls, room by room, so transitions between materials land in the right places.",
          "The finish schedule, floor plans, reflected details and specification are read together. Where a room is scheduled for one finish and drawn with another, or a wet area has no waterproofing noted, we flag it instead of choosing quietly.",
        ],
        bullets: [
          "Tile, stone, wood, vinyl, laminate and carpet by room",
          "Pattern layouts, borders and feature areas measured separately",
          "Underlayment, backer board and membranes by area",
          "Base, transitions, thresholds and trims by length",
          "Stair treads, risers and landings counted where in scope",
          "Floor preparation and levelling areas noted from documents",
        ],
      },
      {
        heading: "Areas, patterns and honest waste allowances",
        paragraphs: [
          "Net area is only the starting point. Diagonal tile, herringbone wood and plank layouts with staggered joints all consume more material than a straight lay in a square room, and small cut-up rooms waste more than open floors. We show net area first, then state the waste basis for each finish so you can adjust it to your own ordering practice.",
          "Tile is also counted in pieces where module size matters, because a floor measured only in area can still leave you short of a feature tile or a border course. Grout, mortar and setting materials are listed by area so your supplier can convert them to bags and buckets against their own coverage rates.",
        ],
      },
      {
        heading: "Subfloor, preparation and scope boundaries",
        paragraphs: [
          "What sits under the finish decides whether the job runs smoothly. We list underlayment, cement backer, uncoupling and waterproofing membranes, and note where documents call for levelling compound, moisture mitigation or slab preparation - items that are easy to miss and expensive to absorb.",
          "Scope lines need agreeing before measuring: who supplies material, whether demolition and disposal of existing floors is yours, and whether base, wall tile and shower work sit in your package. We measure to the line you set and list the rest as exclusions for your bid.",
        ],
        bullets: [
          "Membranes and backer systems by area and type",
          "Levelling and moisture treatment areas flagged",
          "Demolition of existing finishes separated where in scope",
          "Wall tile and wet-area scope confirmed before measuring",
        ],
        callout: "Tell us your waste convention per finish, and order quantities will match how your crews actually cut material.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive a room-by-room quantity schedule ready for pricing and ordering, grouped by finish, floor or phase as you prefer. Marked-up plans show where each finish was measured, and assumptions cover pattern direction, waste basis and document conflicts.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Floor finishes", "SF / m2, by room and type", "Tile also counted in pieces where module matters"],
            ["Patterns and borders", "SF / m2 and LF / m", "Feature areas separated from field material"],
            ["Underlayment and membranes", "SF / m2, by type", "Backer, uncoupling and waterproofing listed"],
            ["Base and trims", "LF / m, by profile", "Transitions and thresholds counted by opening"],
            ["Waste allowance", "Stated per finish", "Shown separately from net area, adjustable"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "A finish schedule and scaled floor plans do most of the work. Add specification sections for setting materials and membranes, and tell us about pattern directions or material sizes already selected so waste allowances reflect the real layout.",
        ],
        bullets: [
          "Floor plans and finish schedule or finish plans (PDF)",
          "Specification sections for flooring and setting materials",
          "Tile sizes, plank dimensions and pattern directions if chosen",
          "Addenda and clarifications issued so far",
          "Your bid deadline and how you want rooms grouped",
        ],
      },
    ],
    faqs: [
      {
        q: "Is waste included in the quantities?",
        a: "Net area is shown first, with a stated waste allowance per finish based on layout and room shape. You can adjust that allowance to your own ordering practice without redoing the takeoff.",
      },
      {
        q: "Do you measure room by room or just total area?",
        a: "Room by room. Totals alone hide transitions, patterns and cut-up spaces, and they are no use for ordering or phasing. You still get finish totals rolled up for pricing.",
      },
      {
        q: "Are trims, base and transitions included?",
        a: "Yes, where they are in your scope. Base and trims are measured by length and profile, and transitions and thresholds are counted at each opening between finishes.",
      },
      {
        q: "Do you include floor preparation and levelling?",
        a: "We list preparation areas the documents call for - levelling, membranes, moisture treatment - and flag where the documents are silent, so you can qualify your bid rather than absorb the risk.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the plans, finish schedule, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "Drywall Estimating Services", href: "/trades/drywall-estimating/", note: "Board, studs and ceilings measured for interior packages." },
      { label: "Concrete Estimating Services", href: "/trades/concrete-estimating/", note: "Slabs and finishes measured from structural drawings." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your floor plans for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Flooring Estimating", href: "/trades/flooring-estimating/" },
    ],
  },
  {
    slug: "/trades/roofing-estimating/",
    title: "Roofing Estimating Services | Linden Estimating",
    description: "Roofing estimating services for roof areas in squares, pitch, flashing, underlayment and accessories, from your drawings. Fixed quote first.",
    eyebrow: "Trades - Roofing",
    h1: "Roofing Estimating Services",
    intro: [
      "Roofing estimating services measure the true sloped area of every roof plane on your drawings - in squares or square metres - together with underlayment, flashing, ventilation and accessories. You price from quantities that reflect pitch and complexity, not from a flat footprint guess.",
      "We work remotely for roofers and general contractors across the US, UK, Canada, Australia and Ireland. Every job starts with a fixed written quote, and you apply your own material, labour and equipment rates to a takeoff you can check plane by plane.",
    ],
    sections: [
      {
        heading: "What our roofing estimating services include",
        paragraphs: [
          "A roof is never one number. Planes at different pitches, hips and valleys, dormers, penetrations and edge conditions each carry different material and labour. We measure plane by plane from roof plans, elevations, sections and details, then roll the results up by roofing system so pricing stays clean.",
          "Shingle, metal, tile, slate and low-slope membrane systems are kept separate, with their own underlayment and accessory lists. Where the specification and the roof plan describe different build-ups, we flag the conflict instead of averaging the two.",
        ],
        bullets: [
          "Roof area by plane, pitch and system, in squares or m2",
          "Underlayment, ice and water shield, and vapour layers by area",
          "Ridge, hip, valley and eave lengths measured individually",
          "Flashing at walls, curbs, chimneys and penetrations counted",
          "Vents, boots, drains and accessories listed by type",
          "Gutters, downspouts and edge metal by length where in scope",
        ],
      },
      {
        heading: "Squares, pitch and why footprint area misleads",
        paragraphs: [
          "Roofing material is ordered by the square - one hundred square feet of sloped surface - or by the square metre, and slope is where quick estimates go wrong. A steep roof can carry far more surface than its footprint suggests. We calculate each plane from its drawn dimensions and stated pitch, and show the pitch used for every plane so you can verify it against the elevations.",
          "Waste follows complexity, not just area. Cut-up roofs with hips, valleys and dormers consume more shingles or panels than a simple gable. Net area is shown first with a stated waste basis per system, so you can align order quantities with how your crews actually work.",
        ],
      },
      {
        heading: "Flashing, accessories and tear-off scope",
        paragraphs: [
          "Leaks and callbacks usually start at details, and so do underpriced bids. Step flashing, counterflashing, valley metal, pipe boots, curb flashing and termination bars are counted or measured by length, not waved into a miscellaneous allowance. Penetrations are counted from the roof plan and checked against mechanical and plumbing drawings where available.",
          "On re-roofing work, tear-off scope changes everything: layers to remove, deck repair allowance, disposal and whether insulation is replaced. Tell us what the documents require and what you intend to include, and we will separate tear-off and deck quantities from new roofing so your bid qualifications are clear.",
        ],
        bullets: [
          "Flashing measured by length and counted at penetrations",
          "Ventilation - ridge vent, box vents and intake - by type",
          "Tear-off area and layers separated from new work",
          "Deck repair and insulation scope stated as allowances",
        ],
        callout: "Send elevations as well as the roof plan - pitch confirmed from two views keeps square counts honest.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive quantities by roof plane and system, ready for supplier quotes and crew pricing. A marked-up roof plan shows each plane measured, and the assumptions list records pitches, waste basis, tear-off scope and any detail the documents left unresolved.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Roof covering", "Squares / m2, by plane and pitch", "Shingle, metal, tile or membrane kept separate"],
            ["Underlayment layers", "Squares / m2, by type", "Felt, synthetic, ice shield and vapour layers"],
            ["Ridge, hip and valley", "LF / m, each condition", "Cap, flashing and valley metal by length"],
            ["Flashing and penetrations", "LF / m and each", "Walls, curbs, chimneys, vents and boots"],
            ["Edge metal and drainage", "LF / m", "Drip edge, gutters and downspouts where in scope"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "A roof plan with pitches, plus elevations and details, lets us measure with confidence. For re-roofing, add whatever you know about existing layers and deck condition, and tell us which accessories and metals sit in your package.",
        ],
        bullets: [
          "Roof plan with pitches, elevations and sections (PDF)",
          "Roofing specification and detail sheets",
          "Existing roof information for tear-off and re-roof work",
          "Addenda and clarifications issued so far",
          "Your bid deadline and preferred grouping by building or phase",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you measure from drawings or satellite imagery?",
        a: "From your drawings, plane by plane, using stated pitches checked against elevations. That gives quantities tied to the bid documents, including underlayment, flashing and accessories imagery cannot see.",
      },
      {
        q: "How is waste handled on cut-up roofs?",
        a: "Net sloped area is shown first, then a stated waste basis per system reflecting hips, valleys and dormers. You can adjust it to your own ordering practice without redoing the measure.",
      },
      {
        q: "Are flashing and accessories really counted?",
        a: "Yes. Valley and ridge lengths are measured, flashing is taken by length and at each penetration, and vents, boots and drains are counted by type from the roof plan.",
      },
      {
        q: "Can you separate tear-off from new roofing?",
        a: "Yes. Tear-off area, layers and deck allowances are listed apart from new covering quantities, so disposal and repair risk stay visible in your bid.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the roof plan, elevations, specification, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "Framing Estimating Services", href: "/trades/framing-lumber-estimating/", note: "Roof framing and lumber measured member by member." },
      { label: "Masonry Estimating Services", href: "/trades/masonry-estimating/", note: "Chimneys and parapets measured with the walling." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your roof drawings for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Roofing Estimating", href: "/trades/roofing-estimating/" },
    ],
  },
  {
    slug: "/trades/framing-lumber-estimating/",
    title: "Framing Estimating Services | Linden Estimating",
    description: "Framing estimating services for lumber by board foot and piece, sheathing, trusses and hardware, measured from your plans. Fixed quote first.",
    eyebrow: "Trades - Framing and Lumber",
    h1: "Framing Estimating Services",
    intro: [
      "Framing estimating services turn your structural and architectural plans into a lumber list you can order and price from - studs, plates, joists, rafters and beams counted by size and length, with sheathing and hardware alongside. No rule-of-thumb board feet per square foot, and no guessing at waste.",
      "We work remotely for framers and builders across the US, UK, Canada, Australia and Ireland, in board feet and pieces or in metric sizes and cubic volume. Every job starts with a fixed written quote, and you apply your own material and labour rates.",
    ],
    sections: [
      {
        heading: "What our framing estimating services include",
        paragraphs: [
          "Wood framing is measured member by member from floor plans, wall sections, framing plans and details. Walls, floors and roofs are taken off separately, because they use different sizes, different spacing and often different crews - and because a lumber package priced as one lump cannot be checked against a supplier quote.",
          "Where the structural drawings specify engineered lumber, steel connectors or hold-downs, those items are listed on their own lines rather than folded into dimensional lumber totals. If a header size or joist spacing is missing, we flag it and state the assumption used.",
        ],
        bullets: [
          "Studs, plates, headers and blocking by size and length",
          "Floor and ceiling joists, rim board and beams by size",
          "Rafters, ridge, collar ties and roof framing members",
          "Wall, floor and roof sheathing by sheet and area",
          "Trusses counted by type where truss layouts are provided",
          "Hangers, straps, hold-downs and hardware counted",
        ],
      },
      {
        heading: "Board feet, piece counts and cut lengths",
        paragraphs: [
          "Lumber is priced two ways at once - by the piece at the yard and by board foot or cubic volume in the estimate - so we give you both. Each size is listed with piece counts at practical stock lengths, and board foot totals roll up per floor or building section for quick comparison against supplier quotes.",
          "Cutting waste is stated, not hidden. Wall plates, blocking and short cripples can often come from offcuts, while long joists and rafters cannot. We show net member lengths first, then the stock-length basis we used, so you can align the list with how your supplier actually sells and how your crew actually cuts.",
        ],
      },
      {
        heading: "Sheathing, trusses and engineered items",
        paragraphs: [
          "Sheathing is measured by area and converted to sheets by thickness and grade, with wall, floor and roof panels kept separate because specifications usually differ. Openings are handled on a stated basis, since cutting around windows and doors rarely returns full sheets to the pile.",
          "Trusses are counted by type and span from truss layouts where provided, with bracing and hardware noted. Engineered beams, LVL, I-joists and glulam are listed individually with sizes and lengths, so the high-value items in the package can be quoted precisely instead of estimated by volume.",
        ],
        bullets: [
          "Sheathing sheets by thickness, grade and location",
          "Truss count by type, span and pitch",
          "Engineered lumber listed piece by piece",
          "Connectors and hold-downs counted from details",
        ],
        callout: "Tell us your preferred stock lengths, and the lumber list will arrive ready to send to your yard.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive a lumber list structured for ordering and pricing - by size, length and location - plus sheathing, truss and hardware schedules. Marked-up plans and an assumptions list show spacing, stock-length basis and every detail the drawings left open.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Dimensional lumber", "Pieces by size and length, plus BF / m3", "Walls, floors and roofs listed separately"],
            ["Engineered lumber", "Pieces, by type and size", "LVL, I-joists, glulam and beams itemised"],
            ["Sheathing", "Sheets and SF / m2", "By thickness and grade, per surface"],
            ["Trusses", "Each, by type and span", "From truss layouts where provided"],
            ["Hardware", "Each, by type", "Hangers, straps, hold-downs and connectors"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "Architectural plans show the walls, structural drawings size the members - we need both. Add truss layouts and connector schedules if you have them, and tell us your stock-length preferences and whether treated lumber areas are in your scope.",
        ],
        bullets: [
          "Architectural floor plans, elevations and sections (PDF)",
          "Structural framing plans and details",
          "Truss layouts and hardware schedules if available",
          "Addenda and clarifications issued so far",
          "Your bid deadline and preferred stock lengths",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you give board feet or a piece list?",
        a: "Both. Pieces by size and stock length for ordering, with board foot or cubic volume totals for pricing and supplier comparison. Neither figure is useful on its own.",
      },
      {
        q: "How is cutting waste handled?",
        a: "Net member lengths are shown first, then the stock-length basis used to convert them to order quantities. You can adjust that basis to your supplier and crew without redoing the takeoff.",
      },
      {
        q: "Are trusses and engineered lumber included?",
        a: "Yes. Trusses are counted by type and span from layouts, and engineered beams and joists are listed piece by piece with sizes, separate from dimensional lumber.",
      },
      {
        q: "Can quantities be split by floor or building?",
        a: "Yes. Tell us how you order and build - by floor, unit type, building or phase - and the lumber list will be grouped that way from the start.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the architectural and structural sets, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "Roofing Estimating Services", href: "/trades/roofing-estimating/", note: "Roof coverings measured plane by plane in squares." },
      { label: "Drywall Estimating Services", href: "/trades/drywall-estimating/", note: "Interior board and stud work measured after framing." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your framing plans for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Framing Estimating", href: "/trades/framing-lumber-estimating/" },
    ],
  },
  {
    slug: "/trades/mep-estimating/",
    title: "MEP Estimating Services | Linden Estimating",
    description: "MEP estimating for mechanical, electrical and plumbing systems measured together, with scope lines and exclusions clear. Fixed quote first.",
    eyebrow: "Trades - MEP",
    h1: "MEP Estimating Services",
    intro: [
      "MEP estimating measures the mechanical, electrical and plumbing systems on a project as one coordinated package, so the gaps and overlaps between trades surface before your bid goes in. Each system is quantified in its own proper units, and the scope lines between them are written down, not assumed.",
      "We work remotely for contractors and subcontractors across the US, UK, Canada, Australia and Ireland, in imperial or metric units to match the project. Every job starts with a fixed written quote, and you price the quantities with your own rates and supplier quotes.",
    ],
    sections: [
      {
        heading: "What our MEP estimating includes",
        paragraphs: [
          "Mechanical, electrical and plumbing packages fail at the seams: a pump with no power, a fan coil with no condensate drain, controls that nobody owns. Measuring the three systems together, from the full drawing set, is how those seams get found while they are still cheap to fix - in a clarification, not on site.",
          "You still receive quantities separated by trade and system, because that is how the work is bought and built. The difference is that one pair of eyes has read all three sets, so conflicts between them are flagged in one consistent list instead of three partial ones.",
        ],
        bullets: [
          "HVAC ductwork, piping and equipment by system",
          "Plumbing pipe, fittings and fixtures by system",
          "Electrical devices, conduit, wire and distribution equipment",
          "Fire protection and low-voltage scope as agreed in writing",
          "Controls and power connections traced between trades",
          "Exclusions and clarifications listed per system",
        ],
      },
      {
        heading: "Each system measured in its own units",
        paragraphs: [
          "Ductwork is quantified by weight and surface area with fittings counted, piping by length per size and material with valves and fittings listed, and electrical work by device counts, conduit and wire lengths, and scheduled distribution equipment. Forcing all three into one unit would produce a tidy spreadsheet and a useless estimate.",
          "Equipment across all systems is reconciled from schedules against plan locations. A scheduled air handler with no duct connection drawn, or a panel feeding loads that never appear, becomes a written question for your bid rather than a surprise during procurement.",
        ],
      },
      {
        heading: "Scope lines, exclusions and coordination notes",
        paragraphs: [
          "Before measuring starts, we agree where each package begins and ends: who provides controls, starters and disconnects, whether fire protection and low-voltage systems are included, and where underground utilities hand over to building services. Those decisions are recorded and the takeoff follows them exactly.",
          "Coordination observations come with the quantities - congested ceiling zones, riser space that looks tight, plant access that deserves a question. We are not redesigning your project, but a takeoff that notices nothing beyond its own lines is only doing half its job.",
        ],
        bullets: [
          "Trade scope matrix agreed before measuring begins",
          "Power and controls responsibilities traced per equipment item",
          "Document conflicts listed with drawing references",
          "Exclusions drafted ready to drop into your bid",
        ],
        callout: "One scope matrix agreed up front prevents three trades each assuming another one priced the controls.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive trade-separated quantity schedules in a consistent format, marked-up drawings per system, and a single assumptions and clarifications list covering the whole MEP package. Grouping by floor, area, system or phase follows how you intend to price and procure.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Ductwork and fittings", "lb / kg, SF / m2, fittings each", "By size, gauge and air system"],
            ["Mechanical and plumbing piping", "LF / m by size, valves each", "Each fluid system kept separate"],
            ["Fixtures and devices", "Each, by type", "Schedules reconciled against plans"],
            ["Conduit, wire and containment", "LF / m by size and type", "Routes as drawn, assumptions stated"],
            ["Equipment and distribution", "Each, from schedules", "Capacities and ratings as documented"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "Send the mechanical, electrical and plumbing sets together, even if you only bid one of them - the neighbouring drawings are where scope gaps hide. Tell us which packages are yours and where the boundaries sit with other contractors.",
        ],
        bullets: [
          "Mechanical, electrical and plumbing plans and risers (PDF)",
          "Equipment, fixture and panel schedules with specifications",
          "Controls scope, fire protection and low-voltage boundaries",
          "Addenda and clarifications issued so far",
          "Your bid deadline and how you want systems grouped",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I order MEP estimating for just one trade?",
        a: "Yes. Single-trade HVAC, plumbing and electrical takeoffs are available on their own. The combined MEP route simply adds the cross-checking between systems that catches scope gaps.",
      },
      {
        q: "Are fire protection and low-voltage systems included?",
        a: "Only where agreed in writing before measuring. Both often sit with specialists, so we confirm the boundary first and list anything outside your package as an exclusion or clarification.",
      },
      {
        q: "How are quantities grouped for pricing?",
        a: "By trade and system first, then by floor, area or phase as you prefer. The format stays consistent across systems so your pricing sheet can treat them uniformly.",
      },
      {
        q: "What happens when the three drawing sets disagree?",
        a: "Every conflict is listed with drawing references and measured on a stated basis, so you can raise clarifications or qualify your bid before prices are compared.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the MEP drawing sets, specifications, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "HVAC Estimating Services", href: "/trades/hvac-estimating/", note: "Ductwork by weight, piping and equipment measured." },
      { label: "Electrical Estimating Services", href: "/trades/electrical-estimating/", note: "Devices, conduit, wire and panels for your bid." },
      { label: "Plumbing Estimating Services", href: "/trades/plumbing-estimating/", note: "Pipe, fittings and fixtures measured system by system." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "MEP Estimating", href: "/trades/mep-estimating/" },
    ],
  },
  {
    slug: "/trades/earthwork-sitework-estimating/",
    title: "Sitework Estimating Services | Linden Estimating",
    description: "Sitework estimating services for cut and fill volumes, trenching, grading and site utilities from civil drawings. Fixed quote first.",
    eyebrow: "Trades - Earthwork and Sitework",
    h1: "Sitework Estimating Services",
    intro: [
      "Sitework estimating services measure the earthwork and civil quantities on your site drawings - cut and fill volumes, trench excavation, grading areas and site utilities - so you can price plant, trucking and materials from numbers tied to the grading plan. Assumptions about topsoil, swell and unsuitable material are stated, never buried.",
      "We work remotely for site contractors and builders across the US, UK, Canada, Australia and Ireland, in cubic yards or cubic metres as your market works. Every job starts with a fixed written quote, and you apply your own plant, labour and haul rates.",
    ],
    sections: [
      {
        heading: "What our sitework estimating services include",
        paragraphs: [
          "Earthwork quantities live or die on surfaces: existing ground, proposed grading, topsoil strip and the formation levels under slabs, roads and landscaping. We build the takeoff from the civil grading plan, sections, details and geotechnical information, and we show which surfaces each volume was measured between.",
          "Bulk earthworks, trench excavation and fine grading are kept apart, because they use different plant and different production rates. Site utilities - water, sewer, storm and duct banks - are measured by length, depth band and structure count where they sit in your scope.",
        ],
        bullets: [
          "Topsoil strip and respread volumes by area and depth",
          "Bulk cut and fill between existing and proposed surfaces",
          "Foundation and trench excavation by element and depth",
          "Backfill, compaction and imported fill quantities",
          "Grading and proof-rolling areas for slabs, roads and landscape",
          "Site utility pipe by length and size, structures counted",
        ],
      },
      {
        heading: "Cut, fill and the balance between them",
        paragraphs: [
          "Cut and fill are reported separately, then balanced, so you can see whether the site generates spoil to haul away or needs material brought in. A single net figure hides that decision - and trucking is usually where the money is. Volumes are given in bank measure with swell and compaction factors stated explicitly, ready for you to convert to loose truck volumes using your own factors.",
          "Where grading information is thin - spot levels instead of contours, or sections that stop short of the boundary - we say so and describe the surface we assumed. Earthwork risk cannot be removed from a desk, but it can be made visible enough to price or qualify.",
        ],
      },
      {
        heading: "Trenches, utilities and ground risk allowances",
        paragraphs: [
          "Trench excavation is measured by length, width and depth band for each utility run, with bedding, surround and backfill quantities alongside pipe lengths. Manholes, catch basins, valves and hydrants are counted from the utility plan and checked against details, because structures are bought by the each, not by the metre.",
          "Rock, contaminated soil, groundwater and unsuitable material cannot be measured from drawings - they can only be allowed for. We list what the geotechnical report actually says and separate those allowances from measured quantities, so your bid shows a deliberate provision instead of an accidental one.",
        ],
        bullets: [
          "Trench volumes by utility, size and depth band",
          "Bedding, surround and backfill by volume",
          "Structures counted - manholes, basins, valves, hydrants",
          "Rock and unsuitable allowances separated from measured work",
        ],
        callout: "Send the geotechnical report with the grading plan - topsoil depth and soil type change every volume on the job.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive earthwork quantities structured for pricing plant and trucking - by area, phase or operation as you prefer - with a surface basis note for every volume. Marked-up grading plans and an assumptions list cover topsoil, swell factors, trench widths and ground information gaps.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Topsoil strip and respread", "CY / m3 and SF / m2", "Depth as documented or stated as assumed"],
            ["Bulk cut and fill", "CY / m3, bank measure", "Reported separately, then balanced for haul decisions"],
            ["Trench excavation", "CY / m3 by depth band", "Per utility run, with bedding and backfill volumes"],
            ["Imported fill and aggregate base", "CY / m3 and tons / tonnes", "Under slabs, roads and hardstanding by area"],
            ["Site utilities and structures", "LF / m and each", "Pipe by size, manholes and basins counted"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "The grading plan is the heart of an earthwork takeoff, but existing survey, sections and the geotechnical report decide how much confidence the volumes deserve. Send all of it, and tell us where your scope hands over to the building contractor.",
        ],
        bullets: [
          "Civil grading plan, existing survey and site sections (PDF)",
          "Utility plans and structure details if in your scope",
          "Geotechnical report with topsoil and soil information",
          "Addenda and clarifications issued so far",
          "Your bid deadline and how you phase the site works",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you report cut and fill separately or as a net figure?",
        a: "Separately first, then balanced. You need to see spoil out and fill in as distinct operations to price trucking, even when the site nearly balances on paper.",
      },
      {
        q: "Are volumes bank, loose or compacted measure?",
        a: "Bank measure as the base, with swell and compaction factors stated so you can convert to loose truck volumes or compacted fill using your own factors for local soils.",
      },
      {
        q: "Can you measure site utilities as well as earthwork?",
        a: "Yes, where they are in your scope. Pipe is measured by length and size, trenches by depth band, and manholes, basins and valves are counted from the utility plan.",
      },
      {
        q: "What if there is no geotechnical report?",
        a: "We measure on stated assumptions for topsoil depth and material type, and list ground risk items separately so you can qualify your bid instead of absorbing unknown conditions silently.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the civil set, survey, geotechnical report, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "Concrete Estimating Services", href: "/trades/concrete-estimating/", note: "Foundations and slabs that follow the earthworks." },
      { label: "Plumbing Estimating Services", href: "/trades/plumbing-estimating/", note: "Building drainage where site utilities hand over." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your civil drawings for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Earthwork and Sitework Estimating", href: "/trades/earthwork-sitework-estimating/" },
    ],
  },
  {
    slug: "/trades/masonry-estimating/",
    title: "Masonry Estimating Services | Linden Estimating",
    description: "Masonry estimating services for brick and block units, mortar, reinforcement and accessories, measured wall by wall. Fixed quote first.",
    eyebrow: "Trades - Masonry",
    h1: "Masonry Estimating Services",
    intro: [
      "Masonry estimating services measure brick, block and stone walling on your drawings wall by wall - units counted, mortar and grout quantified, reinforcement and accessories listed. You price from quantities that reflect wall thickness, openings and bond patterns, not from a single wall area multiplied by hope.",
      "We work remotely for masonry contractors and builders across the US, UK, Canada, Australia and Ireland, in imperial or metric units and unit sizes to match your market. Every job starts with a fixed written quote, and you apply your own material and labour rates.",
    ],
    sections: [
      {
        heading: "What our masonry estimating services include",
        paragraphs: [
          "Masonry takeoff starts with wall types: each thickness, material and finish is measured separately, because a single-skin block partition and a reinforced cavity wall share almost nothing in cost. Elevations, floor plans, wall sections and details are read together so heights, openings and special courses land correctly.",
          "Openings are deducted on a stated basis and lintels, sills and soldier or header courses are listed where the details show them. Where a wall type changes mid-elevation or a detail contradicts the elevation, we flag it rather than smoothing it over.",
        ],
        bullets: [
          "Brick, block and stone units by type, size and wall",
          "Mortar and grout quantities by wall type",
          "Horizontal and vertical reinforcement by size and length",
          "Wall ties, anchors and movement joint materials counted",
          "Lintels, sills and special shapes listed individually",
          "Flashing, weeps and damp-proof courses by length",
        ],
      },
      {
        heading: "Units counted, mortar and grout quantified",
        paragraphs: [
          "Units are counted from net wall area using the actual unit size and joint thickness in your market, then totalled by type so supplier quotes line up with the takeoff. Waste and cutting allowances are stated separately per material - face brick, common block and cut stone do not waste at the same rate, and your order quantities should not pretend they do.",
          "Mortar is quantified by volume per wall type, and grout is calculated for reinforced cells where the structural details require it. That separation matters: grouted reinforced blockwork carries material and labour that a plain partition wall never sees, and blending the two understates both.",
        ],
      },
      {
        heading: "Reinforcement, accessories and cavity details",
        paragraphs: [
          "Joint reinforcement, vertical bars, bond beams and dowels are measured from structural details by size and length, with laps stated. Cavity insulation, air barriers and through-wall flashing are measured by area or length where they sit in your scope, and listed as exclusions where another trade owns them.",
          "Scaffolding, hoisting and access are your call, but wall heights and areas from the takeoff give you the basis to price them. Tell us about phasing, high walls or work over existing roofs, and quantities will be grouped so access costs can be applied where they actually occur.",
        ],
        bullets: [
          "Reinforcement by bar size, with lap basis stated",
          "Cavity insulation and barriers by area where in scope",
          "Movement joints and sealants by length",
          "Wall heights and areas grouped for access pricing",
        ],
        callout: "Confirm unit sizes and joint thickness for your market, and counts will match the pallets your supplier delivers.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive a wall-by-wall quantity schedule rolled up by material and wall type, ready for supplier quotes and crew pricing. Marked-up elevations and plans show what was measured, and assumptions cover opening deductions, waste basis and document conflicts.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Brick, block and stone units", "Each, by type and size", "Net count with waste stated separately"],
            ["Mortar and grout", "CY / m3, by wall type", "Grout for reinforced cells shown apart"],
            ["Reinforcement", "LF / m and tons / tonnes", "Joint, vertical and bond beam steel by size"],
            ["Wall area", "SF / m2, by wall type", "Openings deducted on a stated basis"],
            ["Accessories", "Each and LF / m", "Ties, anchors, lintels, flashing and joints"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "Elevations and wall sections carry the heights and details; floor plans carry the lengths. Send both with the masonry specification, and tell us which accessories - insulation, flashing, lintels - sit inside your package.",
        ],
        bullets: [
          "Floor plans, elevations and wall sections (PDF)",
          "Masonry and reinforcement specification sections",
          "Unit sizes, colours and special shapes if selected",
          "Addenda and clarifications issued so far",
          "Your bid deadline and how you phase the walling",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you count units or just measure wall area?",
        a: "Both. Wall area by type for labour pricing, and unit counts by size for ordering, calculated from your market's unit dimensions and joint thickness with waste stated separately.",
      },
      {
        q: "Is mortar and grout included in the quantities?",
        a: "Yes. Mortar volume is given per wall type, and grout for reinforced cells is calculated separately from structural details so reinforced work is not underpriced.",
      },
      {
        q: "How are openings handled?",
        a: "Deducted on a stated basis, with lintels, sills and special courses around openings listed individually. Small openings that still need cutting and making good are noted rather than ignored.",
      },
      {
        q: "Are insulation and flashing in your takeoff?",
        a: "Where they are in your scope, yes - measured by area and length. Where another trade owns them, they appear as exclusions so your bid boundary is explicit.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the plans, elevations, specification, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "Concrete Estimating Services", href: "/trades/concrete-estimating/", note: "Foundations and bond beams measured with the structure." },
      { label: "Steel Estimating", href: "/trades/steel-metals-estimating/", note: "Lintels, angles and shelf steel quantified by weight." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your masonry drawings for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Masonry Estimating", href: "/trades/masonry-estimating/" },
    ],
  },
  {
    slug: "/trades/steel-metals-estimating/",
    title: "Steel Estimating Services | Linden Estimating",
    description: "Steel estimating for structural tonnage, connections, deck, miscellaneous metals and finishes from your drawings. Fixed quote first.",
    eyebrow: "Trades - Steel and Metals",
    h1: "Steel Estimating Services",
    intro: [
      "Steel estimating measures the structural and miscellaneous steel on your drawings member by member - tonnage by section, connections counted, deck and grating by area. You get quantities a fabricator can quote against and an erector can plan from, instead of a single tonnage guess for the whole frame.",
      "We work remotely for fabricators, erectors and contractors across the US, UK, Canada, Australia and Ireland, in tons or tonnes and imperial or metric sections. Every job starts with a fixed written quote, and you apply your own fabrication, supply and erection rates.",
    ],
    sections: [
      {
        heading: "What our steel estimating includes",
        paragraphs: [
          "A steel takeoff is built from framing plans, elevations, sections and connection details, member by member. Columns, beams, bracing, joists and trusses are listed by designation and length, then totalled into tonnage - so the number at the bottom can always be traced back to pieces on the drawings.",
          "Miscellaneous metals are where steel packages quietly grow: stairs, rails, lintels, embeds, angles and plates scattered across architectural and structural sets. We hunt those items through both sets and list them separately from the main frame, because they fabricate and erect at very different rates per ton.",
        ],
        bullets: [
          "Columns, beams and bracing by section and length",
          "Bar joists and trusses counted by type and span",
          "Base plates, cap plates, stiffeners and connection material",
          "Metal deck and grating by area, gauge and profile",
          "Stairs, rails, lintels and miscellaneous metals itemised",
          "Anchor bolts and embedded items counted from details",
        ],
      },
      {
        heading: "Tonnage built from members, connections counted",
        paragraphs: [
          "Tonnage is calculated from actual member lengths and section weights, grouped by element type, with connection material shown as its own line. That structure lets a fabricator see main steel versus connection steel at a glance, and lets you test what happens to the price if connection assumptions change.",
          "Connections are counted by type where details allow - shear tabs, moment connections, bracing gussets, base plate assemblies - with bolts listed by size. Where the drawings leave connection design to the fabricator, we state the allowance basis used instead of pretending the details exist.",
        ],
      },
      {
        heading: "Deck, finishes and erection boundaries",
        paragraphs: [
          "Metal deck is measured by area per profile and gauge, with openings and edge conditions noted, and shear studs counted where composite action is specified. Grating, checker plate and stair treads are listed by area or piece so they are not lost inside a tonnage rate.",
          "Finishes change steel pricing as surely as weight does. Primer, galvanizing, intumescent fireproofing and shop versus field painting are listed by area or tonnage basis as the specification requires. Tell us whether your scope is supply only, supply and erect, or erection only, and quantities will be grouped to match.",
        ],
        bullets: [
          "Deck area by profile, gauge and finish",
          "Shear studs counted from composite details",
          "Galvanizing and fireproofing quantities stated by basis",
          "Supply, fabrication and erection scope grouped as agreed",
        ],
        callout: "State whether connections are detailed or delegated, and the allowance basis will match how your fabricator prices.",
      },
      {
        heading: "What you receive",
        paragraphs: [
          "You receive a member schedule with tonnage roll-ups by element, a connection count, and separate lists for deck, miscellaneous metals and finishes. Marked-up framing plans and an assumptions list show length basis, connection allowances and every detail the documents left to the fabricator.",
        ],
        table: {
          head: ["Deliverable", "Measured in", "Notes"],
          rows: [
            ["Main frame steel", "Tons / tonnes, by section", "Columns, beams and bracing from member lengths"],
            ["Connection material", "Tons / tonnes and each", "Plates, angles, gussets and bolts by type"],
            ["Joists and trusses", "Each, by type and span", "Bridging and accessories noted"],
            ["Metal deck and grating", "SF / m2, by profile and gauge", "Openings and shear studs listed"],
            ["Miscellaneous metals", "Each and LF / m", "Stairs, rails, lintels, embeds and angles"],
          ],
        },
      },
      {
        heading: "What to send us",
        paragraphs: [
          "Structural framing plans and details carry the frame; architectural drawings hide the miscellaneous metals. Send both with the steel specification, and tell us your scope boundary - supply, fabrication, erection or all three.",
        ],
        bullets: [
          "Structural framing plans, elevations and sections (PDF)",
          "Connection details and steel specification",
          "Architectural drawings for stairs, rails and misc metals",
          "Addenda and clarifications issued so far",
          "Your bid deadline and supply-versus-erect scope",
        ],
      },
    ],
    faqs: [
      {
        q: "Is tonnage calculated from members or estimated by area?",
        a: "From members. Every column, beam and brace is listed by section and length, and tonnage rolls up from those pieces, so the total can be checked and repriced if sections change.",
      },
      {
        q: "Are connections and bolts included?",
        a: "Yes. Connection material is shown as its own tonnage line, connections are counted by type where detailed, and bolts are listed by size. Delegated connection design is handled on a stated allowance basis.",
      },
      {
        q: "Do you include miscellaneous metals?",
        a: "Yes, listed separately from the main frame. Stairs, rails, lintels, embeds and angles are hunted through structural and architectural sets because they price very differently per ton.",
      },
      {
        q: "Can quantities split supply from erection?",
        a: "Yes. Tell us your scope - supply only, supply and erect, or erection only - and member, connection and deck quantities will be grouped so each part can be priced cleanly.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the structural set, specification, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works across all trades." },
      { label: "Concrete Estimating Services", href: "/trades/concrete-estimating/", note: "Embeds and anchor bolts coordinated with the concrete." },
      { label: "Masonry Estimating Services", href: "/trades/masonry-estimating/", note: "Shelf angles and lintels measured with the walling." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your structural drawings for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Steel Estimating", href: "/trades/steel-metals-estimating/" },
    ],
  },
];
