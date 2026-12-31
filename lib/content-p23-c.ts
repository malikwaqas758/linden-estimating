import type { PageContent } from "./types";

export const p23cPages: PageContent[] = [
  {
    slug: "/trades/painting-estimating/",
    title: "Painting Estimating Services | Linden Estimating",
    description:
      "Painting estimating services measured by square foot, coat and substrate for US, UK, Canada, Australia and Ireland. Send drawings for a fixed quote.",
    eyebrow: "Trade estimating",
    h1: "Painting estimating services measured by area, coat and substrate",
    intro: [
      "Our painting estimating services measure walls, ceilings, trim, doors and exterior surfaces from your drawings, split by substrate, finish and number of coats. Instead of a single square-foot rate stretched over the whole job, you get quantities a painting contractor can price, order from and defend when a client asks what is included.",
      "Painting looks simple until prep, access and colour changes enter the picture. We separate primer from finish coats, flat wall area from fiddly trim, and interior work from exterior elevations, then note every assumption in plain language. We work remotely for clients across the United States, United Kingdom, Canada, Australia and Ireland, with scope and format confirmed in writing before we start.",
    ],
    sections: [
      {
        heading: "What our painting estimating services include",
        paragraphs: [
          "Every measure starts from the finish schedule and elevations, not from floor area alone. Room by room, or elevation by elevation, we record the coated area, the system specified and the coats required, so a two-coat eggshell wall never gets priced as if it were a one-coat refresh.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Coated areas", "Walls, ceilings and soffits in SF or m2, by room, floor or elevation"],
            ["Trim and doors", "Linear lengths for skirting, architrave and rails, plus door counts by type"],
            ["Coating system", "Primer, undercoat and finish coats separated, with product type noted"],
            ["Prep allowances", "Filling, sanding, masking and protection listed where the spec calls for it"],
            ["Assumptions list", "Openings deducted or not, access basis and exclusions stated clearly"],
          ],
        },
      },
      {
        heading: "How we measure walls, ceilings and trim",
        paragraphs: [
          "Wall area is measured from floor plans and ceiling heights, checked against elevations and sections where heights step or rake. Large openings such as glazed screens and roller doors are deducted, while small openings are treated consistently and the basis is stated, because that single convention can move a painting quantity more than most people expect.",
          "Trim is measured by linear length rather than folded into wall area, and doors are counted by type and size, including frames where they are painted. Stair balustrades, radiators, exposed pipework and structural steel are itemised separately when they fall in the painting package, so nothing hides inside a rate that was never meant to carry it.",
        ],
      },
      {
        heading: "Coats, primer and surface preparation",
        paragraphs: [
          "A coat is not just paint. It is labour, drying time, masking and a return visit, so we count primer, mist coats on new plaster, undercoats and finish coats as separate lines tied to the specification. Where the spec names a system, we follow it. Where it is silent, we state the system we have assumed and flag it for your confirmation.",
          "Preparation is where painting bids are won and lost. Filling and sanding new drywall, washing down existing surfaces, treating stains, and protecting floors and fittings all take hours that a bare area rate misses. If your scope includes heavy prep on a renovation, tell us the condition of the surfaces and we will allow for it openly rather than burying it.",
        ],
      },
      {
        heading: "Interior, exterior and access considerations",
        paragraphs: [
          "Exterior painting brings elevations, render, cladding, fascias and soffits into the measure, along with the access question. We note whether quantities assume ladder, tower or scaffold access, and whether access equipment sits in your package or someone else's, because double-counting scaffold is as costly as forgetting it.",
          "Colour changes and feature walls are separated where drawings show them, since a dark colour over a light base can need an extra coat. Multi-unit work, such as apartment blocks or hotel floors, is measured by unit type and multiplied out, with corridors, lobbies and back-of-house areas kept apart so you can phase the work and price each phase cleanly.",
        ],
      },
      {
        heading: "What to send us for a painting measure",
        paragraphs: [
          "The cleaner the finish information, the cleaner the quantities. If all you have is a floor plan and a walkthrough description for a repaint, send that too and we will tell you what we can measure and what will rest on stated assumptions.",
        ],
        bullets: [
          "Floor plans, elevations and sections showing ceiling heights",
          "Finish schedule or specification naming paint systems and coats",
          "Door and window schedules, if trim and frames are in scope",
          "Notes on surface condition, colours and any feature walls",
          "Project location, bid deadline and the format you need back",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you deduct doors and windows from wall area?",
        a: "Large openings are deducted and the treatment of smaller openings is stated in the assumptions, so you can adjust the convention to match how you price. Consistency and a written basis matter more than any single rule.",
      },
      {
        q: "Can you estimate a repaint without full drawings?",
        a: "Often, yes. Floor plans, room dimensions, ceiling heights and a description of surface condition can be enough for a measured repaint estimate, with assumptions listed where information is thin.",
      },
      {
        q: "Do quantities include paint material volumes?",
        a: "We can convert coated areas into approximate paint volumes using coverage rates you supply or the manufacturer data for a named product. Coverage varies with substrate and application, so volumes are labelled as estimates for ordering, not guarantees.",
      },
      {
        q: "Can you split the estimate by floor, unit or phase?",
        a: "Yes. Quantities can be grouped by room, floor, apartment type, building or phase, which helps with programming crews and with interim valuations on larger jobs.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the drawings and we reply with a fixed quote for the estimating work itself before you commit. The quote depends on size, number of finishes and how much detail the documents carry.",
      },
    ],
    related: [
      { label: "Drywall estimating", href: "/trades/drywall-estimating/", note: "Board, framing and finishing quantities that sit before paint." },
      { label: "Insulation estimating services", href: "/trades/insulation-envelope-estimating/", note: "Envelope quantities measured by area, thickness and R-value." },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities across trades, ready for your own pricing." },
      { label: "All trade estimating", href: "/trades/", note: "See the full list of trades we measure and price." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Painting estimating services", href: "/trades/painting-estimating/" },
    ],
  },
  {
    slug: "/trades/insulation-envelope-estimating/",
    title: "Insulation Estimating Services | Linden Estimating",
    description:
      "Insulation estimating services by area, thickness and R-value for walls, roofs and floors in the US, UK, CA, AU and IE. Send drawings for a fixed quote.",
    eyebrow: "Trade estimating",
    h1: "Insulation estimating services by area, thickness and R-value",
    intro: [
      "Our insulation estimating services measure wall, roof and floor insulation from your drawings and details, split by product type, thickness and R-value. You receive areas in square feet or square metres that match the build-ups specified, rather than a single lump allowance that falls apart the moment a supplier asks what thickness goes where.",
      "Insulation sits inside assemblies, so the measure has to read sections and details, not just plans. We track cavity batts, rigid boards, blown-in and spray products separately, note vapour barriers and membranes where they belong to the package, and flag details the drawings leave unresolved. Clients across the United States, United Kingdom, Canada, Australia and Ireland use the quantities for bids, orders and compliance checks.",
    ],
    sections: [
      {
        heading: "What our insulation estimating services include",
        paragraphs: [
          "Each assembly is measured on its own terms: the stud wall, the roof deck, the floor over an unheated space. Product, thickness and target R-value or U-value are recorded against every area, so substitutions can be priced without re-measuring the building.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Insulation areas", "SF or m2 by assembly, location and product type"],
            ["Thickness and R-value", "Specified thickness and thermal performance noted per line"],
            ["Membranes and barriers", "Vapour barrier, air barrier and sarking areas where in scope"],
            ["Accessories", "Tapes, fixings, baffles and edge trims allowed for where detailed"],
            ["Assumptions list", "Framing deductions, waste basis and exclusions stated clearly"],
          ],
        },
      },
      {
        heading: "Measuring batts, boards and blown-in products",
        paragraphs: [
          "Cavity batts are measured as the net insulated area of the wall or ceiling, with the framing factor handled openly. Studs and joists occupy part of that area, and whether you order to gross or net area is a commercial decision, so we state the basis and can show both figures side by side if that helps your ordering.",
          "Rigid boards are measured by area and thickness, including tapered roof systems where thickness varies across the fall. Blown-in attic and cavity work is measured by area and depth, converted to volume where your supplier prices that way, and spray foam by area and specified thickness with the substrate noted.",
        ],
      },
      {
        heading: "R-values, U-values and code-driven thickness",
        paragraphs: [
          "Thermal requirements differ by climate zone and country, from R-value targets in North America to U-value limits in the UK and Ireland. We measure what the drawings and specification call for and record the stated performance against each line. If a detail looks short of the stated target, we raise it as a clarification rather than quietly thickening the measure.",
          "Where you are value-engineering, the split by assembly makes alternatives easy to test. Swap a board product, add a layer, or move insulation from between studs to a continuous external layer, and the affected quantities are already isolated, so repricing takes minutes instead of a fresh takeoff.",
        ],
      },
      {
        heading: "Envelope details that change the quantity",
        paragraphs: [
          "The edges are where insulation quantities leak. Slab edge insulation, perimeter upstands, parapet wraps, window reveal returns and insulation around structural penetrations are all measured where details show them, because together they can add a meaningful share to a board order.",
          "Air barriers and vapour control layers are measured with laps and sealing in mind, and we note where they turn up walls or wrap openings. If the envelope package also carries cladding support, battens or sheathing, tell us the boundary and we will keep the quantities in the right package so trades do not double up.",
        ],
      },
      {
        heading: "What to send us for an insulation measure",
        paragraphs: [
          "Sections and assembly details matter more than pretty plans for this trade. If the specification names products, send it. If it only states performance targets, send those and we will measure to the target and say so.",
        ],
        bullets: [
          "Plans, sections and wall, roof and floor build-up details",
          "Specification or schedule naming products, thickness and R-value",
          "Energy compliance report or target U-values, if issued",
          "Notes on package boundaries for membranes, sheathing and cladding",
          "Project location, bid deadline and required spreadsheet format",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you allow for waste and cutting?",
        a: "Only where agreed, and always labelled. We can deliver net measured areas, areas with a stated waste percentage, or both, so ordering decisions rest on numbers you understand.",
      },
      {
        q: "Can you measure insulation for a retrofit or upgrade?",
        a: "Yes, where existing construction is described or surveyed. Attic top-ups, cavity fill and external wall insulation can all be measured, with assumptions stated where the existing build-up is not fully known.",
      },
      {
        q: "Will you check whether thickness meets code?",
        a: "We record the specified thickness and stated R-value or U-value and flag obvious mismatches as clarifications. Formal energy compliance sign-off remains with your designer or energy assessor.",
      },
      {
        q: "Can quantities be split by building, floor or unit type?",
        a: "Yes. Multi-unit and phased projects can be measured by unit type and multiplied out, with common areas kept separate for programming and valuation.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the drawings and details and we reply with a fixed quote for the estimating work before you commit. Scope, format and turnaround are confirmed in that written quote.",
      },
    ],
    related: [
      { label: "Waterproofing estimating services", href: "/trades/waterproofing-estimating/", note: "Membranes and coatings measured with laps, upstands and details." },
      { label: "Drywall estimating", href: "/trades/drywall-estimating/", note: "Stud, board and ceiling quantities alongside the envelope." },
      { label: "Residential construction estimating services", href: "/projects/residential-estimating/", note: "Whole-house measures where insulation is one package among many." },
      { label: "All trade estimating", href: "/trades/", note: "See the full list of trades we measure and price." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Insulation estimating services", href: "/trades/insulation-envelope-estimating/" },
    ],
  },
  {
    slug: "/trades/waterproofing-estimating/",
    title: "Waterproofing Estimating Services | Linden Estimating",
    description:
      "Waterproofing estimating services for roofs, basements and wet areas, measured by membrane area and detail. Remote support across the US, UK, CA, AU and IE.",
    eyebrow: "Trade estimating",
    h1: "Waterproofing estimating services for roofs, basements and wet areas",
    intro: [
      "Our waterproofing estimating services measure membranes, coatings and sheet systems from your drawings and details, by area, system and location. Flat roofs, below-ground walls, balconies, podium decks and wet rooms are each measured on their own terms, with laps, upstands and penetrations counted rather than hoped for.",
      "Waterproofing failures usually start at a detail, and so do waterproofing cost overruns. We read the details as carefully as the plans, separate horizontal field area from vertical upstands, and list the trims, drains and terminations that turn a membrane area into a complete system. We work remotely across the United States, United Kingdom, Canada, Australia and Ireland, with a fixed quote agreed before measuring starts.",
    ],
    sections: [
      {
        heading: "What our waterproofing estimating services include",
        paragraphs: [
          "Every system is measured separately, because a torch-on roof membrane, a liquid-applied balcony coating and a bentonite below-ground system share almost nothing except the word waterproofing. Areas carry the product type and build-up so supplier quotes can be compared like for like.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Membrane areas", "SF or m2 by system, location and substrate"],
            ["Upstands and laps", "Vertical areas, lap allowances and fillets shown separately"],
            ["Details count", "Drains, outlets, penetrations, corners and terminations itemised"],
            ["Protection layers", "Protection board, drainage mat and screed areas where in scope"],
            ["Assumptions list", "Substrate preparation basis, exclusions and clarifications listed"],
          ],
        },
      },
      {
        heading: "Roofs, decks and balconies measured properly",
        paragraphs: [
          "Flat roof area is the starting point, not the answer. Parapet upstands, kerbs around rooflights and plant, tapered insulation falls and perimeter trims all add material and labour. We measure field area, upstand area and detail counts separately, so a roof full of penetrations does not price like an empty warehouse roof of the same size.",
          "Balconies and podium decks bring thresholds, drainage channels and edge details into the measure. Where the waterproofing sits under paving or decking on pedestals, we note the build-up and keep protection layers in the right package, so the membrane contractor and the paving contractor are not both pricing the same layer.",
        ],
      },
      {
        heading: "Below-ground and basement waterproofing",
        paragraphs: [
          "Below-ground work is measured from foundation plans and sections: wall areas by height, slab or raft areas, kickers, pile caps and the junctions between them. Water bars, hydrophilic strips and joint tapes are measured by linear length where details show them, because joints are where below-ground systems earn their keep.",
          "Cavity drain membrane systems for basements are measured by wall and floor area with channels, sumps and pumps counted where specified. If the design relies on a performance grade for the space, tell us the grade and we will make sure the measured system matches the drawings that claim to achieve it, flagging gaps as clarifications.",
        ],
      },
      {
        heading: "Wet rooms, tanks and specialist coatings",
        paragraphs: [
          "Bathrooms, showers, commercial kitchens and plant rooms are measured by floor area with wall upstands to the heights specified, plus linear lengths at baths, trays and floor wastes. In multi-unit buildings we measure by unit type and multiply out, keeping communal wet areas separate.",
          "Liquid-applied and cementitious coatings are measured by area and number of coats, with reinforcement fabric at corners and cracks allowed for where the system requires it. For tanks, pits and bunded areas we measure internal surfaces from sections, including coves and penetrations, and state the chemical or water exposure basis taken from the specification.",
        ],
      },
      {
        heading: "What to send us for a waterproofing measure",
        paragraphs: [
          "Details decide this trade. A roof plan without parapet and outlet details can still be measured, but the assumptions list will be longer, and we would rather shorten it with your drawings than lengthen it with our guesses.",
        ],
        bullets: [
          "Roof, basement and wet-area plans with sections and details",
          "Specification naming membrane or coating systems and build-ups",
          "Drainage layouts showing outlets, channels and penetrations",
          "Notes on substrate, preparation and who supplies protection layers",
          "Project location, bid deadline and required submission format",
        ],
      },
    ],
    faqs: [
      {
        q: "Do membrane areas include laps and waste?",
        a: "We show net area and lap or waste allowances separately where agreed, so you can order and price from figures you understand rather than a blended number.",
      },
      {
        q: "Can you measure waterproofing from a specification only?",
        a: "A specification without drawings is rarely enough, because areas and details drive the quantity. Send plans and sections, even preliminary ones, and we will state what rests on assumption.",
      },
      {
        q: "Do you count drains, outlets and penetrations?",
        a: "Yes, where drawings show them. Detail counts are itemised because each outlet, corner and penetration carries material and labour well beyond its share of field area.",
      },
      {
        q: "Can you split quantities by roof, level or building?",
        a: "Yes. Quantities can be grouped by roof area, basement level, unit type or phase to suit programming, ordering and interim valuations.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the drawings and specification and we reply with a fixed quote for the estimating work itself. Scope and turnaround are confirmed in writing before we start.",
      },
    ],
    related: [
      { label: "Insulation estimating services", href: "/trades/insulation-envelope-estimating/", note: "Roof and wall insulation measured alongside the membrane." },
      { label: "Fireproofing estimating services", href: "/trades/fireproofing-estimating/", note: "Steel protection measured by area, thickness and rating." },
      { label: "Commercial estimating services", href: "/projects/commercial-estimating/", note: "Whole-project measures for commercial buildings and fit-outs." },
      { label: "All trade estimating", href: "/trades/", note: "See the full list of trades we measure and price." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Waterproofing estimating services", href: "/trades/waterproofing-estimating/" },
    ],
  },
  {
    slug: "/trades/fireproofing-estimating/",
    title: "Fireproofing Estimating Services | Linden Estimating",
    description:
      "Fireproofing estimating services for structural steel, measured by surface area, thickness and fire rating. Remote support across the US, UK, CA, AU and IE.",
    eyebrow: "Trade estimating",
    h1: "Fireproofing estimating services for structural steel and decks",
    intro: [
      "Our fireproofing estimating services measure spray-applied fire resistive material, intumescent coatings and board encasement from your structural drawings, by steel surface area, required thickness and fire rating. Beams, columns, bracing and metal deck are each measured on their own geometry, so material quantities follow the steel that is actually there.",
      "Fireproofing quantity lives and dies on section sizes. A heavy column and a light beam of the same length present very different surface areas and often need different thicknesses for the same rating. We work from framing plans, sections and steel schedules, record the rating and thickness basis against every line, and flag members the documents leave unclear. Clients in the United States, United Kingdom, Canada, Australia and Ireland use the measure for bids and material orders.",
    ],
    sections: [
      {
        heading: "What our fireproofing estimating services include",
        paragraphs: [
          "Quantities are built member by member or by member group, then summarised by rating, thickness and floor or zone. That structure lets you price labour and material separately and reprice quickly if the specified product or rating changes during tender.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Steel surface areas", "SF or m2 by member type, section size and location"],
            ["Thickness and rating", "Required thickness and fire rating recorded against each line"],
            ["Deck areas", "Metal deck soffit areas by profile and rating where in scope"],
            ["Material quantities", "Bags, volume or coating litres derived where you supply coverage data"],
            ["Assumptions list", "Masking, overspray, access basis and exclusions stated clearly"],
          ],
        },
      },
      {
        heading: "Measuring beams, columns and bracing by surface area",
        paragraphs: [
          "Surface area is calculated from section perimeters and member lengths taken from framing plans and elevations. Where steel schedules list weights and sizes, we cross-check lengths against the plans and raise conflicts instead of choosing silently. Connections, base plates and stiffeners are allowed for on a stated basis.",
          "Three-sided and four-sided exposure matters. A beam supporting a slab is usually protected on three sides, a free-standing column on four, and the difference flows straight into material quantity. We record the exposure basis per member group so your applicator can see exactly what the measure assumes.",
        ],
      },
      {
        heading: "Thickness, ratings and product requirements",
        paragraphs: [
          "Required thickness depends on the rating, the section factor and the tested product, so we never invent it. Send the fire strategy, the specified product or the thickness schedule and we will measure to it, line by line. If thickness must be derived from manufacturer tables, tell us the product and we will state the table basis used.",
          "Intumescent coatings are measured by surface area with dry film thickness noted, and primer and topcoat areas separated where the system requires them. Board encasement is measured by area and layers, including framing or fixing allowances where details show them. Keeping systems apart avoids the classic error of pricing board rates over spray quantities.",
        ],
      },
      {
        heading: "Access, masking and overspray allowances",
        paragraphs: [
          "Spray work needs access, masking of adjacent surfaces and tolerance for overspray and rebound. We note the access basis the quantities assume, such as lift, scaffold or deck-level working, and whether masking and cleanup sit inside your package. Those lines are small on paper and large on site if nobody owns them.",
          "Existing buildings add surface preparation: removing failed material, priming bare steel and working around services already installed. If your project is a retrofit or repair programme, send survey information or photographs and we will separate preparation quantities from new application so the risk is visible in the price.",
        ],
      },
      {
        heading: "What to send us for a fireproofing measure",
        paragraphs: [
          "Structural drawings and the fire requirement are the two essentials. A framing plan without a rating, or a rating without section sizes, forces assumptions that a single extra document can remove.",
        ],
        bullets: [
          "Structural framing plans, sections and steel schedules",
          "Fire strategy or specification stating ratings by element",
          "Specified product, thickness schedule or manufacturer tables",
          "Deck profiles and soffit areas where deck protection is in scope",
          "Project location, bid deadline and required spreadsheet format",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you calculate material quantities as well as areas?",
        a: "Yes, where you supply the product and its coverage or density data. Areas remain the primary measure, and derived bag, volume or litre quantities are labelled with the coverage basis used.",
      },
      {
        q: "What if the thickness schedule is not issued yet?",
        a: "We can measure surface areas by member and rating so pricing can proceed, then apply thicknesses when the schedule lands. The measure stays valid because area and thickness are kept as separate lines.",
      },
      {
        q: "Do you measure intumescent paint and board systems too?",
        a: "Yes. Spray-applied material, intumescent coatings and board encasement are each measured in the units that suit them, and mixed-system projects are split so each applicator prices their own scope.",
      },
      {
        q: "Can quantities be split by floor or zone?",
        a: "Yes. Splitting by level, grid zone or phase is common on larger frames and helps with programming access equipment and interim valuations.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the structural drawings and fire requirements and we reply with a fixed quote for the estimating work before you commit to anything.",
      },
    ],
    related: [
      { label: "Waterproofing estimating services", href: "/trades/waterproofing-estimating/", note: "Membrane systems measured by area, laps and detail count." },
      { label: "Industrial estimating services", href: "/projects/industrial-estimating/", note: "Warehouse and process building measures, steel frame included." },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities across trades for your own pricing." },
      { label: "All trade estimating", href: "/trades/", note: "See the full list of trades we measure and price." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Fireproofing estimating services", href: "/trades/fireproofing-estimating/" },
    ],
  },
  {
    slug: "/projects/industrial-estimating/",
    title: "Industrial Estimating Services | Linden Estimating",
    description:
      "Industrial estimating services for warehouses, factories and process buildings across the US, UK, CA, AU and IE. Send drawings for a fixed quote first.",
    eyebrow: "Project estimating",
    h1: "Industrial estimating services for warehouses and process buildings",
    intro: [
      "Our industrial estimating services measure and price warehouses, distribution centres, factories and process buildings from your drawings, trade by trade. Earthworks, slabs, steel frame, cladding, roofing, docks and internal services are built up as separate packages, so you can see where the money sits before a single rate is applied.",
      "Industrial buildings reward estimators who read the operational brief, not just the shell. Floor loadings, dock equipment, crane rails, process drainage and power capacity all carry cost that a square-foot rate glosses over. We work remotely for clients in the United States, United Kingdom, Canada, Australia and Ireland, confirm scope in writing, and deliver editable spreadsheets your team can adjust and submit.",
    ],
    sections: [
      {
        heading: "What our industrial estimating services include",
        paragraphs: [
          "The measure follows the way industrial work is procured: civil and groundworks, substructure, frame, envelope, internal fit-out and services, with external works and yard areas kept visible rather than folded into a building rate.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured takeoff", "Quantities by trade and package, in editable spreadsheet format"],
            ["Priced estimate", "Line items with units and rates on a stated pricing basis"],
            ["Package summary", "Totals for civils, frame, envelope, services and externals"],
            ["Assumptions register", "Ground conditions, loadings and exclusions listed openly"],
            ["Clarification list", "Gaps and conflicts in the documents raised early"],
          ],
        },
      },
      {
        heading: "Warehouses and distribution buildings",
        paragraphs: [
          "A warehouse estimate stands on the slab, the frame and the envelope. We measure slab thickness, reinforcement, joints and floor finish against the specified loading, steel tonnage or member quantities from framing drawings, and cladding and roofing areas with rooflights, gutters and trims itemised. Dock levellers, sectional doors, shelters and barriers are counted, not assumed.",
          "Clear height, column grid and sprinkler requirements change cost quickly, so the estimate records the basis for each. If you are comparing two layouts or a speculative shell against a fitted unit, the package structure lets you test the difference without rebuilding the whole estimate.",
        ],
      },
      {
        heading: "Factories and process areas",
        paragraphs: [
          "Process buildings add pits, trenches, machine bases, bunds, chemical drainage and heavy services to the shell. We measure those elements from layouts and sections, separate landlord shell from tenant process scope, and flag where equipment supply sits with others so installation allowances are not double-counted.",
          "Services carry real weight in industrial work: high-capacity power, compressed air, process pipework, extraction and fire systems. Where services drawings are developed, we measure them. Where they are performance-specified, we state the allowance basis plainly so your bid qualifications write themselves.",
        ],
      },
      {
        heading: "Groundworks, yards and external works",
        paragraphs: [
          "Industrial sites live or die on their yards. We measure cut and fill where levels are given, sub-base and pavement build-ups for HGV areas, drainage runs and attenuation, fencing, gates and external lighting bases. Truck courts, trailer parking and car parking are separated because their build-ups and costs differ.",
          "Ground risk is stated, never hidden. If a geotechnical report is issued, send it and the estimate will reflect its recommendations for foundations and slab support. If it is not, foundation quantities rest on stated assumptions that you can qualify in your submission.",
        ],
      },
      {
        heading: "What to send us for an industrial estimate",
        paragraphs: [
          "Even a concept layout with a clear brief can support a structured budget estimate, provided everyone is honest about the design stage. The more developed the drawings, the more of the estimate is measured rather than allowed for.",
        ],
        bullets: [
          "Site plan, floor plans, elevations and sections",
          "Structural and civil drawings, plus geotechnical report if issued",
          "Specification or brief covering loadings, docks and services capacity",
          "Process layouts and equipment schedules, if they drive the design",
          "Project location, bid deadline and required submission format",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you estimate a warehouse shell only, without fit-out?",
        a: "Yes. Shell, core and external works can be measured as a standalone package, with tenant fit-out excluded or shown as a separate option if you want both views.",
      },
      {
        q: "Do you measure steel tonnage?",
        a: "Where framing drawings or schedules allow, we measure member quantities and derive tonnage on a stated basis. If the frame is design-and-build by a steel subcontractor, we can structure the estimate for their quotations instead.",
      },
      {
        q: "Can you work from concept drawings for a feasibility budget?",
        a: "Yes. Early-stage estimates separate measured items from allowances and state the design stage behind every number, so a feasibility figure is never mistaken for a tender price.",
      },
      {
        q: "Will the estimate separate civils from building work?",
        a: "Yes. Groundworks, drainage and external works are summarised as their own packages, which suits both procurement and cash-flow planning on industrial sites.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the drawings and brief and we reply with a fixed quote for the estimating work itself. Scope, format and turnaround are confirmed in writing before we start.",
      },
    ],
    related: [
      { label: "Fireproofing estimating services", href: "/trades/fireproofing-estimating/", note: "Steel protection measured by area, thickness and rating." },
      { label: "Commercial estimating services", href: "/projects/commercial-estimating/", note: "Offices, retail and mixed-use buildings measured by package." },
      { label: "Estimating services for general contractors", href: "/for/general-contractors/", note: "Bid support structured around your tender programme." },
      { label: "Construction estimating services", href: "/services/construction-estimating/", note: "The full remote estimating service, trade by trade." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects/commercial-estimating/" },
      { label: "Industrial estimating services", href: "/projects/industrial-estimating/" },
    ],
  },
  {
    slug: "/for/builders/",
    title: "Estimating Services for Builders | Linden Estimating",
    description:
      "Estimating services for builders who need measured quantities and priced bids without a full-time estimator. Remote support across the US, UK, CA, AU and IE.",
    eyebrow: "Who we help",
    h1: "Estimating services for builders with more bids than hours",
    intro: [
      "Our estimating services for builders give small and mid-sized building firms a measured, priced bid without carrying a full-time estimator. You send the drawings and the deadline, we return quantities and line items in an editable spreadsheet, and you apply your own margins, prelims and judgement before the bid goes out.",
      "Most builders we help are good at building and short on evenings. Bid invitations arrive faster than they can be priced properly, and the choice becomes guessing, declining work, or pricing at midnight. A remote estimator breaks that cycle: you keep bidding, keep building, and still know what each job should cost. We work across the United States, United Kingdom, Canada, Australia and Ireland, with a fixed quote agreed before work starts.",
    ],
    sections: [
      {
        heading: "What our estimating services for builders include",
        paragraphs: [
          "The deliverable is built around how builders actually price: trade packages you can send to subcontractors, material quantities you can send to merchants, and a summary that shows labour, materials, plant and prelims separately rather than one blended figure.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured takeoff", "Quantities by trade and area, in editable spreadsheet format"],
            ["Priced estimate", "Line items with units, quantities and rates you can adjust"],
            ["Subcontractor packages", "Scope split so trades can quote their own sections"],
            ["Material schedules", "Key quantities formatted for merchant or supplier pricing"],
            ["Assumptions list", "Exclusions, allowances and document gaps stated clearly"],
          ],
        },
      },
      {
        heading: "A workflow that fits around site work",
        paragraphs: [
          "You upload or email the drawings, tell us the deadline and anything you already know about the job, and we reply with a fixed quote for the estimating work. Approve it and we measure, raising clarification questions early while there is still time to ask the client or architect.",
          "Delivery is editable, never locked. If your bricklayer gives you a keener rate or your merchant sharpens a timber price, you change the line and the totals follow. If drawings are revised mid-bid, send the addendum and we will measure the change and show what moved, so you are never re-pricing the whole job from scratch.",
        ],
      },
      {
        heading: "Houses, extensions and small commercial work",
        paragraphs: [
          "Typical builder work spans new houses, extensions, renovations, conversions and small commercial units. Each carries different risk: ground conditions on a new build, existing structure on a renovation, services capacity on a conversion. The estimate separates measured work from allowances so those risks are priced consciously, not absorbed silently.",
          "Repeat house types are measured once and adapted per plot, with plot-specific externals, drainage runs and foundation variations adjusted each time. That keeps multi-plot pricing consistent and makes variations during the build far easier to value, because the original measure is there to compare against.",
        ],
      },
      {
        heading: "Your rates, your margins, your bid",
        paragraphs: [
          "We can price using your own labour rates, subcontractor quotes and merchant prices if you send them, or state a clear pricing basis for you to check against local knowledge. Either way, overheads, profit and risk allowances remain yours to set. The final number and the decision to submit stay with you, which is exactly where they belong.",
          "Over time, your rates and preferences carry from job to job, so each estimate starts closer to how your firm actually builds. Send feedback after a bid, win or lose, and the next estimate gets sharper. That loop is worth more than any single takeoff.",
        ],
      },
      {
        heading: "What to send us to get started",
        paragraphs: [
          "A full tender pack is ideal, but planning drawings with a specification or a detailed brief can support a structured budget price. Tell us the stage honestly and we will match the estimate to it, labelling allowances as allowances.",
        ],
        bullets: [
          "Drawings in PDF or CAD, plus specification if issued",
          "Project location, bid deadline and submission format",
          "Site information: access, ground conditions, services, constraints",
          "Your rates, subcontractor quotes or merchant prices, if available",
          "Anything you plan to price yourself or exclude from the bid",
        ],
      },
    ],
    faqs: [
      {
        q: "I am a small builder. Is this service worth it for one job?",
        a: "If a single bid takes your evenings for a week, or a missed quantity could wipe out the margin, measured quantities usually pay for themselves. Send the drawings and we will quote a fixed fee first, so you can judge before committing.",
      },
      {
        q: "Can you price using my own rates and supplier prices?",
        a: "Yes, and it is often the best route. Send your labour rates, subcontractor quotes and merchant prices and we will build the estimate around your numbers, flagging anything missing.",
      },
      {
        q: "What if I only need quantities, not pricing?",
        a: "Takeoff-only is a common choice for builders who price in house. You receive measured quantities by trade, ready for your rates and your subcontractor enquiries.",
      },
      {
        q: "Can you help with variations after we win the job?",
        a: "Yes. Because the original measure is structured by trade and area, revised drawings can be re-measured and the change valued against the same basis as the bid.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the drawings and deadline and we reply with a fixed quote for the estimating work itself. Scope and turnaround are confirmed in writing before we start measuring.",
      },
    ],
    related: [
      { label: "Estimating services for general contractors", href: "/for/general-contractors/", note: "Larger bid teams, package procurement and tender programmes." },
      { label: "Residential construction estimating services", href: "/projects/residential-estimating/", note: "Houses and multi-unit residential measured trade by trade." },
      { label: "Estimating for subcontractors", href: "/for/subcontractors/", note: "Single-trade quantities priced for your own tenders." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings and receive a fixed quote for the work." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Estimating services for builders", href: "/for/builders/" },
    ],
  },
  {
    slug: "/for/general-contractors/",
    title: "Estimating Services for General Contractors",
    description:
      "Estimating services for general contractors bidding commercial, industrial and residential work. Measured quantities, priced packages, editable files.",
    eyebrow: "Who we help",
    h1: "Estimating services for general contractors who bid to win work",
    intro: [
      "Our estimating services for general contractors support bid teams that need measured quantities and priced packages across multiple trades, without stretching in-house estimators past breaking point. We measure from your tender documents, structure the estimate by package, and deliver editable files your team can level, adjust and submit.",
      "General contracting bids are won on coverage as much as price. A missed package, an unpriced exclusion or a scope gap between trades can turn a winning bid into a losing job. Our job is to make coverage visible: every trade measured or explicitly excluded, every assumption written down, every clarification raised while the tender period still allows answers. We work remotely across the United States, United Kingdom, Canada, Australia and Ireland.",
    ],
    sections: [
      {
        heading: "What our estimating services for general contractors include",
        paragraphs: [
          "The estimate mirrors how a GC buys the job. Self-performed work is measured in detail, subcontracted packages are structured for quotation and levelling, and general requirements, prelims and allowances sit in their own sections where they can be managed rather than forgotten.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Trade takeoff", "Quantities by CSI division or trade package, fully editable"],
            ["Priced estimate", "Line items with units, quantities and stated rate basis"],
            ["Package scopes", "Subcontractor scope sheets for enquiry and bid levelling"],
            ["General requirements", "Prelims, supervision, temporary works and site setup sections"],
            ["Risk and clarifications", "Exclusions, allowances and document conflicts listed openly"],
          ],
        },
      },
      {
        heading: "Fitting into your tender programme",
        paragraphs: [
          "Send the tender documents, deadline and bid form, and we confirm a fixed quote and a delivery date that leaves your team time to review, level subcontractor returns and set margins. Clarification questions are raised early in the tender period, not discovered the night before submission.",
          "Addenda are handled as measured changes. Each revision is re-measured against the original, with the delta shown separately, so your team can see the cost effect of every addendum and update subcontractor enquiries with confidence. On bid day, the file you submit from is current, not a patchwork of superseded quantities.",
        ],
      },
      {
        heading: "Scope coverage and bid levelling support",
        paragraphs: [
          "The expensive gaps in GC bids sit between trades: who supplies the blocking, who patches after services, who owns the firestopping. Our package scopes draw those boundaries explicitly, and the estimate carries a coverage checklist so unpriced scope is a decision, never an accident.",
          "When subcontractor quotes return, the measured quantities give you a levelling baseline. A low quote that excludes half the package shows up quickly against a complete scope sheet, and a high quote can be challenged line by line. That discipline protects margin far better than hoping the lowest number understood the job.",
        ],
      },
      {
        heading: "Self-perform, design-build and negotiated work",
        paragraphs: [
          "For self-performed concrete, framing or sitework, we measure to the detail your crews and suppliers need, including formwork, reinforcement and waste bases stated openly. For design-build and negotiated projects, we build budget estimates at each design stage, separating measured scope from allowances so the client conversation rests on visible numbers.",
          "Value engineering options are priced as alternates against the base estimate, so owners see the saving and the scope change together. Whether the project is a warehouse, a school, a clinic or a multi-unit residential block, the structure stays consistent and your historical cost data gets cleaner with every bid.",
        ],
      },
      {
        heading: "What to send us for a GC bid",
        paragraphs: [
          "The full tender set is best, including instructions to bidders and the bid form, because format and alternates shape the estimate structure. If documents are still arriving, send what you have and we will confirm what can start now.",
        ],
        bullets: [
          "Drawings, specifications and instructions to bidders",
          "Bid form, alternates, unit prices and submission format",
          "Project location, tender deadline and pre-bid meeting notes",
          "Geotechnical report, survey and existing-conditions information",
          "Your rate library, preferred subcontractors or pricing basis",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you handle multi-trade bids on a tender deadline?",
        a: "That is the core of the service. Scope and delivery date are confirmed in the written quote, and we will tell you plainly if a deadline cannot be met properly rather than delivering a rushed measure.",
      },
      {
        q: "Do you work in CSI divisions or trade packages?",
        a: "Either. Estimates can be structured by CSI MasterFormat divisions, by your own package list, or by trade, and the spreadsheet stays editable so your team can regroup lines as procurement develops.",
      },
      {
        q: "Can you price self-performed work in detail?",
        a: "Yes. Concrete, framing, sitework and other self-performed scopes are measured to crew and supplier level, with labour, material and plant separated where you want that view.",
      },
      {
        q: "Will you sign an NDA for tender documents?",
        a: "Yes. Tender documents are treated as confidential as standard, and we are happy to sign your NDA before documents are shared.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the tender documents and deadline and we reply with a fixed quote for the estimating work itself. Nothing starts until you approve that quote.",
      },
    ],
    related: [
      { label: "Estimating services for builders", href: "/for/builders/", note: "Support sized for small and mid-sized building firms." },
      { label: "Commercial estimating services", href: "/projects/commercial-estimating/", note: "Offices, retail and mixed-use measured by package." },
      { label: "Industrial estimating services", href: "/projects/industrial-estimating/", note: "Warehouses and process buildings, civils to services." },
      { label: "Construction estimating services", href: "/services/construction-estimating/", note: "The full remote estimating service explained." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Estimating services for general contractors", href: "/for/general-contractors/" },
    ],
  },
  {
    slug: "/projects/residential-estimating/",
    title: "Residential Construction Estimating Services",
    description:
      "Residential construction estimating services for houses, apartments and renovations in the US, UK, CA, AU and IE. Measured quantities, priced line items.",
    eyebrow: "Project estimating",
    h1: "Residential construction estimating services, house by house",
    intro: [
      "Our residential construction estimating services measure and price houses, apartment buildings, renovations and conversions from your drawings, trade by trade. Foundations, framing, envelope, services and finishes are built up as separate sections, so a builder, developer or homeowner can see exactly where the budget sits and what drives it.",
      "Residential work looks familiar, which is precisely why it gets under-measured. A kitchen allowance, a bathroom count and a square-foot rate can hide drainage runs, structural steel, window upgrades and site externals. We measure what the drawings show, list what they do not, and deliver an editable estimate you can price, challenge and build from. Clients across the United States, United Kingdom, Canada, Australia and Ireland use the service for bids, budgets and lender submissions.",
    ],
    sections: [
      {
        heading: "What our residential construction estimating services include",
        paragraphs: [
          "The estimate follows the build sequence, from site preparation and foundations through structure and envelope to services, finishes and external works. That order makes cash-flow forecasting and stage-payment schedules far easier to build from the same file.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured takeoff", "Quantities by trade and area, in editable spreadsheet format"],
            ["Priced estimate", "Line items with units, quantities and stated rate basis"],
            ["Room and unit split", "Costs by house type, apartment type or floor where useful"],
            ["Allowances schedule", "Kitchens, bathrooms and finishes allowances shown separately"],
            ["Assumptions list", "Ground conditions, exclusions and document gaps listed"],
          ],
        },
      },
      {
        heading: "New houses and multi-unit developments",
        paragraphs: [
          "Single houses are measured in full, including drainage, service connections, driveways and landscaping where drawings show them. The externals are where residential budgets quietly bleed, so they are never folded into a house rate and forgotten.",
          "Multi-unit schemes are measured by house or apartment type, then multiplied across plots with plot-specific variations for foundations, externals and service runs. Common areas, cores and shared services in apartment buildings are measured separately, which keeps both the development appraisal and the contractor bid honest.",
        ],
      },
      {
        heading: "Renovations, conversions and existing buildings",
        paragraphs: [
          "Work to existing buildings carries unknowns that new build does not: hidden structure, damp, outdated services and previous alterations. We measure the proposed work from drawings, separate demolition and strip-out, and carry provisional allowances for the unknowns on a stated basis rather than pretending they do not exist.",
          "Conversions, such as barns, offices or houses split into flats, add fire separation, sound insulation, new drainage and upgraded services. Those compliance-driven items are measured explicitly, because they are the lines most often missing from a first-pass budget and most painful to discover mid-build.",
        ],
      },
      {
        heading: "Finishes, kitchens and bathrooms without the guesswork",
        paragraphs: [
          "Finishes are measured by area and type: flooring, tiling, painting, joinery and ironmongery, room by room where the schedule allows. Kitchens and bathrooms can be measured in detail from layouts or carried as clearly labelled allowances at budget stage, then replaced with supplier quotes as selections firm up.",
          "Windows and external doors are counted by type and size from schedules, with glazing specification noted, because a single upgrade in glazing performance can move the envelope budget more than any other finish decision. Every allowance in the estimate is labelled, so you always know which numbers are measured and which are placeholders awaiting a choice.",
        ],
      },
      {
        heading: "What to send us for a residential estimate",
        paragraphs: [
          "Planning drawings can support a structured budget. Building-regulations or construction drawings support a bid-ready measure. Tell us which stage you are at and what the number is for, and we will match the estimate to the decision it has to carry.",
        ],
        bullets: [
          "Floor plans, elevations, sections and site plan",
          "Specification, finishes schedule and window schedule if issued",
          "Structural drawings and ground information, where available",
          "Notes on existing building condition for renovation work",
          "Project location, deadline and the format you need back",
        ],
      },
    ],
    faqs: [
      {
        q: "Can homeowners use this service, or only builders?",
        a: "Both. Homeowners use residential estimates to test affordability, compare builder quotes and support lender submissions, while builders and developers use them for bids and appraisals. The measure is the same; the summary is shaped to your decision.",
      },
      {
        q: "Can you estimate from planning drawings only?",
        a: "Yes, as a structured budget with allowances labelled. As design develops, the same estimate can be updated into a measured bid price without starting again.",
      },
      {
        q: "Do you include external works and service connections?",
        a: "Where drawings show them, yes: drainage, driveways, paths, fencing, landscaping and utility connections are measured as their own section rather than hidden in the house cost.",
      },
      {
        q: "Can costs be split by house type or plot?",
        a: "Yes. Multi-unit schemes are measured by type and adjusted per plot, and apartment buildings split by unit type, floor and common areas as needed.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the drawings and tell us what the estimate is for, and we reply with a fixed quote for the estimating work itself before you commit.",
      },
    ],
    related: [
      { label: "Estimating services for builders", href: "/for/builders/", note: "Bid support that fits around running your sites." },
      { label: "Estimating building costs UK", href: "/projects/extension-renovation-estimating/", note: "Extensions and renovations priced in GBP from metric drawings." },
      { label: "Painting estimating services", href: "/trades/painting-estimating/", note: "Finishes measured by area, coat and substrate." },
      { label: "Construction cost estimating", href: "/services/cost-estimating/", note: "Priced estimates for budgets, bids and feasibility." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects/commercial-estimating/" },
      { label: "Residential construction estimating services", href: "/projects/residential-estimating/" },
    ],
  },
  {
    slug: "/projects/commercial-estimating/",
    title: "Commercial Estimating Services | Linden Estimating",
    description:
      "Commercial estimating services for offices, retail, hospitality and mixed-use buildings across the US, UK, CA, AU and IE. Send drawings for a fixed quote.",
    eyebrow: "Project estimating",
    h1: "Commercial estimating services for offices, retail and mixed-use",
    intro: [
      "Our commercial estimating services measure and price offices, retail units, hospitality, healthcare and mixed-use buildings from your drawings, package by package. Structure, envelope, services and fit-out are separated, so developers, contractors and tenants can each see the cost of the scope they actually control.",
      "Commercial projects carry cost in places residential work does not: landlord and tenant boundaries, services capacity, fire strategy, accessibility and phased occupation. We measure what the documents show, state the basis for everything else, and deliver editable spreadsheets that survive contact with procurement. We work remotely across the United States, United Kingdom, Canada, Australia and Ireland, with scope and format confirmed in writing first.",
    ],
    sections: [
      {
        heading: "What our commercial estimating services include",
        paragraphs: [
          "The estimate is structured for commercial procurement: enabling works, substructure, frame, envelope, internal construction, services and fit-out as distinct packages, with prelims and general requirements visible rather than spread invisibly across rates.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured takeoff", "Quantities by trade package, in editable spreadsheet format"],
            ["Priced estimate", "Line items with units, quantities and stated rate basis"],
            ["Package summary", "Totals by structure, envelope, services and fit-out"],
            ["Shell and fit-out split", "Landlord works separated from tenant scope where required"],
            ["Assumptions register", "Exclusions, allowances and document gaps listed openly"],
          ],
        },
      },
      {
        heading: "Offices and workplace fit-out",
        paragraphs: [
          "Office estimates separate base build from fit-out, because the two are funded, procured and valued differently. Partitions, ceilings, raised floors, small power, data, lighting and HVAC distribution are measured by area and count, with meeting rooms, focus rooms and breakout spaces identified so cost per workstation can be tested.",
          "Refurbishment of occupied or previously fitted space adds strip-out, making good and services adaptation. We measure demolition and reinstatement explicitly, and flag where existing services information is thin, because adapting unknown plant is where fit-out budgets come unstuck.",
        ],
      },
      {
        heading: "Retail, hospitality and customer-facing space",
        paragraphs: [
          "Retail and hospitality work is frontage, services and programme. Shopfronts, signage zones, extraction, refrigeration, drainage for food use and out-of-hours working constraints all carry cost that a floor-area rate misses. We measure the fit-out elements from layouts and elevations and carry specialist items as labelled allowances until supplier quotes land.",
          "Multi-site rollouts are measured from a prototype, then adapted per location for size, existing condition and landlord requirements. That gives a consistent cost model across sites and makes each store or restaurant budget comparable, which is exactly what a rollout programme needs.",
        ],
      },
      {
        heading: "Mixed-use and phased commercial projects",
        paragraphs: [
          "Mixed-use buildings combine residential, commercial and parking in one structure, and the estimate has to keep those uses apart for funding, valuation and procurement. Shared structure and services are apportioned on a stated basis, so no use quietly subsidises another in the numbers.",
          "Phasing and occupation constraints are priced as visible sections: temporary works, segregation, out-of-hours premiums and phased handovers. If the programme drives cost, the estimate should say so in its own lines, where it can be negotiated, rather than hiding inside trade rates where it cannot.",
        ],
      },
      {
        heading: "What to send us for a commercial estimate",
        paragraphs: [
          "Concept layouts with an area schedule can support a feasibility budget. Tender documents support a bid-ready measure. Tell us the stage and the decision the number must carry, and we will structure the estimate to match.",
        ],
        bullets: [
          "Plans, elevations, sections and area schedules",
          "Specification, services strategy and fire strategy if issued",
          "Landlord and tenant scope split, where the boundary matters",
          "Existing building information for refurbishment projects",
          "Project location, deadline and required submission format",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you separate shell and core from fit-out?",
        a: "Yes, and on commercial work we recommend it. Landlord shell, tenant fit-out and shared services are summarised separately so each party funds and procures its own scope.",
      },
      {
        q: "Do you estimate fit-out only, without base build?",
        a: "Yes. Office, retail and hospitality fit-outs are measured standalone, including strip-out and services adaptation where the space was previously occupied.",
      },
      {
        q: "Can you support a feasibility budget before design is developed?",
        a: "Yes. Early estimates separate measured scope from allowances and state the design stage behind each figure, so a feasibility number is never mistaken for a tender price.",
      },
      {
        q: "Will the estimate work for subcontractor procurement?",
        a: "Yes. Package summaries and scope splits are structured so trades can quote their sections and you can level returns against measured quantities.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the drawings and brief and we reply with a fixed quote for the estimating work itself. Scope and turnaround are confirmed in writing before we start.",
      },
    ],
    related: [
      { label: "Industrial estimating services", href: "/projects/industrial-estimating/", note: "Warehouses and process buildings measured by package." },
      { label: "Estimating services for general contractors", href: "/for/general-contractors/", note: "Bid support structured around your tender programme." },
      { label: "Residential construction estimating services", href: "/projects/residential-estimating/", note: "Houses and apartments measured trade by trade." },
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "Formal BOQs for tendering and contract administration." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects/commercial-estimating/" },
      { label: "Commercial estimating services", href: "/projects/commercial-estimating/" },
    ],
  },
  {
    slug: "/projects/extension-renovation-estimating/",
    title: "Estimating Building Costs UK | Linden Estimating",
    description:
      "Estimating building costs UK extensions and renovations need, in GBP from metric drawings. Planning and building regs context included. Fixed quote first.",
    eyebrow: "UK project estimating",
    h1: "Estimating building costs UK homeowners and builders can plan from",
    intro: [
      "Estimating building costs UK projects actually face means working in pounds sterling, metric units and the reality of planning permission, building regulations and existing houses that rarely match the drawings. Our extension and renovation estimates measure your project from plans and elevations, price it line by line in GBP, and show allowances separately so you can see what is measured and what is still a decision.",
      "Whether you are a homeowner testing whether a rear extension is affordable, a builder pricing a loft conversion, or an architect helping a client set a budget before planning, the structure is the same: groundworks, structure, envelope, services, finishes and externals, each visible. We work remotely, confirm a fixed quote for the estimating work first, and deliver an editable spreadsheet you can take to builders, lenders or your own spreadsheet.",
    ],
    sections: [
      {
        heading: "What estimating building costs UK style includes here",
        paragraphs: [
          "Quantities are measured in metres, square metres and cubic metres from your drawings, and priced in GBP on a stated basis. Regional variation across the UK is real, so tell us where the property is and whether you want rates reflecting that area or your own builder and merchant prices applied.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured quantities", "Metric takeoff by trade, in editable spreadsheet format"],
            ["Priced estimate in GBP", "Line items with units, quantities and rates you can adjust"],
            ["Allowances schedule", "Kitchen, bathroom and finishes allowances shown separately"],
            ["Fees and compliance notes", "Planning, building regs and party wall items flagged, not hidden"],
            ["Assumptions list", "Ground conditions, exclusions and unknowns stated plainly"],
          ],
        },
      },
      {
        heading: "Extensions measured from the ground up",
        paragraphs: [
          "Single and two-storey extensions, wraparound additions and garage conversions are measured from foundations to roof coverings: excavation, concrete, drainage runs and connections, masonry or timber frame, insulation to current standards, windows and rooflights counted by size, and the structural steel and knock-through work where the new space joins the old house.",
          "The junction with the existing building is where extension budgets leak. Making good, matching brickwork, moving drains and boilers, and temporary weathering while the rear wall is open are all itemised where drawings and notes allow, rather than left for a builder to discover and charge as extras.",
        ],
      },
      {
        heading: "Renovations, loft conversions and internal alterations",
        paragraphs: [
          "Loft conversions are measured around the structure: floor strengthening, dormers, rooflights, stairs, fire doors and alarms, insulation and the bathroom that usually follows. Internal alterations carry steel beams, supports, demolition and making good as explicit lines, because removing a wall costs far more than the skip it fills.",
          "Full renovations are separated into strip-out, structural repairs, services renewal, insulation upgrades and finishes. Existing condition drives the risk, so damp treatment, timber decay and outdated wiring or plumbing are carried as stated provisional allowances where surveys are incomplete, ready to firm up once the building is opened up.",
        ],
      },
      {
        heading: "Planning, building regulations and party walls",
        paragraphs: [
          "Some extensions fall under permitted development and others need planning permission, and building regulations approval applies to most structural, drainage, electrical and thermal work either way. The estimate flags the compliance items your project is likely to trigger, including insulation standards, fire safety measures and ventilation, so their cost sits in the budget from the start. Formal advice on permission and regulations remains with your architect, building control body or local authority.",
          "Where work touches a shared wall or boundary, party wall matters can add professional fees and programme time. We flag the possibility in the assumptions so it is budgeted and planned for, rather than surfacing as a surprise after builders have priced. VAT treatment is stated in the estimate, because whether figures include or exclude VAT changes every comparison you make.",
        ],
      },
      {
        heading: "What to send us for a UK extension or renovation estimate",
        paragraphs: [
          "Planning drawings are enough for a structured budget. Building-regulations drawings, structural calculations and a specification support a price builders can tender against. Send what you have and tell us the stage, and we will match the estimate to it.",
        ],
        bullets: [
          "Existing and proposed floor plans, elevations and sections",
          "Structural drawings or calculations, drainage layout if available",
          "Specification, finishes choices and kitchen or bathroom layouts",
          "Property location, planning status and any survey reports",
          "Your deadline and whether figures should include or exclude VAT",
        ],
      },
    ],
    faqs: [
      {
        q: "Are figures in GBP and metric units?",
        a: "Yes. UK extension and renovation estimates are measured in metric units and priced in pounds sterling, with the VAT basis stated clearly so builder quotes can be compared like for like.",
      },
      {
        q: "Can you estimate before planning permission is granted?",
        a: "Yes. Planning-stage drawings support a structured budget with allowances labelled, which is often exactly what you need to decide whether to proceed, redesign or phase the work.",
      },
      {
        q: "Do you include building regulations and party wall costs?",
        a: "Compliance-driven building work is measured in the estimate, and likely fees and party wall items are flagged in the notes so they can be budgeted. Formal determinations rest with building control, your local authority and party wall surveyors.",
      },
      {
        q: "Can builders use the estimate to tender?",
        a: "Yes. Quantities are structured by trade in an editable spreadsheet, so builders can price against the same measure and you can compare returns line by line instead of comparing lump sums.",
      },
      {
        q: "How is the cost of your estimating work confirmed?",
        a: "Send the drawings and project location and we reply with a fixed quote in GBP for the estimating work itself, before you commit to anything.",
      },
    ],
    related: [
      { label: "Residential construction estimating services", href: "/projects/residential-estimating/", note: "Whole-house and multi-unit measures beyond extensions." },
      { label: "Estimating services for builders", href: "/for/builders/", note: "Bid support for builders pricing domestic work." },
      { label: "UK estimating services", href: "/uk/", note: "How we support projects across the United Kingdom." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings and receive a fixed quote for the work." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects/commercial-estimating/" },
      { label: "Estimating building costs UK", href: "/projects/extension-renovation-estimating/" },
    ],
  },
];
