import type { PageContent } from "./types";

export const p4aPages: PageContent[] = [
  {
    slug: "/trades/mechanical-estimating/",
    title: "Mechanical Estimating Services | Linden Estimating",
    description:
      "Mechanical estimating services and piping estimating for contractors in the US, UK, Canada, Australia and Ireland, measured from your drawings.",
    eyebrow: "Mechanical and piping",
    h1: "Mechanical estimating services for pipework and plant",
    intro: [
      "Our mechanical estimating services measure pipework, plant and mechanical equipment from your drawings so your bid rests on counted lengths, sizes and fittings rather than a rate per square foot guessed from the last job. Mechanical estimating covers the systems between the equipment schedules and the risers, where small misses multiply across every floor.",
      "We support mechanical contractors and general contractors across the United States, United Kingdom, Canada, Australia and Ireland. Send the mechanical drawings, specifications and equipment schedules, and we return an editable takeoff and priced basis with assumptions stated plainly for your review.",
    ],
    sections: [
      {
        heading: "What our mechanical estimating services measure",
        paragraphs: [
          "Piping estimating services live or die on detail: a run is not just a length, it is diameter, material, joint type, insulation and support spacing. We separate those attributes line by line, so a change from copper to press-fit steel, or a thicker insulation spec, reprices cleanly instead of forcing a rebuild.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Pipework by system", "Linear length by diameter, material and service, per floor or zone"],
            ["Fittings and valves", "Counted each, by type, size and pressure rating"],
            ["Plant and equipment", "Each item from schedules - pumps, boilers, chillers, tanks, heat exchangers"],
            ["Insulation and cladding", "Length or area by pipe size and insulation thickness"],
            ["Supports and hangers", "Counted or allowed by spacing, stated in the assumptions"],
            ["Testing and commissioning support", "Listed as separate lines where the specification calls for them"],
          ],
        },
      },
      {
        heading: "Pipework estimating that follows the schematic and the plan",
        paragraphs: [
          "Mechanical drawings tell two stories at once. Schematics show how systems connect, floor plans show where they actually run, and the two do not always agree. Our pipework estimating reconciles both, tracing each system from plant room to terminal unit and flagging routes that are drawn on one sheet and missing on the other.",
          "Vertical runs, riser drops and plant room congestion get explicit lines rather than being absorbed into a horizontal length. That matters on multi-storey work, where risers and headers carry a real share of the material and labour.",
        ],
      },
      {
        heading: "How a mechanical takeoff is built and checked",
        paragraphs: [
          "We start with the equipment schedules and specification sections, then measure distribution system by system - heating, chilled water, domestic water, drainage above ground, gas and specialist services where they fall in your scope. Each system is subtotalled separately, so you can see what drives the price and where a value-engineering option would actually save money.",
          "Counts are cross-checked against schedules, valve charts and terminal unit layouts. Anything the documents leave ambiguous, such as support types or insulation finishes in exposed areas, is written into an assumptions log instead of being silently decided for you.",
        ],
      },
      {
        heading: "What to send for a mechanical estimate",
        bullets: [
          "Mechanical floor plans, schematics and plant room layouts",
          "Equipment schedules and the relevant specification sections",
          "Scope split - what your team installs versus what others supply",
          "Preferred suppliers or quotes for major plant, if you have them",
          "Bid deadline, project location and the format you must return",
        ],
        paragraphs: [
          "If the design is still developing, send what exists and tell us the stage. A budget-stage mechanical estimate can still be structured by system, with allowances clearly labelled where sizes are not yet fixed.",
        ],
      },
      {
        heading: "What drives the fee for mechanical estimating",
        paragraphs: [
          "Our fee depends on the number of systems, drawing count, building size and how complete the schedules are, not on your project value. A single-system pipework takeoff for a small commercial unit is a different job from a full plant and distribution estimate for a hospital or data centre.",
          "Send the documents through the quote page and we reply with a fixed fee for the estimating work before anything starts. You keep full control of labour rates, markups and margin in the editable files we return.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you cover HVAC ductwork as well as pipework?",
        a: "Yes, ductwork can be included in the same commission or measured under our HVAC estimating service. Tell us the split you want so nothing is double-counted between mechanical and HVAC scope.",
      },
      {
        q: "Can you price from our supplier quotes for plant?",
        a: "Yes. Send quotes for boilers, chillers, pumps or packaged plant and we build them into the estimate as identified lines, separate from measured distribution pipework.",
      },
      {
        q: "What if pipe sizes are not shown on every run?",
        a: "We measure what is sized, list unsized runs in the assumptions log and flag them for clarification. Where a schematic implies a size, we state that reading openly so your engineer can confirm it.",
      },
      {
        q: "Do you include insulation, supports and valves?",
        a: "Yes, when they are in your scope. Insulation is measured by size and thickness, valves are counted each, and supports are counted or allowed by spacing with the basis stated.",
      },
      {
        q: "Which units and currencies do you work in?",
        a: "Imperial or metric, matched to the project country, with pricing structured in USD, GBP, EUR, CAD or AUD as your bid requires.",
      },
    ],
    related: [
      { label: "MEP estimating", href: "/trades/mep-estimating/", note: "Mechanical, electrical and plumbing measured together." },
      { label: "HVAC estimating", href: "/trades/hvac-estimating/", note: "Ductwork, plant and airside quantities." },
      { label: "Plumbing estimating", href: "/trades/plumbing-estimating/", note: "Sanitary, water and drainage pipework." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a fixed estimating fee." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Mechanical estimating", href: "/trades/mechanical-estimating/" },
    ],
  },
  {
    slug: "/trades/millwork-joinery-estimating/",
    title: "Millwork Estimating Services | Linden Estimating",
    description:
      "Millwork estimating services and joinery takeoff for custom cabinetry, panels and counters in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Millwork and joinery",
    h1: "Millwork estimating services for custom joinery packages",
    intro: [
      "Our millwork estimating services measure custom cabinetry, wall panels, counters, reception desks and architectural woodwork from elevation and detail drawings, item by item. Millwork estimating is where a single missed detail - a stone top, a concealed hinge run, a veneer match - can quietly erase the margin on a package.",
      "We work for millwork shops, joinery contractors and general contractors in the United States, United Kingdom, Canada, Australia and Ireland. You receive quantities by item and material, structured so your shop can price fabrication, finishing and installation separately.",
    ],
    sections: [
      {
        heading: "What our millwork estimating services include",
        paragraphs: [
          "A joinery takeoff has to respect how the work is made. We break each unit into carcass, fronts, hardware, finish and top, because those elements come from different materials, different benches and sometimes different suppliers. Lumping a run of casework into one linear rate hides exactly the information a shop needs.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Base, wall and tall cabinets", "Each unit or linear length by type, depth and construction"],
            ["Countertops and worktops", "Area or length by material, thickness and edge profile"],
            ["Wall and ceiling panels", "Area by material, veneer or laminate, including backing"],
            ["Doors, drawers and fronts", "Counted each, by size, material and finish"],
            ["Hardware", "Hinges, runners, pulls and locks counted per unit"],
            ["Trim, scribes and fillers", "Linear length by profile, separated from main units"],
          ],
        },
      },
      {
        heading: "Reading elevations, sections and shop details",
        paragraphs: [
          "Millwork drawings reward slow reading. A plan shows a run of cabinets, but the elevation reveals the drawer split, the section shows the counter build-up, and a detail note can change a material from paint-grade to book-matched veneer. We measure across all three views and reconcile them before quantities are finalised.",
          "Where architectural drawings and the specification disagree on material or finish, we list the conflict rather than choosing quietly. That short clarification list often saves a costly assumption at tender stage.",
        ],
      },
      {
        heading: "Materials, finishes and hardware without the guesswork",
        paragraphs: [
          "Sheet goods are quantified by type and thickness with waste stated as its own line, so your buyer sees net measure and allowance separately. Solid timber, veneer, laminate, solid surface and stone are kept apart throughout, because their unit costs and lead times behave nothing alike.",
          "Hardware is counted from the units it serves - hinges per door, runner pairs per drawer, pulls per front - rather than estimated as a percentage. If a specified brand has no local equivalent, we flag it so you can price the real item or propose a substitute deliberately.",
        ],
      },
      {
        heading: "What to send for a joinery takeoff",
        bullets: [
          "Millwork plans, elevations, sections and large-scale details",
          "Material and finish schedules, plus the specification section",
          "Scope notes - supply only, or supply and install",
          "Any standard construction methods your shop prefers",
          "Bid deadline and the pricing format you must return",
        ],
        paragraphs: [
          "Working from architectural drawings only, with no shop details yet? That is normal at tender stage. We state the construction assumptions we have measured to, so your price and our quantities describe the same product.",
        ],
      },
      {
        heading: "Pricing factors for millwork estimating",
        paragraphs: [
          "The fee for our work reflects the number of distinct units, detail level and finish complexity, not the value of the package. A floor of standard office casework measures faster than a one-off hotel lobby with curved panels and matched veneer, even at the same linear length.",
          "Send the drawing set for a fixed quote before we start. The returned spreadsheet keeps fabrication, finishing and installation apart, ready for your own labour rates and markup.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you measure from architectural drawings without shop drawings?",
        a: "Yes. Most tender-stage millwork is measured that way. We state assumed construction - carcass material, thicknesses, hardware type - so you can adjust quantities if your shop builds differently.",
      },
      {
        q: "Do you allow for sheet material waste?",
        a: "Waste is shown as a separate, visible allowance over net quantities rather than buried in the measure. You can set it to your shop standard before pricing.",
      },
      {
        q: "Are countertops and stone included?",
        a: "Yes, measured by area or length with thickness, edge profile and cutouts noted. If stone is by others, we exclude it and say so in the assumptions.",
      },
      {
        q: "Can installation be separated from fabrication?",
        a: "Yes. Quantities are structured so shop fabrication, finishing, delivery and site installation can be priced as distinct elements of the package.",
      },
      {
        q: "Do you work in imperial and metric?",
        a: "Both. US work is typically measured in feet and inches, UK, Irish, Canadian and Australian work in metric, matched to your drawings and bid format.",
      },
    ],
    related: [
      { label: "Fit out estimating", href: "/trades/fit-out-estimating/", note: "Full interior packages beyond the joinery scope." },
      { label: "Doors and hardware takeoff", href: "/trades/doors-windows-hardware/", note: "Door leaves, frames and ironmongery counts." },
      { label: "Flooring estimating", href: "/trades/flooring-estimating/", note: "Floor finishes measured room by room." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send elevations for a fixed estimating fee." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Millwork and joinery estimating", href: "/trades/millwork-joinery-estimating/" },
    ],
  },
  {
    slug: "/trades/demolition-estimating/",
    title: "Demolition Estimating | Linden Estimating",
    description:
      "Demolition estimating and selective demo takeoff for contractors in the US, UK, Canada, Australia and Ireland, measured from surveys and drawings.",
    eyebrow: "Demolition",
    h1: "Demolition estimating for strip-out and structural removal",
    intro: [
      "Our demolition estimating measures what has to come out, what has to stay protected and what has to be hauled away, so your price is built on volumes and areas rather than a walk-through guess. Demolition estimating covers everything from a selective interior strip-out to full structural removal of a building.",
      "We support demolition contractors, general contractors and fit-out teams across the United States, United Kingdom, Canada, Australia and Ireland. Send existing drawings, survey information and the demolition scope, and we return quantities structured for plant, labour and disposal pricing.",
    ],
    sections: [
      {
        heading: "What our demolition estimating measures",
        paragraphs: [
          "Demolition quantities drive three cost centres at once: the breaking and cutting, the handling, and the disposal. We keep those visible by measuring elements in the units each one is priced in, instead of collapsing everything into a single floor area rate.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Walls and partitions to remove", "Area by construction type and thickness"],
            ["Floors, slabs and foundations", "Area and volume by depth and reinforcement where known"],
            ["Roofing and cladding removal", "Area by material and build-up"],
            ["Fixtures, services and strip-out", "Counted or area-based by room or zone"],
            ["Debris and arisings", "Volume and estimated load count by waste stream"],
            ["Protection and temporary works", "Area or length of hoarding, screens and coverings"],
          ],
        },
      },
      {
        heading: "Selective demo takeoff for occupied and phased buildings",
        paragraphs: [
          "Selective demolition is a different discipline from knocking a building down. A selective demo takeoff works room by room and element by element, separating removal from retention, because the expensive mistakes are usually things taken out that were meant to stay, or services cut that were meant to remain live.",
          "We schedule removals by floor and zone so you can phase crews, plan out-of-hours work and price protection for retained finishes. Where drawings mark items to remain, those exclusions are listed explicitly beside the removal quantities.",
        ],
      },
      {
        heading: "Debris volumes, waste streams and disposal allowances",
        paragraphs: [
          "Disposal can rival the demolition itself as a cost, so arisings are estimated by material stream - concrete and masonry, timber, metals, plasterboard, mixed waste - with bulking assumptions stated. That lets you apply your own tip fees, recycling rates and haul distances instead of inheriting ours.",
          "Hazardous materials are treated carefully: if a survey identifies asbestos or similar, we flag the affected elements and keep them as separate lines for specialist pricing. We do not bury regulated removal inside general demolition quantities.",
        ],
      },
      {
        heading: "What to send for a demolition estimate",
        bullets: [
          "Existing floor plans, sections and any measured survey",
          "Demolition or strip-out drawings showing remove versus retain",
          "Structural information on slabs, walls and foundations",
          "Hazardous materials survey, if one exists",
          "Site constraints - access, working hours, occupancy, deadline",
        ],
        paragraphs: [
          "No demolition drawings yet? Existing plans plus a marked-up scope description are enough to start. We will list what we have assumed about construction build-ups where the documents are silent.",
        ],
      },
      {
        heading: "What affects the cost of demolition estimating",
        paragraphs: [
          "Our fee follows the number of floors, element types and how much remove-versus-retain judgement the documents require. A single-floor office strip-out is a compact job; a phased hospital or school demolition with live services is not.",
          "Send what you have through the quote page for a fixed fee before work begins. The estimate you receive keeps plant, labour and disposal separable, ready for your own rates.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you estimate demolition from existing drawings only?",
        a: "Yes. Existing plans, sections and photos usually carry enough information, with construction assumptions stated where build-ups are not shown. A scope markup showing remove versus retain helps most.",
      },
      {
        q: "Do you include disposal and haulage quantities?",
        a: "We estimate debris volumes and load counts by waste stream with bulking assumptions shown. You apply your own disposal fees and haul distances, which vary too much by site for us to price blindly.",
      },
      {
        q: "How do you handle asbestos or hazardous materials?",
        a: "Affected elements are identified from your survey and listed separately for specialist pricing. We never fold regulated removal into general demolition rates.",
      },
      {
        q: "Can quantities be split by phase or floor?",
        a: "Yes. Removal quantities can be scheduled by floor, zone or phase to match your programme, access constraints and any occupied areas.",
      },
      {
        q: "Do you cover foundations and below-ground removal?",
        a: "Yes, slabs, footings and below-ground structures are measured by volume where depths are known, with assumptions stated where they are not.",
      },
    ],
    related: [
      { label: "Groundworks estimating", href: "/trades/groundworks-estimating/", note: "Excavation and foundations after clearance." },
      { label: "Earthwork and sitework estimating", href: "/trades/earthwork-sitework-estimating/", note: "Grading, trenching and site preparation." },
      { label: "Civil estimating", href: "/trades/civil-infrastructure-estimating/", note: "Roads, drainage and infrastructure quantities." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send surveys and scope for a fixed fee." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Demolition estimating", href: "/trades/demolition-estimating/" },
    ],
  },
  {
    slug: "/trades/landscaping-estimating/",
    title: "Landscaping Estimating Services | Linden Estimating",
    description:
      "Landscaping estimating services and landscape estimating for planting, paving and external works in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Landscaping",
    h1: "Landscaping estimating services for planting and external works",
    intro: [
      "Our landscaping estimating services measure soft and hard landscaping from landscape plans and planting schedules, so beds, trees, paving and edging are priced from quantities instead of a rate per square metre carried over from a different site. Landscape estimating has to handle living material and built work in the same package, and we keep the two clearly apart.",
      "We support landscape contractors, builders and developers across the United States, United Kingdom, Canada, Australia and Ireland. Send the landscape drawings and specifications, and we return an editable takeoff your team can price with local plant, material and labour rates.",
    ],
    sections: [
      {
        heading: "What our landscaping estimating services measure",
        paragraphs: [
          "A landscape plan mixes areas, counts and linear work on one sheet. We separate them into a schedule that mirrors how nurseries, merchants and your own crews actually supply and install the work, which makes supplier quotes easy to drop in line by line.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Trees and large shrubs", "Counted each, by species, size and rootball or container type"],
            ["Planting beds and groundcover", "Area by bed, with plant counts from spacing or schedules"],
            ["Turf and seeding", "Area by type, including soil preparation build-up"],
            ["Paving, decks and terraces", "Area by material, pattern and sub-base specification"],
            ["Edging, kerbs and retaining", "Linear length by type, height and foundation detail"],
            ["Topsoil, mulch and aggregates", "Volume or area by depth, stated separately from planting"],
          ],
        },
      },
      {
        heading: "Planting schedules reconciled with the plan",
        paragraphs: [
          "Planting schedules and plans frequently disagree - a species appears in the schedule but not on the plan, or counts differ between the two. Our landscape estimating reconciles both sources and lists every mismatch, because ordering from an unchecked schedule is how a contractor ends up with forty spare shrubs and a shortfall of the one tree that matters.",
          "Plant sizes are carried through exactly as specified, whether that is pot size, height, girth or caliper, since a small size change can move nursery prices sharply. Substitutions are never made silently; if a specified plant looks unavailable in your region, we flag it for your decision.",
        ],
      },
      {
        heading: "Hard landscaping measured like construction, not decoration",
        paragraphs: [
          "Paving, walls, steps, decks and water features are measured with their build-ups - excavation, sub-base, bedding, units and jointing - rather than as a finished surface area alone. That is where external works budgets usually leak, particularly where levels change across a site.",
          "Drainage, irrigation and external lighting, where they sit in your scope, are scheduled as their own lines with counts of heads, emitters, fittings and cable or pipe lengths, ready for specialist pricing if you subcontract them.",
        ],
      },
      {
        heading: "What to send for a landscape estimate",
        bullets: [
          "Landscape general arrangement and planting plans",
          "Planting schedule with species and sizes",
          "Hard landscaping details, levels and sections",
          "Specification for soils, paving build-ups and finishes",
          "Site location, bid deadline and required pricing format",
        ],
        paragraphs: [
          "Early-stage concept plans are welcome too. We can build a budget landscape estimate from areas and indicative planting densities, with allowances labelled so the number can mature as the design does.",
        ],
      },
      {
        heading: "Fee factors for landscaping estimating",
        paragraphs: [
          "Our fee reflects site area, number of distinct areas and planting complexity. A single residential garden with a short schedule is a small job; a multi-phase development with streetscape, podium planting and public realm is measured in zones to match phasing.",
          "Send the drawings for a fixed quote before we begin. Plant and material pricing stays in your hands, using your nursery and merchant relationships in the editable spreadsheet we return.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you count individual plants or just bed areas?",
        a: "Both. Trees and shrubs are counted each by species and size, and bed areas are measured so groundcover counts can be checked against specified spacing.",
      },
      {
        q: "Can you price plants from our nursery quotes?",
        a: "Yes. Send nursery or merchant pricing and we align it to the measured schedule, keeping plant supply separate from installation labour.",
      },
      {
        q: "Is hard landscaping included or only planting?",
        a: "Both are included where they are in your scope - paving, walls, decking, edging and associated build-ups, scheduled separately from soft landscaping.",
      },
      {
        q: "What about irrigation and external lighting?",
        a: "They can be measured as separate sections with component counts and pipe or cable lengths, ready for your own or a specialist price.",
      },
      {
        q: "Do you allow for plant failures or maintenance?",
        a: "Establishment maintenance and replacement allowances are shown as distinct lines only where the specification requires them, so you decide how to price the risk.",
      },
    ],
    related: [
      { label: "Fence and gutter estimating", href: "/trades/fence-gutter-estimating/", note: "Boundary fencing, gates and rainwater goods." },
      { label: "Groundworks estimating", href: "/trades/groundworks-estimating/", note: "Excavation, foundations and drainage below ground." },
      { label: "Earthwork and sitework estimating", href: "/trades/earthwork-sitework-estimating/", note: "Grading and bulk earthworks before landscaping." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send landscape plans for a fixed fee." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Landscaping estimating", href: "/trades/landscaping-estimating/" },
    ],
  },
  {
    slug: "/trades/civil-infrastructure-estimating/",
    title: "Civil Estimating Services | Linden Estimating",
    description:
      "Civil estimating and civil construction estimating for roads, drainage and infrastructure in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Civil and infrastructure",
    h1: "Civil estimating for roads, drainage and infrastructure",
    intro: [
      "Our civil estimating measures roads, drainage, utilities and structures from civil drawings and long-sections, turning chainages, levels and typical details into quantities your team can price with confidence. Civil construction estimating fails most often in the gaps between drawings - a trench detail here, a bedding specification there - so we build the estimate to expose those joints, not hide them.",
      "We work for civil contractors, groundworks firms and general contractors across the United States, United Kingdom, Canada, Australia and Ireland. Send the civil package and we return measured quantities by element, with assumptions and exclusions stated in plain language.",
    ],
    sections: [
      {
        heading: "What our civil estimating covers",
        paragraphs: [
          "An infrastructure takeoff spans bulk earthworks, linear pipework and paved construction, each measured differently. We keep those families separate and subtotalled, so a change in road build-up or pipe material reprices one section without disturbing the rest.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Earthworks and grading", "Cut and fill volumes by area, with import or export balance"],
            ["Roads and pavements", "Area by layer and thickness, kerbs and channels by length"],
            ["Drainage and sewers", "Length by diameter, depth band and pipe material"],
            ["Manholes and chambers", "Counted each, by size, depth and cover type"],
            ["Utility trenches", "Length and volume by service, bedding and backfill type"],
            ["Structures and retaining", "Concrete volume, reinforcement weight and formwork area"],
          ],
        },
      },
      {
        heading: "Drainage and utilities measured by depth, not just length",
        paragraphs: [
          "A metre of shallow surface water pipe and a metre of deep foul sewer are different jobs wearing the same description. Our infrastructure takeoff bands pipe runs by depth using long-sections and invert levels, and schedules trench support, bedding and surround by the detail that actually applies.",
          "Connections, chambers, headwalls, outfalls and testing are counted as discrete items. Those small counts are where civil bids quietly bleed, because they carry disproportionate labour compared with the pipe between them.",
        ],
      },
      {
        heading: "Roads, pavements and external works build-ups",
        paragraphs: [
          "Pavement construction is measured layer by layer - subgrade preparation, sub-base, base and surfacing - each with its specified thickness, so material tonnages follow from the design rather than a blended rate. Kerbs, edgings, channels and tactile or line marking items are measured by length or count alongside.",
          "Where drawings give typical sections that vary by zone, we apply each build-up to its own area and show the split. If a specification allows recycled or alternative aggregates, that option can be priced as a visible variant.",
        ],
      },
      {
        heading: "What to send for a civil construction estimate",
        bullets: [
          "Civil general arrangement, drainage and road layout drawings",
          "Long-sections, typical details and pavement build-ups",
          "Earthworks model, levels information or topographic survey",
          "Specification sections and any bill or schedule to price against",
          "Project location, deadline and submission format",
        ],
        paragraphs: [
          "Working from a tender bill issued by the engineer? Send it with the drawings and we measure to its items, flagging where bill descriptions and drawings do not match.",
        ],
      },
      {
        heading: "How civil estimating fees are set",
        paragraphs: [
          "Our fee follows drawing count, site extent and the number of distinct systems - drainage, roads, utilities, structures - rather than contract value. A small access road and drainage package is a compact commission; a phased infrastructure scheme is measured phase by phase.",
          "Send the package through the quote page for a fixed fee before work starts. Plant, labour and material rates remain yours to set in the editable files.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you measure earthworks cut and fill?",
        a: "Yes, from levels information, sections or a digital model where provided. Import, export and reuse of material are shown separately with bulking assumptions stated.",
      },
      {
        q: "Do you band drainage by depth?",
        a: "Yes. Pipe runs are split into depth bands from long-sections, with bedding, surround and trench support following the specified details.",
      },
      {
        q: "Can you price against an engineer-issued bill?",
        a: "Yes. We measure to the bill items and report discrepancies between bill descriptions, drawings and specification so you can raise queries before tender.",
      },
      {
        q: "Are utility diversions and statutory works included?",
        a: "Trenching and ducting in your scope are measured; statutory undertaker charges are listed as separate allowances for you to price from their quotations.",
      },
      {
        q: "Which measurement conventions do you follow?",
        a: "The convention of the project country - for example CESMM-style civil measurement in the UK and Ireland, or unit-price schedules in the US - matched to your tender documents.",
      },
    ],
    related: [
      { label: "Earthwork and sitework estimating", href: "/trades/earthwork-sitework-estimating/", note: "Bulk excavation, grading and site preparation." },
      { label: "Groundworks estimating", href: "/trades/groundworks-estimating/", note: "Foundations and below-ground building works." },
      { label: "Demolition estimating", href: "/trades/demolition-estimating/", note: "Clearance and removal before civil works." },
      { label: "Pricing", href: "/pricing/", note: "How our estimating fees are structured." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Civil and infrastructure estimating", href: "/trades/civil-infrastructure-estimating/" },
    ],
  },
  {
    slug: "/trades/glazing-estimating/",
    title: "Glazing Estimating | Linden Estimating",
    description:
      "Glazing estimating and glazing takeoff for curtain walling, windows and glass partitions in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Glazing",
    h1: "Glazing estimating for facades, windows and glasswork",
    intro: [
      "Our glazing estimating measures curtain walling, windows, doors, balustrades and internal glass from elevations and schedules, pane by pane and frame by frame. A glazing takeoff that only reports total glass area is nearly useless, because unit sizes, glass specification and frame type are what actually drive fabrication cost.",
      "We support glazing contractors, facade specialists and general contractors across the United States, United Kingdom, Canada, Australia and Ireland. Send elevations, sections and glass specifications, and we return quantities structured for fabricator and supplier pricing.",
    ],
    sections: [
      {
        heading: "What our glazing estimating measures",
        paragraphs: [
          "Glass is bought in units, framed in systems and installed by openings, so the takeoff reports all three views of the same work. That lets a fabricator price the system, a glass supplier price the units, and your site team plan installation from one consistent schedule.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Curtain walling", "Area by system, with mullion and transom lengths"],
            ["Windows and glazed doors", "Counted each, by size, opening type and frame material"],
            ["Glass units", "Each pane by size and specification - toughened, laminated, coated, fire-rated"],
            ["Balustrades and screens", "Length or area by height, fixing type and glass build-up"],
            ["Internal partitions", "Area by system, including doors and manifestation"],
            ["Sealants, gaskets and trims", "Linear length by joint type where specified"],
          ],
        },
      },
      {
        heading: "Glass specification is where the money hides",
        paragraphs: [
          "Two elevations can look identical and price very differently once glass specification is applied - solar control coatings, acoustic laminates, manifestation, spandrel panels and fire-rated units all carry their own cost. We schedule every pane against its specified build-up and flag elevations where the specification does not clearly assign a glass type.",
          "Oversized or heavy units are identified in the schedule, because they change handling, lifting and installation method. Knowing early that a lobby screen needs mechanical lifting is worth more than discovering it at delivery.",
        ],
      },
      {
        heading: "Frames, openings and interfaces with other trades",
        paragraphs: [
          "Frame quantities follow the system drawings - mullions, transoms, transom caps, pressure plates and opening lights - separated by profile where the system requires it. Interfaces such as sill flashings, perimeter sealing and fire stopping at slab edges are listed so they are priced by someone, deliberately, rather than assumed by everyone.",
          "Where windows sit in punched openings, we count by opening type and size band, including lintel or support steel only if it falls in your scope. Exclusions are written down, not implied.",
        ],
      },
      {
        heading: "What to send for a glazing takeoff",
        bullets: [
          "Elevations, sections and facade details",
          "Window, door and curtain wall schedules",
          "Glass and frame specifications, including performance requirements",
          "Scope split between supply, fabrication and installation",
          "Project location, bid deadline and return format",
        ],
        paragraphs: [
          "At early design stage, elevations and a performance specification are enough for a budget glazing estimate by system area, with unit schedules following once the facade design firms up.",
        ],
      },
      {
        heading: "Fee factors for glazing estimating",
        paragraphs: [
          "Our fee reflects facade area, number of distinct systems and schedule complexity. A repetitive residential window package measures quickly; a bespoke unitised facade with varied spandrels and fins takes longer per square metre.",
          "Send the elevations for a fixed quote before we start. Supplier and fabricator pricing stays with your relationships, applied to the measured schedule in editable form.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you schedule individual glass units?",
        a: "Yes. Panes are listed by size and specification so glass suppliers can price directly, alongside frame lengths and opening counts for fabrication and installation.",
      },
      {
        q: "Can you measure unitised curtain walling?",
        a: "Yes. Panels are counted by type and size with glass and spandrel splits, and interfaces such as brackets and fire stopping are listed separately.",
      },
      {
        q: "Are internal glass partitions and balustrades included?",
        a: "Yes, measured by area or length with doors, hardware and manifestation noted, as their own section of the takeoff.",
      },
      {
        q: "What if glass types are not assigned on elevations?",
        a: "We apply the specification as written, list unassigned areas and state the assumption made, so you can query the design team before committing to a price.",
      },
      {
        q: "Do you include installation labour build-ups?",
        a: "Quantities are structured so installation can be priced by opening, panel or area with your own crew rates. We do not impose labour constants on your business.",
      },
    ],
    related: [
      { label: "Doors and hardware takeoff", href: "/trades/doors-windows-hardware/", note: "Door sets, windows and ironmongery schedules." },
      { label: "Fit out estimating", href: "/trades/fit-out-estimating/", note: "Interior packages including glazed screens." },
      { label: "Steel and metals estimating", href: "/trades/steel-metals-estimating/", note: "Support steel and metalwork interfaces." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send elevations for a fixed estimating fee." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Glazing estimating", href: "/trades/glazing-estimating/" },
    ],
  },
  {
    slug: "/trades/ceilings-estimating/",
    title: "Ceilings Estimating | Linden Estimating",
    description:
      "Ceilings estimating and acoustic ceiling takeoff for suspended, plasterboard and feature ceilings in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Ceilings",
    h1: "Ceilings estimating for suspended and feature ceilings",
    intro: [
      "Our ceilings estimating measures suspended grid ceilings, plasterboard ceilings, acoustic treatments and feature rafts from reflected ceiling plans, room by room. An acoustic ceiling takeoff needs more than a floor area, because tile type, grid module, perimeter detail and service cutouts are what turn area into a real material order.",
      "We work for ceiling contractors, drywall firms and fit-out teams across the United States, United Kingdom, Canada, Australia and Ireland. Send the reflected ceiling plans and specifications, and we return quantities by ceiling type, ready for supplier and labour pricing.",
    ],
    sections: [
      {
        heading: "What our ceilings estimating includes",
        paragraphs: [
          "Each ceiling type is measured on its own lines, because a mineral tile grid, a plasterboard ceiling on metal framing and an acoustic raft share almost no components. Perimeter trims, bulkheads and access panels are counted explicitly instead of being absorbed into the field area.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Suspended tile ceilings", "Area by tile type and module, with grid lengths"],
            ["Plasterboard ceilings", "Area by board type, layers and framing system"],
            ["Acoustic panels and rafts", "Counted each or area by panel size and finish"],
            ["Bulkheads, coffers and upstands", "Linear length or area by depth and construction"],
            ["Perimeter trims and shadow gaps", "Linear length by profile type"],
            ["Access panels and cutouts", "Counted each, by size, where shown or specified"],
          ],
        },
      },
      {
        heading: "Reflected ceiling plans read against the services",
        paragraphs: [
          "A reflected ceiling plan is a negotiation between architecture and services - lights, diffusers, sprinklers, speakers and detectors all compete for the same tiles. We measure the ceiling field net of major openings and count service cutouts where the drawings show them, so tile waste and cutting labour are visible rather than discovered on site.",
          "Where ceiling types change at bulkheads or open-to-structure zones, boundaries are measured as drawn and the transition trims scheduled. Exposed structure areas that need painting or acoustic spray, if in your scope, are separated from tiled areas.",
        ],
      },
      {
        heading: "Grid, framing and suspension quantities",
        paragraphs: [
          "For grid ceilings we derive main runner and cross tee lengths from the module and room geometry, with wall angle by perimeter. For plasterboard ceilings, primary and secondary framing, hangers and board layers are quantified by system, so a two-layer fire or acoustic build-up prices differently from a single skin, as it should.",
          "Suspension drops are noted where ceiling void depth is known, since long drops change hanger material and fixing time. If void depth is not shown, the assumption is stated for your confirmation.",
        ],
      },
      {
        heading: "What to send for an acoustic ceiling takeoff",
        bullets: [
          "Reflected ceiling plans with ceiling type legend",
          "Ceiling sections, bulkhead and perimeter details",
          "Specification for tiles, boards, grid and acoustic performance",
          "Services layouts if cutouts are to be counted",
          "Project location, deadline and pricing format",
        ],
        paragraphs: [
          "Only floor plans available? We can measure ceiling areas by room and apply the specified ceiling types, flagging where reflected plans will be needed to confirm grid layout and cutouts.",
        ],
      },
      {
        heading: "What drives ceilings estimating fees",
        paragraphs: [
          "Our fee follows total area, number of ceiling types and plan complexity. A repetitive office floor of one tile type is quick to measure; a mixed scheme of rafts, bulkheads, timber slats and plasterboard features takes longer per square metre.",
          "Send the ceiling plans for a fixed quote before work begins. The spreadsheet separates materials by type so supplier quotes drop straight onto measured lines.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you calculate grid components or just ceiling area?",
        a: "Both. Area by ceiling type is reported with main runner, cross tee and wall angle lengths derived from the grid module and room shapes.",
      },
      {
        q: "Are bulkheads and shadow gaps included?",
        a: "Yes, measured by length or area according to their construction, as separate lines from the main ceiling field.",
      },
      {
        q: "Can you count light and diffuser cutouts?",
        a: "Where services layouts are provided, cutouts and tile replacements around fittings are counted so cutting labour and waste can be priced.",
      },
      {
        q: "Do you measure plasterboard and feature ceilings too?",
        a: "Yes - plasterboard on framing, acoustic rafts, slatted timber or metal ceilings and exposed-structure treatments, each in its own section.",
      },
      {
        q: "How is waste handled?",
        a: "Net measured quantities are shown with waste as a visible allowance you can adjust to your ordering practice, rather than hidden inside the area.",
      },
    ],
    related: [
      { label: "Drywall estimating", href: "/trades/drywall-estimating/", note: "Partitions, linings and board systems." },
      { label: "Fit out estimating", href: "/trades/fit-out-estimating/", note: "Complete interior packages floor by floor." },
      { label: "Electrical estimating", href: "/trades/electrical-estimating/", note: "Lighting and services above the ceiling." },
      { label: "Samples", href: "/samples/", note: "See how our takeoffs are presented." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Ceilings estimating", href: "/trades/ceilings-estimating/" },
    ],
  },
  {
    slug: "/trades/doors-windows-hardware/",
    title: "Doors and Hardware Takeoff | Linden Estimating",
    description:
      "Doors and hardware takeoff and division 08 estimating for door sets, frames and windows in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Doors, windows and hardware",
    h1: "Doors and hardware takeoff for complete door sets",
    intro: [
      "Our doors and hardware takeoff counts every door set from plans and door schedules - leaf, frame, hardware, glazing and rating - so division 08 estimating rests on a reconciled schedule rather than a plan count that misses half the ironmongery. Doors are small items with outsized consequences: one wrong fire rating or closer type repeats across a whole building.",
      "We support door and hardware suppliers, joinery contractors and general contractors across the United States, United Kingdom, Canada, Australia and Ireland. Send plans, schedules and specifications, and we return a door-by-door takeoff ready for supplier pricing.",
    ],
    sections: [
      {
        heading: "What our doors and hardware takeoff schedules",
        paragraphs: [
          "Each opening is treated as a set, because that is how it is bought, delivered and installed. We reconcile plan tags against the door schedule line by line, and report openings that appear in one and not the other - a common and expensive source of tender errors.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Door leaves", "Counted each, by size, material, core and fire or acoustic rating"],
            ["Frames and architraves", "Counted or linear length by profile and material"],
            ["Hardware sets", "Per opening - hinges, locks, closers, handles, kick plates"],
            ["Glazing in doors and screens", "Counted by size and glass specification"],
            ["Windows", "Counted each, by size, type and frame material"],
            ["Thresholds, seals and signage", "Counted or length by type where specified"],
          ],
        },
      },
      {
        heading: "Hardware sets built opening by opening",
        paragraphs: [
          "Ironmongery is scheduled per door, not as a global allowance. A fire door with a closer, intumescent seals, panic hardware and access control is a different set from a simple office door with a lever handle, and the takeoff keeps them distinct so your hardware supplier prices the real schedule.",
          "Where hardware sets are coded in the specification, we map each opening to its set code and expand the components. Uncoded or ambiguous openings are listed for clarification instead of being assigned a guessed set.",
        ],
      },
      {
        heading: "Ratings, compliance and the details that repeat",
        paragraphs: [
          "Fire ratings, smoke seals, acoustic ratings and accessibility hardware are carried through every line of the schedule. That consistency matters when a rating changes late in design - you can filter the schedule and see exactly which openings, leaves and hardware items are affected.",
          "Windows are counted by type and size band with opening lights, trickle vents or restrictors noted where specified. If windows are supplied by others, they can be scheduled for coordination and excluded from pricing, with the boundary stated.",
        ],
      },
      {
        heading: "What to send for division 08 estimating",
        bullets: [
          "Floor plans with door and window tags",
          "Door, window and hardware schedules",
          "Specification sections for doors, frames and ironmongery",
          "Fire strategy or rating plans, if available",
          "Scope split - supply, install, or both - plus bid deadline",
        ],
        paragraphs: [
          "No door schedule yet? We can build the takeoff from plans and specification, creating the opening schedule your suppliers need and flagging ratings that the documents do not yet assign.",
        ],
      },
      {
        heading: "Fee factors for doors and hardware estimating",
        paragraphs: [
          "Our fee follows the number of openings and hardware complexity. A building with many repeated standard sets measures faster per door than a small scheme where every opening is a different rated, glazed or access-controlled set.",
          "Send the plans and schedules for a fixed quote before we start. The returned schedule is editable, so supplier prices and your installation rates apply directly to counted sets.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you reconcile the door schedule against the plans?",
        a: "Yes. Every tagged opening is checked against the schedule and mismatches are reported - doors on plan but not scheduled, and scheduled doors not found on plan.",
      },
      {
        q: "Is hardware counted per door or allowed globally?",
        a: "Per door. Each opening carries its hardware set components, so closers, locks, hinges and seals are priced from real counts.",
      },
      {
        q: "Can you include windows in the same takeoff?",
        a: "Yes. Windows are counted by type and size with frame material and opening configuration, in their own section of the schedule.",
      },
      {
        q: "How are fire-rated doors handled?",
        a: "Ratings are recorded for every opening, with associated seals and hardware, so rated sets can be filtered and priced separately from standard doors.",
      },
      {
        q: "What if hardware sets are not coded in the documents?",
        a: "We build sets from the specification and door function, state the assumed set for each opening type, and list ambiguities for your clarification questions.",
      },
    ],
    related: [
      { label: "Glazing estimating", href: "/trades/glazing-estimating/", note: "Curtain walling, screens and glass units." },
      { label: "Millwork estimating services", href: "/trades/millwork-joinery-estimating/", note: "Custom joinery, panels and cabinetry." },
      { label: "Fit out estimating", href: "/trades/fit-out-estimating/", note: "Interior packages including door sets." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send plans and schedules for a fixed fee." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Doors, windows and hardware", href: "/trades/doors-windows-hardware/" },
    ],
  },
  {
    slug: "/trades/fire-protection-estimating/",
    title: "Fire Protection Estimating | Linden Estimating",
    description:
      "Fire protection estimating and sprinkler takeoff for sprinkler systems, alarms and fire equipment in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Fire protection",
    h1: "Fire protection estimating for sprinkler and alarm systems",
    intro: [
      "Our fire protection estimating measures sprinkler pipework, heads, valves, alarm devices and associated equipment from fire protection drawings and specifications. A sprinkler takeoff built only on floor area misses the real cost drivers - pipe sizes, head types, valve assemblies and the riser and pump arrangement behind them.",
      "We support fire protection contractors and general contractors across the United States, United Kingdom, Canada, Australia and Ireland. Send the fire drawings and design criteria, and we return quantities by system, structured for material, fabrication and installation pricing.",
    ],
    sections: [
      {
        heading: "What our fire protection estimating measures",
        paragraphs: [
          "Sprinkler systems are measured as networks, not areas: mains, branch lines, drops and heads each carry different material and labour. Alarm and detection scope, where it sits in your package, is counted device by device with cabling lengths.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Sprinkler pipework", "Length by diameter, material and joint type, per zone or floor"],
            ["Sprinkler heads", "Counted each, by type, temperature rating and finish"],
            ["Valves and assemblies", "Counted each - alarm, control, check and test assemblies"],
            ["Pumps, tanks and risers", "Each item from schedules and schematic drawings"],
            ["Alarm and detection devices", "Counted each, by device type, with cable lengths"],
            ["Extinguishers and hose equipment", "Counted each, by type and size where specified"],
          ],
        },
      },
      {
        heading: "Sprinkler takeoff from layouts and hydraulics information",
        paragraphs: [
          "Where sprinkler layouts show head positions and pipe routes, we measure the network as drawn, separating mains from branch lines and counting fittings by size. Where only design criteria and hazard classifications are issued, we build quantities from coverage areas and stated spacing assumptions, clearly labelled as design-development allowances.",
          "Hazard classification drives density, head spacing and pipe sizing, so the basis is recorded at the top of the estimate. If the classification changes, you can see which quantities move and reprice without starting again.",
        ],
      },
      {
        heading: "Interfaces, testing and the items around the system",
        paragraphs: [
          "Fire protection scope touches other trades constantly - ceiling coordination, firestopping at penetrations, builders work, power supplies and monitoring connections. We list those interfaces as explicit lines or exclusions, so nothing is assumed into someone else's package by default.",
          "Testing, flushing, certification support and documentation requirements from the specification are scheduled as separate items for your labour pricing, rather than being forgotten until handover week.",
        ],
      },
      {
        heading: "What to send for a sprinkler takeoff",
        bullets: [
          "Fire protection layouts, schematics and riser diagrams",
          "Design criteria - hazard classification, density and water supply",
          "Specification sections and equipment schedules",
          "Ceiling plans where head coordination matters",
          "Project location, deadline and required return format",
        ],
        paragraphs: [
          "Performance-specification tenders are common in this trade. Send the criteria and architectural plans, and we will state the layout assumptions behind the quantities so your designer can verify them.",
        ],
      },
      {
        heading: "How fire protection estimating fees are set",
        paragraphs: [
          "Our fee reflects protected area, number of systems and drawing detail. A single wet sprinkler system to a warehouse is a different commission from combined sprinkler, alarm, gas suppression and smoke control scope in a complex building.",
          "Send the documents for a fixed quote before work begins. Material and fabrication pricing stays with your suppliers, applied to measured quantities in editable form.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you estimate from design criteria without sprinkler layouts?",
        a: "Yes. We build quantities from protected areas, hazard classification and stated head spacing and pipe assumptions, labelled clearly so your designer can confirm the basis.",
      },
      {
        q: "Are sprinkler heads counted by type?",
        a: "Yes - pendent, upright, sidewall, concealed and specialist heads are counted separately with temperature rating and finish where specified.",
      },
      {
        q: "Do you include fire alarm and detection?",
        a: "Yes, where it is in your scope. Devices are counted by type with cabling measured by route length, as its own section of the estimate.",
      },
      {
        q: "Are pumps and water storage tanks included?",
        a: "Scheduled equipment such as pumps, tanks and valve assemblies is listed each from the drawings and specification for supplier pricing.",
      },
      {
        q: "How do you treat firestopping and builders work?",
        a: "Penetration sealing and builders work are listed as explicit lines or exclusions, agreed with you, so the interface with other trades is never left ambiguous.",
      },
    ],
    related: [
      { label: "MEP estimating", href: "/trades/mep-estimating/", note: "Coordinated mechanical, electrical and plumbing scope." },
      { label: "Mechanical estimating services", href: "/trades/mechanical-estimating/", note: "Pipework and plant measured by system." },
      { label: "Plumbing estimating", href: "/trades/plumbing-estimating/", note: "Water, drainage and sanitary pipework." },
      { label: "Pricing", href: "/pricing/", note: "How our estimating fees are structured." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Fire protection estimating", href: "/trades/fire-protection-estimating/" },
    ],
  },
  {
    slug: "/trades/groundworks-estimating/",
    title: "Groundworks Estimating | Linden Estimating",
    description:
      "Groundworks estimating and groundworks BOQ for excavation, foundations and drainage in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Groundworks",
    h1: "Groundworks estimating for foundations and below-ground works",
    intro: [
      "Our groundworks estimating measures excavation, foundations, below-ground drainage and ground floor construction from structural and civil drawings, so the part of the building nobody sees is priced from volumes and lengths rather than a rate per square metre of footprint. A groundworks BOQ built this way shows exactly where below-ground risk sits before you commit to a price.",
      "We support groundworks contractors, builders and general contractors across the United States, United Kingdom, Canada, Australia and Ireland. Send foundation layouts, sections and drainage drawings, and we return quantities structured for plant, labour and material pricing.",
    ],
    sections: [
      {
        heading: "What our groundworks estimating measures",
        paragraphs: [
          "Below-ground work is a chain of dependent operations - dig, support, blind, reinforce, pour, backfill - and missing one link understates the rest. We measure each operation in its own unit so your build-up follows the sequence your gang will actually work in.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Bulk and foundation excavation", "Volume by type, depth band and disposal or reuse route"],
            ["Foundations and footings", "Concrete volume by type, with reinforcement weight and formwork"],
            ["Ground slabs and beams", "Area and volume by thickness, mesh or bar reinforcement"],
            ["Below-ground drainage", "Length by diameter and depth, chambers counted each"],
            ["Backfill and compaction", "Volume by material type, imported or site-won"],
            ["Membranes and insulation", "Area by type under slabs and to foundation walls"],
          ],
        },
      },
      {
        heading: "Excavation measured by depth and ground conditions",
        paragraphs: [
          "Digging rates change with depth, access and what the ground is made of, so excavation is banded by depth and separated into bulk dig, foundation trenches, pits and reduced-level work. Working space, battered sides or trench support are stated as assumptions tied to the drawings and any geotechnical information you provide.",
          "Arisings are tracked to their destination - reused as backfill, stockpiled, or carted away - with bulking assumptions shown. That balance is often the difference between a groundworks price that holds and one that leaks through muck-away costs.",
        ],
      },
      {
        heading: "Foundations, reinforcement and concrete quantities",
        paragraphs: [
          "Strip, pad, raft and pile cap foundations are measured by concrete volume with reinforcement scheduled by bar size and weight, or mesh by area and type. Formwork, blinding, spacers and pour breaks are listed where the details require them, instead of being left as a silent percentage.",
          "Piling itself is usually specialist work, so piles are counted by type and length for subcontract pricing while pile caps, ground beams and associated excavation stay in the main measure. The boundary is written down either way.",
        ],
      },
      {
        heading: "What to send for a groundworks BOQ",
        bullets: [
          "Foundation layout, sections and structural details",
          "Below-ground drainage layout and long-sections",
          "Site levels, topographic survey and geotechnical report if available",
          "Ground floor construction build-up and membrane specification",
          "Project location, deadline and required pricing format",
        ],
        paragraphs: [
          "Early-stage schemes with only a footprint and assumed foundation type can still be estimated, with foundation assumptions stated prominently so the price can be revisited when structural design lands.",
        ],
      },
      {
        heading: "Fee factors for groundworks estimating",
        paragraphs: [
          "Our fee follows footprint, foundation complexity and drainage extent. A straightforward housing plot measures quickly; a stepped, retained or heavily serviced site takes longer per square metre because levels and interfaces multiply.",
          "Send the drawings for a fixed quote before work begins. Plant and labour rates remain yours, applied to measured volumes in the editable spreadsheet.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you include muck away and disposal volumes?",
        a: "Excavated volumes are split by reuse, stockpile and cart-away with bulking assumptions stated. You apply your own haulage and tip rates, which depend on local facilities.",
      },
      {
        q: "Is reinforcement measured or allowed as a ratio?",
        a: "Measured from bar schedules and details where provided, by weight and bar size. At early stage, a stated ratio allowance is used and labelled as such.",
      },
      {
        q: "Can you measure drainage below ground?",
        a: "Yes. Pipe runs by diameter and depth band, with chambers, gullies and connections counted each, in their own section of the bill.",
      },
      {
        q: "What if ground conditions are unknown?",
        a: "We state the assumed dig conditions from whatever information exists and list exclusions such as rock, contamination or dewatering, so you can qualify your tender deliberately.",
      },
      {
        q: "Do you cover retaining walls and external works?",
        a: "Retaining structures, external slabs, paths and hardstanding can be included where they are in your scope, measured separately from the building footprint works.",
      },
    ],
    related: [
      { label: "Earthwork and sitework estimating", href: "/trades/earthwork-sitework-estimating/", note: "Bulk grading and site preparation quantities." },
      { label: "Civil estimating", href: "/trades/civil-infrastructure-estimating/", note: "Roads, sewers and infrastructure packages." },
      { label: "Concrete estimating", href: "/trades/concrete-estimating/", note: "Slabs, frames and concrete structures." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send foundation drawings for a fixed fee." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Groundworks estimating", href: "/trades/groundworks-estimating/" },
    ],
  },
  {
    slug: "/trades/fit-out-estimating/",
    title: "Fit Out Estimating | Linden Estimating",
    description:
      "Fit out estimating, interior fit-out takeoff and tenant improvement estimating in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Fit-out",
    h1: "Fit out estimating for offices, retail and interiors",
    intro: [
      "Our fit out estimating measures complete interior packages - partitions, ceilings, floors, joinery, doors and finishes - from fit-out drawings, floor by floor and trade by trade. An interior fit-out takeoff has to hold together as one package while still splitting cleanly into the subcontracts you will actually let.",
      "We support fit-out contractors, tenant improvement teams and retail builders across the United States, United Kingdom, Canada, Australia and Ireland. Send the interior package and we return a structured estimate your team can price, value-engineer and defend in front of a client.",
    ],
    sections: [
      {
        heading: "What our fit out estimating covers",
        paragraphs: [
          "Fit-out scope is a bundle of trades sharing one programme, so the estimate is organised both ways: by trade for subcontract pricing, and by floor or zone for phasing and client reporting. Nothing sits in a miscellaneous allowance unless the drawings genuinely leave it undefined.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Partitions and linings", "Area by wall type, height and acoustic or fire rating"],
            ["Ceilings", "Area by type, with bulkheads and perimeter trims"],
            ["Floor finishes", "Area by material, including raised access floors"],
            ["Joinery and feature items", "Counted or measured by unit, run and material"],
            ["Doors, glazing and screens", "Counted each, by set type and rating"],
            ["Decorations and wall finishes", "Area by finish type, including feature walls"],
          ],
        },
      },
      {
        heading: "Tenant improvement estimating against landlord conditions",
        paragraphs: [
          "Tenant improvement estimating starts with a boundary question: what does the landlord provide, and what does the tenant build? We measure against the base-build specification and list landlord works, tenant works and shared interfaces separately, because disputes in this sector almost always trace back to an unexamined boundary.",
          "Dilapidations, strip-out of previous fit-out and making-good are scheduled as their own section where they fall to your team, with retained items identified so they are protected rather than priced for replacement.",
        ],
      },
      {
        heading: "Retail fit out estimating and repeatable formats",
        paragraphs: [
          "Retail fit out estimating rewards consistency. For roll-out programmes we measure to your standard format - fixtures, counters, signage zones, back-of-house and services interfaces - so stores can be compared like for like and cost drift between sites becomes visible.",
          "Bespoke flagship or hospitality interiors are measured the opposite way, item by item from detail drawings, because standard rates hide exactly the feature items that define those budgets.",
        ],
      },
      {
        heading: "What to send for an interior fit-out takeoff",
        bullets: [
          "General arrangement, reflected ceiling and finishes plans",
          "Partition, door and joinery schedules with details",
          "Finishes specification and landlord base-build information",
          "Services scope split - what your team includes or coordinates",
          "Programme constraints, location and bid deadline",
        ],
        paragraphs: [
          "Concept-stage interiors can be budget-estimated from areas and finish levels, structured so the same spreadsheet matures into a tender estimate as drawings develop.",
        ],
      },
      {
        heading: "How fit out estimating fees are set",
        paragraphs: [
          "Our fee follows floor area, number of trades in scope and detail level. A single-floor office refresh is a compact job; a multi-floor headquarters with bespoke joinery and phased occupation is measured zone by zone.",
          "Send the package for a fixed quote before we start. Subcontract and supplier pricing stays with your relationships, applied to measured quantities in editable form.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can the estimate split by trade for subcontract letting?",
        a: "Yes. Quantities are organised by trade package and by floor or zone, so the same estimate serves subcontract enquiries and client cost reporting.",
      },
      {
        q: "Do you include strip-out of the existing fit-out?",
        a: "Where it is in your scope, strip-out and making-good are measured as their own section, with retained landlord items identified and excluded.",
      },
      {
        q: "Are services included in fit-out scope?",
        a: "Mechanical, electrical and plumbing elements can be measured or listed as coordinated allowances, according to the scope split you give us. The boundary is stated in the estimate.",
      },
      {
        q: "Can you estimate from concept designs?",
        a: "Yes. Budget fit-out estimates are built from areas, partition lengths and finish levels, with allowances labelled so they can be replaced as design detail arrives.",
      },
      {
        q: "Do you handle phased or occupied-building fit-outs?",
        a: "Quantities can be split by phase or zone to match occupation constraints, with protection and out-of-hours preliminaries listed for your pricing.",
      },
    ],
    related: [
      { label: "Ceilings estimating", href: "/trades/ceilings-estimating/", note: "Suspended, acoustic and feature ceilings." },
      { label: "Millwork estimating services", href: "/trades/millwork-joinery-estimating/", note: "Bespoke joinery and cabinetry packages." },
      { label: "Drywall estimating", href: "/trades/drywall-estimating/", note: "Partitions and board systems measured by type." },
      { label: "Samples", href: "/samples/", note: "See how our interior takeoffs are presented." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Fit out estimating", href: "/trades/fit-out-estimating/" },
    ],
  },
  {
    slug: "/trades/fence-gutter-estimating/",
    title: "Fence Estimating | Linden Estimating",
    description:
      "Fence estimating and gutter estimating services for fencing, gates, gutters and downpipes in the US, UK, Canada, Australia and Ireland.",
    eyebrow: "Fencing and rainwater goods",
    h1: "Fence estimating and gutter estimating services",
    intro: [
      "Our fence estimating measures boundary fencing, gates and posts by run and type, while our gutter estimating services schedule eaves gutters, downpipes and rainwater fittings building by building. These are small packages that are often priced from a site walk and a memory, which is exactly how a missing gate or a second downpipe run eats the margin.",
      "We support fencing contractors, roofing firms, builders and property teams across the United States, United Kingdom, Canada, Australia and Ireland. Send site plans, elevations or a measured survey, and we return lengths, counts and component schedules ready for merchant pricing.",
    ],
    sections: [
      {
        heading: "What our fence estimating measures",
        paragraphs: [
          "Fencing is bought as systems - panels, posts, rails, fixings and gates - and installed by the run. We report both views, splitting lengths by fence type and height so a change from timber closeboard to metal railing reprices only the affected boundary.",
        ],
        table: {
          head: ["Item", "How it is measured"],
          rows: [
            ["Fence runs", "Linear length by type, height and material"],
            ["Posts and foundations", "Counted each, by size, with concrete or fixing type"],
            ["Panels, rails and boards", "Counted or length by component and spacing"],
            ["Gates and ironmongery", "Counted each, by size, type and hardware set"],
            ["Gutters and fascias", "Linear length by profile, material and size"],
            ["Downpipes and fittings", "Length and counted fittings - bends, shoes, hoppers, clips"],
          ],
        },
      },
      {
        heading: "Boundary runs, levels and the awkward corners",
        paragraphs: [
          "Site plans rarely show how a fence meets a slope, a step or a neighbouring structure. We measure runs between stated points, schedule changes in height or type, and list stepped or raked sections separately, because those metres cost more than straight flat runs and should not be averaged away.",
          "Removal of existing fencing, vegetation clearance and making-good are separate lines where they are in your scope. If boundaries are shared or ownership is unclear, that is flagged as a client question rather than priced as an assumption.",
        ],
      },
      {
        heading: "Gutter estimating services from elevations and roof plans",
        paragraphs: [
          "Gutters are measured by elevation, with profile, material and size recorded for each run, and downpipes counted with their bends, offsets, shoes and fixings. Valleys, hoppers and rainwater heads are scheduled as discrete items, since a handful of cast fittings can cost more than the straight gutter they connect.",
          "Fascias, soffits and bargeboards are included where they form part of your package, measured by length and width. Access equipment is listed for your pricing rather than assumed, because scaffold, tower or ladder access changes the job completely.",
        ],
      },
      {
        heading: "What to send for fence and gutter quantities",
        bullets: [
          "Site plan or boundary layout with fence types and heights",
          "Elevations or roof plan showing gutter and downpipe positions",
          "Specification for materials, profiles and finishes",
          "Gate sizes, automation or access requirements if any",
          "Photos or survey notes for replacement work, plus deadline",
        ],
        paragraphs: [
          "For replacement work, a marked-up photo set with approximate lengths is enough to start. We state measured assumptions so you can confirm critical dimensions on site before ordering.",
        ],
      },
      {
        heading: "Fee factors for fence and gutter estimating",
        paragraphs: [
          "Our fee follows total length, number of fence or gutter types and site count. A single property boundary is a small commission; housing developments, school perimeters or portfolio gutter replacements are measured plot by plot or building by building.",
          "Send the plans for a fixed quote before work begins. Merchant pricing for panels, posts and rainwater goods stays with your suppliers, applied to the measured schedule.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you measure fencing from a site plan alone?",
        a: "Yes, where boundaries and fence types are shown. Runs are split by type and height, with gates and posts counted, and assumptions stated where levels are not shown.",
      },
      {
        q: "Are gates and hardware included?",
        a: "Yes. Pedestrian, vehicle and sliding gates are counted by size and type with hinges, latches, locks and automation listed where specified.",
      },
      {
        q: "Do gutter quantities include fittings and downpipes?",
        a: "Yes. Bends, offsets, shoes, hoppers, brackets and clips are counted alongside gutter and downpipe lengths, by profile and material.",
      },
      {
        q: "Can you cover multiple properties or plots?",
        a: "Yes. Quantities can be scheduled per plot, house type or building, which suits housing developments and portfolio maintenance pricing.",
      },
      {
        q: "Is removal of existing fence or gutter included?",
        a: "Removal and disposal are measured as separate lines where they are in your scope, so replacement pricing is transparent.",
      },
    ],
    related: [
      { label: "Landscaping estimating services", href: "/trades/landscaping-estimating/", note: "Planting, paving and external works packages." },
      { label: "Roofing estimating", href: "/trades/roofing-estimating/", note: "Roof coverings measured with rainwater goods." },
      { label: "Groundworks estimating", href: "/trades/groundworks-estimating/", note: "Below-ground drainage the downpipes connect to." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send plans or surveys for a fixed fee." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Fence and gutter estimating", href: "/trades/fence-gutter-estimating/" },
    ],
  },
];
