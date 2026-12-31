import type { PageContent } from "./types";

export const restPages: PageContent[] = [
  {
    slug: "/trades/",
    title: "Trade Estimating Services | Linden Estimating",
    description: "Trade estimating services for subcontractors and builders - single-trade takeoff, electrical and drywall live now, other trades on request.",
    eyebrow: "Trades",
    h1: "Trade Estimating Services",
    intro: [
      "Trade estimating services give you a measured takeoff and clear scope list for one trade at a time, so you can price your package without measuring the whole job. Send the drawings and specification, we measure only your trade, and you receive quantities you can check and bid from.",
      "This page explains how single-trade work runs, which trade pages are live now, and how to ask about a trade not listed yet. We work remotely across the US, UK, Canada, Australia and Ireland, and every job starts with a fixed quote agreed in writing.",
    ],
    sections: [
      {
        heading: "How our trade estimating services work",
        paragraphs: [
          "A single-trade takeoff isolates one package from a larger drawing set. You get the items your crew will supply, install or finish, measured in the units you price in - device counts, board area, linear runs and the small items easy to miss on a busy bid day.",
          "We read drawings, specification and addenda together, then measure against that full set. Where documents conflict or a detail is missing, we note the assumption in writing rather than guessing, so you can clarify, allow for or exclude that item.",
        ],
        bullets: [
          "Quantities grouped the way you price, not as one mixed lump",
          "Assumptions and exclusions listed in plain language",
          "Drawing references noted so you can spot-check any line",
          "Files returned in a format you can open and edit",
        ],
      },
      {
        heading: "Trade pages live now, and trades quoted on request",
        paragraphs: [
          "Two trade pages are live now. Other trades are quoted on request - send your drawings and scope and we will confirm in writing whether we can measure that package and what it will cost, before you commit.",
          "An unlisted trade is not out of reach - it simply has no dedicated page yet. We would rather agree scope with you directly than promise more than the drawings support.",
        ],
        table: {
          head: ["Trade", "Status", "What to do next"],
          rows: [
            ["Electrical estimating", "Page live now", "Read the electrical page, then request a quote"],
            ["Drywall estimating", "Page live now", "Read the drywall page, then request a quote"],
            ["Other single trades", "Quoted on request", "Send drawings and scope for a written quote"],
            ["Multi-trade packages", "Quoted on request", "List each trade so scope stays separate"],
          ],
        },
      },
      {
        heading: "Our process from drawings to delivery",
        paragraphs: [
          "Send the drawing set, specification, bid deadline and scope. We confirm inclusions and exclusions and send a fixed quote. Nothing is measured until you approve it, so there are no surprise charges.",
          "Once approved, we measure, build the quantity list and check it back against the drawings. You receive the takeoff with assumptions noted, ready for your pricing, and questions while you price are welcome.",
        ],
        bullets: [
          "Send drawings, specification, deadline and scope",
          "Receive a fixed quote and agreed scope in writing",
          "Approve the quote before measuring starts",
          "Receive quantities, assumptions and exclusions",
          "Price the job with your own rates and margins",
        ],
      },
      {
        heading: "What to send for a trade quote",
        paragraphs: [
          "A full drawing set with specification and addenda lets us measure what is required rather than filling gaps with assumptions. If the set is partial, tell us - we measure what is shown and list what is not.",
          "Tell us how you price - by device, area or linear run - and we will group quantities that way. Note items you supply yourself or the general contractor provides, so the scope line sits in the right place.",
        ],
        bullets: [
          "Drawings in PDF or CAD format, with addenda if issued",
          "Specification sections for your trade",
          "Bid deadline and project location",
          "Scope you want measured, and known exclusions",
          "How you price - units, groupings and preferred format",
        ],
      },
      {
        heading: "Who trade estimating helps most",
        paragraphs: [
          "Trade estimating suits subcontractors invited to bid more work than they can measure, builders pricing one package inside a larger job, and anyone needing overflow help or an independent second check before submitting.",
          "You stay in control of the bid. We measure and organise quantities; you apply labour, material and margin decisions - pricing stays with the business carrying the risk.",
        ],
        callout: "Send your drawings and scope and we will confirm the trade, the inclusions and a fixed price in writing before any work starts.",
      },
    ],
    faqs: [
      {
        q: "Which trades do you cover?",
        a: "Electrical and drywall have dedicated pages live now. Other single trades and multi-trade packages are quoted on request - send your drawings and scope and we will confirm in writing whether we can measure the package and at what fixed price.",
      },
      {
        q: "Do you price the job as well as measure it?",
        a: "We can measure quantities only, or discuss cost estimating if you want rates applied. Many trade clients prefer quantities only, because they know their own labour and material costs best. Tell us which you need when you request a quote.",
      },
      {
        q: "What if the drawings are incomplete?",
        a: "We measure what is shown, list assumptions for gaps, and flag conflicts between drawings and specification. That way you can clarify, allow or exclude those items in your bid instead of discovering them after award.",
      },
      {
        q: "How is the fee agreed?",
        a: "Every job is quoted as a fixed price in writing before measuring starts, based on the document set and scope you send. You approve the quote first, so the cost is known before you commit.",
      },
      {
        q: "Can you help when several bids land at once?",
        a: "Yes, overflow measuring is a common reason trade clients contact us. Send the deadlines with each drawing set and we will confirm honestly which jobs we can take on, rather than promising everything and rushing the detail.",
      },
    ],
    related: [
      { label: "Electrical Estimating", href: "/trades/electrical-estimating/", note: "Devices, conduit, wire and panels measured for your bid." },
      { label: "Drywall Estimating", href: "/trades/drywall-estimating/", note: "Board, studs, track and finishing measured by area and run." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send drawings and scope for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
    ],
  },
  {
    slug: "/trades/electrical-estimating/",
    title: "Electrical Estimating Services | Linden Estimating",
    description: "Electrical estimating services for devices, conduit, wire, panels and switchgear, with clear low-voltage clarifications. Fixed quote first.",
    eyebrow: "Trades - Electrical",
    h1: "Electrical Estimating Services",
    intro: [
      "Electrical estimating services measure the devices, fixtures, conduit, wire, panels and switchgear on your drawings, so you can price the package without counting every symbol. Quantities are grouped by system and area, with assumptions and exclusions listed for your bid.",
      "We work remotely across the US, UK, Canada, Australia and Ireland. Every job starts with a fixed written quote, and you apply your own rates to quantities you can check line by line.",
    ],
    sections: [
      {
        heading: "What our electrical estimating services include",
        paragraphs: [
          "A complete electrical takeoff follows the power, lighting and distribution on the drawings - counting devices and fixtures, measuring conduit and wire, and listing panels and switchgear as scheduled. Grouping by floor, area or system makes checking and pricing easier.",
          "We measure from the full set - plans, risers, schedules and specification together - because a device on a plan often depends on a note in the specification. Where the documents disagree, we flag it rather than quietly choosing one version, so your bid can carry a clarification.",
        ],
        bullets: [
          "Receptacles, switches and other devices by type",
          "Lighting fixtures by type, with controls where shown",
          "Conduit and wire measured by run and size",
          "Panels, switchgear and distribution equipment from schedules",
          "Floor boxes, junction points and similar items where shown",
        ],
      },
      {
        heading: "Devices, fixtures, conduit and wire",
        paragraphs: [
          "Device and fixture counts are the backbone of most electrical bids, and small errors multiply across a large floor plate. We count by type and location, keeping fixture types separate, so specification changes can be repriced without starting again.",
          "Conduit and wire are measured along drawn routes, with sizes noted where stated. Where routes must be inferred from device locations, we say so in the assumptions - you should know which lines rest on a judgement.",
        ],
      },
      {
        heading: "Panels, switchgear and distribution",
        paragraphs: [
          "Panels and switchgear are listed from the schedules and one-line diagrams, with ratings and quantities as documented. Feeders between distribution equipment are measured where routes and sizes are shown, and noted as assumed where they are not. Keeping equipment separate from branch wiring helps you get supplier pricing against a clean list.",
          "If the schedule and the plan tell different stories - a panel shown in one place and scheduled in another - we raise it in the notes. Distribution equipment is often a long-lead, high-value part of the package, so a mismatch caught at bid stage is far cheaper than one found after award.",
        ],
        bullets: [
          "Panelboards and distribution boards from schedules",
          "Switchgear and transformers where documented",
          "Feeders measured or flagged as assumed routes",
          "Schedule conflicts and missing ratings noted in writing",
        ],
      },
      {
        heading: "Low voltage - exclusions and clarifications",
        paragraphs: [
          "Low-voltage scope is where electrical bids most often come unstuck, because data, security, fire alarm, audio-visual and controls work may sit with the electrical contractor, a specialist, or the owner. We do not assume. Tell us where the line sits on your project and we will measure to that line.",
          "Where the documents are silent, we list low-voltage systems as an exclusion or a clarification item rather than burying them in the count. A clear exclusion in your bid protects you far better than a silent assumption, and it gives the client a chance to confirm the scope before prices are compared.",
        ],
        bullets: [
          "Data and communications cabling - included or excluded as agreed",
          "Fire alarm devices and wiring - scope line confirmed first",
          "Security, access control and CCTV - clarified, not assumed",
          "Lighting controls and building systems - noted by system",
        ],
        callout: "Agree the low-voltage scope line before measuring starts, and your bid exclusions will match your takeoff exactly.",
      },
      {
        heading: "Commercial and residential electrical work",
        paragraphs: [
          "Commercial work usually turns on distribution, lighting layouts and device density. Residential work is often counted by room or unit type, with repeated layouts measured once and multiplied carefully. Either way - count what is drawn, note what is assumed.",
          "For multi-unit residential projects, tell us which unit types repeat and whether common areas are in your scope. For commercial fit-outs, tell us what is landlord work and what is tenant work. Those two answers shape the takeoff more than any software setting, and they keep your price aligned with the package you are actually bidding.",
        ],
      },
    ],
    faqs: [
      {
        q: "What drawings do you need for an electrical takeoff?",
        a: "Electrical plans, lighting plans, risers or one-line diagrams, panel schedules and the electrical specification, plus any addenda. If part of the set is missing, send what you have and we will list what could not be measured.",
      },
      {
        q: "Do you include low-voltage systems?",
        a: "Only where we agree it in writing first. Data, fire alarm, security and controls scope varies by project, so we confirm the scope line before measuring and list anything outside it as an exclusion or clarification.",
      },
      {
        q: "Can you separate quantities by floor or area?",
        a: "Yes. Tell us how you want the takeoff grouped - by floor, area, system or phase - and we will structure the quantities that way so pricing and checking are easier.",
      },
      {
        q: "Do you apply prices, or measure only?",
        a: "Most electrical clients ask for quantities and apply their own rates, since labour and material pricing is specific to their business. If you want cost estimating discussed as well, raise it when you request a quote.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the drawing set, specification, bid deadline and scope. We review the documents and reply with a fixed quote and agreed inclusions in writing, before any measuring begins.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works, and other trades on request." },
      { label: "Estimating for Subcontractors", href: "/for/subcontractors/", note: "Overflow measuring help when bids stack up." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your electrical drawings for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Electrical Estimating", href: "/trades/electrical-estimating/" },
    ],
  },
  {
    slug: "/trades/drywall-estimating/",
    title: "Drywall Estimating Services | Linden Estimating",
    description: "Drywall estimating for board, studs, track, insulation, ceilings and finishing levels, with waste explained clearly. Fixed quote first.",
    eyebrow: "Trades - Drywall",
    h1: "Drywall Estimating Services",
    intro: [
      "Drywall estimating services measure the board, studs, track, insulation and finishing on your drawings, so you can price walls and ceilings without scaling every partition. Quantities come by wall type, area and finish level, with assumptions listed for your bid.",
      "We work remotely across the US, UK, Canada, Australia and Ireland. Every job begins with a fixed written quote, and you price quantities with your own labour, material and margin decisions.",
    ],
    sections: [
      {
        heading: "What drywall estimating includes",
        paragraphs: [
          "A drywall takeoff breaks partitions and ceilings into board area, framing, insulation and finishing. Measuring by wall type matters - a single-layer partition and a rated double-layer wall may look similar on plan but price very differently.",
          "We read floor plans, reflected ceiling plans, wall type schedules and the specification together. Heights, layers, board type and framing gauge often live in the schedule rather than on the plan, and missing one of those details can move a price more than a small measuring difference ever will.",
        ],
        bullets: [
          "Board area by type, thickness and number of layers",
          "Studs and track by size, gauge and spacing where stated",
          "Insulation by type and thickness where specified",
          "Ceilings measured separately from walls",
          "Openings, bulkheads and special details noted where shown",
        ],
      },
      {
        heading: "Board, studs and track measured by wall type",
        paragraphs: [
          "Board is measured by area for each type, keeping standard, moisture-resistant and fire-rated boards separate. That lets you price real material types instead of one blended rate, and test substitutions easily.",
          "Studs and track are measured from partition lengths, heights and the spacing the documents state. Where spacing or gauge is not specified, we note the assumption we measured to, so you can adjust it to your usual system. Corners, junctions and openings are allowed for in the method we describe in the notes, not hidden inside a rounded total.",
        ],
      },
      {
        heading: "Insulation, ceilings and finishing levels",
        paragraphs: [
          "Insulation is measured by area and type where the specification calls for it in partitions or ceilings, whether for sound, fire or thermal performance. If insulation is shown in some wall types and not others, the takeoff keeps that distinction, because blanket allowances are where margin quietly leaks away.",
          "Ceilings are measured in their own right - board ceilings, bulkheads and drops - rather than folded into wall area. Finishing is grouped by the level specified, since the labour in a basic finish and a high-level finish for critical lighting are not comparable. Tell us which levels you price and we will group the areas to match.",
        ],
        bullets: [
          "Acoustic, fire and thermal insulation kept separate",
          "Ceiling board, bulkheads and drops measured by area",
          "Finishing areas grouped by specified level",
          "Taping, jointing and sanding scope clarified in writing",
        ],
      },
      {
        heading: "Waste factors explained, not hidden",
        paragraphs: [
          "Waste is a real cost - cuts around openings, damaged sheets and awkward shapes consume board beyond net area. But it depends on your crew, sheet sizes and ordering, so it should never be buried silently in a quantity.",
          "We show net quantities clearly and explain where waste would normally be considered. You apply the factor that fits how you buy and build, or give us your factors and we will show them as a separate visible line.",
        ],
        callout: "Net quantities first, waste shown separately - so you can see exactly what you are pricing and adjust it to your own ordering.",
      },
      {
        heading: "What to send and how the work runs",
        paragraphs: [
          "Send floor plans, reflected ceiling plans, wall type details and the relevant specification sections, plus your bid deadline. Tell us which parts are in your scope - framing, boarding, insulation, finishing, ceilings - and which sit with others, so the takeoff matches the package you are bidding.",
          "We review the set, confirm inclusions and exclusions, and send a fixed quote in writing. Once you approve it, we measure by wall type and area, check the quantities back against the drawings, and deliver a list you can price and spot-check. Questions while you price are welcome - clarifying our measure is part of the job.",
        ],
        bullets: [
          "Floor plans and reflected ceiling plans",
          "Wall type schedule with heights and layers",
          "Specification for board, framing and finishing",
          "Scope split - what you supply, fix and finish",
          "Bid deadline and project location",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you measure by wall type or just total area?",
        a: "By wall type. Board type, layers, framing and insulation differ between partitions, so quantities are grouped by type and area. A single total area would hide the very differences that drive your price.",
      },
      {
        q: "Is waste included in the quantities?",
        a: "Measured net quantities are shown clearly, with waste explained rather than hidden. You can apply your own factor, or give us your factors and we will show them as a separate visible line.",
      },
      {
        q: "Can you include ceilings and bulkheads?",
        a: "Yes, where they are in your scope and shown on the drawings. Ceilings, bulkheads and drops are measured separately from walls, with finishing grouped by the level specified.",
      },
      {
        q: "What if wall heights or types are missing?",
        a: "We measure what is documented and list the assumption for anything missing, such as a ceiling height or board layer. You can then clarify or allow for it in your bid with eyes open.",
      },
      {
        q: "How do I get a price for my project?",
        a: "Send the plans, wall types, specification, scope and bid deadline. We will reply with a fixed quote and agreed inclusions in writing before any measuring starts.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "How single-trade takeoff works, and other trades on request." },
      { label: "Quantity Takeoff Services", href: "/services/quantity-takeoff/", note: "Measured quantities for full projects and packages." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send your drywall drawings for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Trades", href: "/trades/" },
      { label: "Drywall Estimating", href: "/trades/drywall-estimating/" },
    ],
  },
  {
    slug: "/for/subcontractors/",
    title: "Estimating Services for Subcontractors | Linden",
    description: "Estimating services for subcontractors - overflow takeoff help to bid more work, catch scope gaps and meet deadlines. Fixed quote first.",
    eyebrow: "For Subcontractors",
    h1: "Estimating Services for Subcontractors",
    intro: [
      "Estimating services for subcontractors give you measured quantities and a clear scope list when invitations outnumber the hours in your week. We measure your package, you price it with your own rates, and more bids go out on time.",
      "We work remotely across the US, UK, Canada, Australia and Ireland. Every job starts with a fixed written quote, with inclusions, exclusions and assumptions listed plainly, so your bid matches the scope you priced.",
    ],
    sections: [
      {
        heading: "Estimating services for subcontractors, without a new hire",
        paragraphs: [
          "Subcontractors lose work two ways - jobs never bid for lack of measuring time, and rushed bids priced wrong. Overflow help tackles both, while pricing and client relationships stay with you.",
          "When invitations cluster - three deadlines in one week - turning work away lets competitors build the relationships instead. Sending measuring out keeps you in the conversation on jobs you want.",
        ],
        bullets: [
          "Take on more invitations without adding permanent overhead",
          "Keep pricing, margins and negotiations in your hands",
          "Use us job by job, only when the workload demands it",
          "Get an independent measure to check your own numbers",
        ],
      },
      {
        heading: "Overflow help when deadlines stack up",
        paragraphs: [
          "Deadline pressure breeds errors - a missed addendum, a wall type read too quickly, a scope item assumed to be another trade's. A second pair of eyes on the full document set reduces that risk.",
          "Send each job with its deadline and we will confirm honestly what we can take on. We would rather decline a job than rush it and hand you quantities you cannot trust. Where several jobs compete, tell us which matters most and we will sequence the work around your priorities.",
        ],
      },
      {
        heading: "Catching scope gaps before they cost you",
        paragraphs: [
          "Scope gaps hide between trades - the item each package assumes another includes, the detail shown on an architectural drawing but missing from the trade set, the specification note that quietly adds work. Measuring from the full set, not just your trade drawings, is how those gaps surface while you can still price or exclude them.",
          "We flag conflicts, missing details and ambiguous notes in writing with the takeoff. That gives you a choice on every grey area - include it, allow for it, clarify it or exclude it - instead of discovering after award that the grey area was yours all along.",
        ],
        bullets: [
          "Drawings and specification read together, not in isolation",
          "Addenda checked against the base set",
          "Conflicts and missing details flagged in the notes",
          "Assumptions stated so you can qualify your bid",
        ],
      },
      {
        heading: "An exclusions list that protects your bid",
        paragraphs: [
          "A clear exclusions list is not negative selling - it is how a professional bid defines itself. Clients comparing prices need to know what each number covers, and an undefined bid invites the assumption that everything is included. Exclusions written in plain language prevent that misunderstanding.",
          "With every takeoff we list what was measured, what was assumed and what was left out. You can lift that structure into your bid letter, adjust the wording to your style, and submit a price whose boundaries are obvious. If the client wants an excluded item added, it becomes a priced conversation rather than a dispute.",
        ],
        callout: "Measured, assumed, excluded - three lists with every job, so your bid letter writes itself and your scope is never a guess.",
      },
      {
        heading: "How working together runs",
        paragraphs: [
          "Send the drawing set, specification, your scope and the bid deadline. We review the documents, confirm inclusions and exclusions, and send a fixed quote in writing. You approve it before measuring starts, so cost and scope are settled while there is still time to change your mind.",
          "We then measure your package, check quantities back against the drawings, and deliver them grouped the way you price. You apply labour, materials and margin, submit your bid, and come back with questions if anything needs clarifying. Simple, job by job, with no retainer and no obligation to send the next one.",
        ],
        bullets: [
          "Send drawings, specification, scope and deadline",
          "Approve a fixed written quote before work starts",
          "Receive quantities with assumptions and exclusions",
          "Price and bid with your own rates and judgement",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I have to commit to regular work?",
        a: "No. Subcontractors use us job by job, when invitations stack up or a package needs an independent measure. There is no retainer, and each job is quoted and approved separately in writing.",
      },
      {
        q: "Will you contact my clients or bid in my name?",
        a: "No. We measure and report to you only. Pricing, bid letters and client contact stay entirely with your business, and your drawings and prices are treated as confidential.",
      },
      {
        q: "What trades can you measure for subcontractors?",
        a: "Electrical and drywall have dedicated pages, and other single trades are quoted on request. Send the drawings and scope and we will confirm in writing whether we can measure the package.",
      },
      {
        q: "Can you check a takeoff I have already done?",
        a: "Yes. An independent measure you can compare line by line is a sensible check before a major bid. Tell us it is a check rather than a fresh takeoff and we will structure the output for comparison.",
      },
      {
        q: "How is each job priced?",
        a: "As a fixed quote agreed in writing before measuring starts, based on the document set and scope. You know the cost before you commit, with no hourly meter running.",
      },
    ],
    related: [
      { label: "Trade Estimating Services", href: "/trades/", note: "Single-trade takeoff, with electrical and drywall live now." },
      { label: "Quantity Takeoff Services", href: "/services/quantity-takeoff/", note: "Measured quantities grouped the way you price." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Send drawings and a deadline for a fixed written quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "For Subcontractors", href: "/for/subcontractors/" },
    ],
  },
  {
    slug: "/guides/takeoff-vs-estimate-vs-boq/",
    title: "Quantity Takeoff vs Estimate vs BOQ | Linden",
    description: "Quantity takeoff vs estimate vs BOQ explained with a comparison table and worked example, so you order the right document first time.",
    eyebrow: "Guide",
    h1: "Quantity Takeoff vs Estimate vs BOQ",
    intro: [
      "A quantity takeoff lists how much of each item a project needs, an estimate puts a cost against those quantities, and a bill of quantities presents items in a structured format for tendering. They are related steps, not interchangeable documents.",
      "This guide explains each document, how they differ, and which you need. A simple worked example with generic numbers shows the same small scope at each step.",
    ],
    sections: [
      {
        heading: "What a quantity takeoff is",
        paragraphs: [
          "A quantity takeoff is the measuring step. From drawings and specification, each item is counted or measured - devices, board area, pipe runs, concrete volume - and listed with units. A pure takeoff has no prices; it answers one question - how much is there?",
          "With no rates attached, a takeoff suits anyone who knows their pricing and needs reliable quantities - subcontractors applying their own costs to amounts they can check against the drawings.",
        ],
        bullets: [
          "Quantities and units, grouped by trade or area",
          "Assumptions and exclusions noted in writing",
          "No prices - you apply your own rates",
          "Best when pricing knowledge sits in-house",
        ],
      },
      {
        heading: "What a cost estimate adds",
        paragraphs: [
          "A cost estimate applies rates - labour, materials, plant, preliminaries and margin - to quantities to predict cost. A takeoff says how much; an estimate says what it may cost, on the basis stated.",
          "An estimate is only as good as its inputs. Rates vary by region, date and supplier, so a responsible estimate shows its basis and exclusions rather than presenting one number as fact.",
        ],
      },
      {
        heading: "What a bill of quantities is",
        paragraphs: [
          "A bill of quantities (BOQ) presents measured items in a formal list with descriptions, units and quantity columns, plus space for rates. It is built for tendering - every bidder prices the same items, so bids compare like for like.",
          "After award, variations can be valued against billed rates. That structure takes more preparation than a takeoff, so it suits formal tenders and contracts that require one, not every small job.",
        ],
      },
      {
        heading: "Quantity takeoff vs estimate vs BOQ, side by side",
        paragraphs: [
          "Each step builds on the one before - a weak takeoff undermines both estimate and BOQ, which is why careful measuring from the full document set matters.",
        ],
        table: {
          head: ["Feature", "Quantity takeoff", "Cost estimate", "Bill of quantities"],
          rows: [
            ["Main question", "How much is there?", "What may it cost?", "What exactly is being priced?"],
            ["Contains quantities", "Yes", "Yes, as its basis", "Yes, formally structured"],
            ["Contains prices", "No", "Yes, rates applied", "Space for bidder rates"],
            ["Typical user", "Subcontractor pricing own work", "Owner or builder budgeting", "Client running a formal tender"],
            ["Format", "Grouped quantity list", "Cost summary with basis stated", "Standard item descriptions and units"],
            ["Best for", "Fast, checkable measuring", "Budgets and feasibility", "Like-for-like bid comparison"],
          ],
        },
      },
      {
        heading: "A simple worked example",
        paragraphs: [
          "Take one small stud partition, as an illustrative example only with generic numbers. The takeoff might read - framing 12 square metres, plasterboard 24 square metres for two sides, insulation 12 square metres, finishing 24 square metres. No money appears.",
          "At estimate stage, rates are applied to reach a predicted cost, with the basis stated. At BOQ stage, the same items become formal tender lines for bidders to rate. The scope never changed - only the document did.",
        ],
        bullets: [
          "Illustrative example only - numbers are generic, not a quote",
          "Takeoff - quantities such as 24 square metres of board",
          "Estimate - those quantities with rates and a total",
          "BOQ - the same items as formal tender lines",
        ],
        callout: "Same scope, three documents. The right choice depends on whether you need quantities, a budget, or a formal tender structure.",
      },
      {
        heading: "Which one do you need?",
        paragraphs: [
          "Price your own work? Order a takeoff. Need a budget for feasibility or funding? Order an estimate, with its basis in writing. Running a tender on identical items, or a contract needing billed rates? Order a BOQ.",
          "Still unsure? Describe the decision the document must support and we will recommend the simplest document that does the job, quoted fixed in writing before work starts.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a takeoff be turned into an estimate later?",
        a: "Yes. Quantities measured for a takeoff can have rates applied afterwards to build an estimate. Keeping the steps separate is often helpful, because you can check the measuring before money is attached to it.",
      },
      {
        q: "Is a BOQ the same as an estimate?",
        a: "No. A BOQ is a structured list of items and quantities with space for rates, used so bidders price the same scope. An estimate applies rates to predict cost. A priced BOQ can inform an estimate, but they serve different purposes.",
      },
      {
        q: "Which document do subcontractors usually need?",
        a: "Usually a takeoff. Subcontractors know their own labour and material rates, so measured quantities with clear assumptions and exclusions are what they need to price a bid quickly and check it.",
      },
      {
        q: "What should I send to get the right document?",
        a: "Drawings, specification, the decision the document supports and your deadline. With that, we can confirm whether a takeoff, estimate or BOQ fits, and quote a fixed price in writing before starting.",
      },
    ],
    related: [
      { label: "Quantity Takeoff Services", href: "/services/quantity-takeoff/", note: "Measured quantities grouped the way you price." },
      { label: "Cost Estimating Services", href: "/services/cost-estimating/", note: "Rates applied to quantities, with the basis stated." },
      { label: "Bill of Quantities Services", href: "/services/bill-of-quantities/", note: "Structured tender documents for like-for-like bids." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Takeoff vs Estimate vs BOQ", href: "/guides/takeoff-vs-estimate-vs-boq/" },
    ],
  },
  {
    slug: "/about/",
    title: "About Linden Estimating | Remote Estimating Service",
    description: "About Linden Estimating - a remote estimating service for the US, UK, Canada, Australia and Ireland. How we work and what we stand for.",
    eyebrow: "About",
    h1: "About Linden Estimating",
    intro: [
      "About Linden Estimating: we are a remote construction estimating service. We measure quantities, prepare estimates and build bills of quantities from your drawings and specification, for clients in the US, UK, Canada, Australia and Ireland - without the overhead of a permanent estimating department.",
      "We keep the offer simple and honest. You send documents, we confirm scope and a fixed price in writing, we measure carefully, and you receive quantities with assumptions and exclusions stated plainly. No inflated claims, no borrowed credentials - just estimating work you can check.",
    ],
    sections: [
      {
        heading: "About Linden Estimating, a remote estimating service",
        paragraphs: [
          "Estimating is document work, and documents travel well. Drawings, specifications and addenda arrive by email or file link, questions are settled in writing, and the finished takeoff or estimate returns in a format you can open, check and price from. Working remotely keeps costs lean and lets us serve several English-speaking markets from one desk.",
          "Remote does not mean distant. You will know what we are measuring, what we have assumed and what we have excluded, because all of it is written down with the job. If a detail is unclear, we ask rather than guess, and the answer becomes part of the record for that project.",
        ],
      },
      {
        heading: "How we work, job by job",
        paragraphs: [
          "Every job follows the same path. You send the drawing set, specification, scope and deadline. We review the documents, confirm inclusions and exclusions, and send a fixed quote. Measuring starts only after you approve that quote, so scope and cost are settled before work begins.",
          "We then measure from the full set, check quantities back against the drawings, and deliver with assumptions noted. You price, bid or budget from there, and questions about our measure are answered as part of the job. One project at a time, no retainer, no obligation to send the next one.",
        ],
        bullets: [
          "Fixed quote agreed in writing before work starts",
          "Inclusions, exclusions and assumptions stated plainly",
          "Quantities grouped the way you price",
          "Confidential handling of drawings and prices",
        ],
      },
      {
        heading: "Principles we work by",
        paragraphs: [
          "First, measure what is drawn and say what is assumed. Silent guesses are how bids go wrong, so gaps and conflicts are flagged in writing for you to clarify, allow or exclude. Second, keep pricing honest - where rates are applied, the basis is stated, because a total without a basis is just a number.",
          "Third, do not oversell. We will not invent accuracy figures, client lists or credentials, and we will decline work we cannot measure properly rather than rush it. If a simpler document does the job, we will say so. Trust in estimating is earned by numbers that hold up when checked.",
        ],
      },
      {
        heading: "Who writes our guides",
        paragraphs: [
          "Articles and guides on this site are written by the Linden Estimating team under one consistent byline - Linden Estimating. We write from the documents we measure: drawings, specifications, scope letters and tender packs across the US, UK, Ireland, Canada and Australia.",
          "We do not publish invented credentials, qualifications or client names. Where a guide describes measurement practice, it describes the convention of the market named - CSI format in the US, NRM2 in the UK, ARM in Ireland, ASMM and ANZSMM in Australia - so you can check it against the standard itself.",
        ],
      },
      {
        heading: "Who we help",
        paragraphs: [
          "Our clients are subcontractors bidding more work than they can measure, builders pricing packages inside larger jobs, and owners who need a budget or tender document they can rely on. Electrical and drywall trades have dedicated pages, other trades are quoted on request, and full-project takeoff, cost estimating and bills of quantities sit alongside them.",
          "If that sounds like the help you need, send your drawings and tell us the decision the document must support. We will reply with a fixed quote and a clear scope, and you can decide from there with no pressure either way.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where do you work?",
        a: "Remotely, for clients in the US, UK, Canada, Australia and Ireland. Drawings and specifications are sent electronically, and finished work is delivered in formats you can open and edit.",
      },
      {
        q: "Do you visit sites?",
        a: "No. We are a document-based service - we measure from the drawings and specification you provide. Anything not shown in those documents is listed as an assumption or exclusion for you to confirm.",
      },
      {
        q: "How is work priced?",
        a: "Each job is quoted at a fixed price in writing before measuring starts, based on the document set and agreed scope. You approve the quote first, so there are no surprises later.",
      },
      {
        q: "Are my drawings kept confidential?",
        a: "Yes. Drawings, specifications and pricing information you send are used only to prepare your quote and your estimating work, and are not shared with other clients or third parties.",
      },
    ],
    related: [
      { label: "Construction Estimating Services", href: "/services/construction-estimating/", note: "What we measure, estimate and prepare for you." },
      { label: "Samples", href: "/samples/", note: "See the format and detail of finished work." },
      { label: "Contact", href: "/contact/", note: "Send drawings or ask a question by email." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about/" },
    ],
  },
  {
    slug: "/contact/",
    title: "Contact Linden Estimating | Request a Quote",
    description: "Contact Linden Estimating at info@lindenestimating.com. What to include in your first message for a fixed written quote on your project.",
    eyebrow: "Contact",
    h1: "Contact Linden Estimating",
    intro: [
      "Contact Linden Estimating by email - it is the fastest way to reach us - info@lindenestimating.com. Send your drawings or a link to them, tell us what you need measured or estimated, and we will reply with a fixed quote and agreed scope in writing.",
      "We are a remote service working for clients in the US, UK, Canada, Australia and Ireland, so email suits the work - documents, questions and finished takeoffs all travel the same way, with a written record at every step.",
    ],
    sections: [
      {
        heading: "Contact Linden Estimating with these details",
        paragraphs: [
          "A good first message lets us quote without a round of follow-up questions. The essentials are the document set, the scope you want covered, and the date you need the work by. Everything else is helpful detail rather than a requirement.",
          "If the drawings are too large to attach, send a download link and make sure it opens without a password, or tell us how you would like to share them. If the set is partial, say so - we can quote for what exists and list what is missing.",
        ],
        bullets: [
          "Drawings and specification, attached or as a link",
          "Scope - takeoff, estimate, BOQ or a single trade",
          "Bid or decision deadline, and project location",
          "Known exclusions or scope split with other trades",
          "How you price, if quantities should be grouped a certain way",
        ],
      },
      {
        heading: "What happens after you email",
        paragraphs: [
          "We review the documents, check that the scope is measurable from what you sent, and reply with a fixed quote, the inclusions and exclusions we propose, and any questions that affect the price. Measuring starts only after you approve that quote in writing.",
          "We aim to reply promptly during our working hours, and we will tell you honestly if a deadline is one we cannot meet. Response times vary with workload and time zones across the markets we serve, so we do not promise a guaranteed turnaround - we confirm timing for your job, in writing, with the quote.",
        ],
      },
      {
        heading: "Remote service, clear records",
        paragraphs: [
          "Because everything runs by email, you keep a clear record of scope, price, assumptions and delivery for every job. That record is useful when a bid is queried weeks later, or when an addendum changes the scope and the original basis needs checking.",
          "Your drawings and pricing information are treated as confidential and used only for your work. If you need a non-disclosure agreement before sending documents, mention it in your first message and we will discuss it before anything is shared.",
        ],
        callout: "Email info@lindenestimating.com with your drawings, scope and deadline - we will reply with a fixed written quote.",
      },
      {
        heading: "Markets we serve",
        paragraphs: [
          "We prepare takeoffs, estimates and bills of quantities for projects in the United States, United Kingdom, Canada, Australia and Ireland. Tell us the project location in your first message, as units, terminology and document conventions differ between markets and the finished work should match yours.",
        ],
        bullets: [
          "United States and Canada - imperial or metric as documented",
          "United Kingdom and Ireland - metric measures and BOQ conventions",
          "Australia - metric measures, state and project conventions noted",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best way to send large drawings?",
        a: "Attach them if your email allows, or send a download link that opens without a password. Tell us in the message what the set contains, so we can confirm everything arrived.",
      },
      {
        q: "Can I ask a question before sending drawings?",
        a: "Of course. Email info@lindenestimating.com with a short description of the project and what you need, and we will explain what document fits and what we would need to quote.",
      },
      {
        q: "How quickly will I hear back?",
        a: "We reply as promptly as workload allows and confirm timing for your specific job in writing with the quote. We do not publish a guaranteed response time, because an honest confirmation beats a broken promise.",
      },
      {
        q: "Do you work outside the US, UK, Canada, Australia and Ireland?",
        a: "Those are the markets we serve. If your project sits elsewhere, email us the details and we will tell you plainly whether we can help or not.",
      },
    ],
    related: [
      { label: "Get a Quote", href: "/get-a-quote/", note: "What a fixed written quote covers and how it works." },
      { label: "Pricing", href: "/pricing/", note: "How estimating work is priced, job by job." },
      { label: "About Linden Estimating", href: "/about/", note: "How our remote estimating service works." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
  {
    slug: "/privacy-policy/",
    title: "Privacy Policy | Linden Estimating",
    description: "Privacy policy for Linden Estimating - email enquiries, project drawings and website data. No selling of data, confidential documents.",
    eyebrow: "Legal",
    h1: "Privacy Policy",
    intro: [
      "This privacy policy explains, in plain language, what information Linden Estimating collects through this website and by email, how it is used, and the choices you have. We keep data collection to the minimum needed to answer enquiries and carry out estimating work.",
    ],
    sections: [
      {
        heading: "Privacy policy - information you send us",
        paragraphs: [
          "When you email info@lindenestimating.com or send drawings for a quote, we receive your name, email address, message and any documents you attach or link to. We use that information only to reply to your enquiry, prepare a quote, and carry out work you approve.",
          "Project drawings and specifications are treated as confidential. They are used solely for your quote and your estimating work, are not shared with other clients, and are not used for marketing. If you would like documents deleted after a job, ask us and we will confirm deletion.",
        ],
      },
      {
        heading: "Website data and cookies",
        paragraphs: [
          "This is a static website. It does not require an account, and we do not ask visitors to submit personal information through the site itself. Basic technical logs kept by our hosting provider may record items such as IP address and browser type for security and reliability, as is standard for websites.",
          "We aim to keep cookies minimal. If analytics or similar tools are used, they are used only to understand general visitor numbers and page performance, not to identify individuals or build advertising profiles. You can block or delete cookies in your browser settings at any time.",
        ],
      },
      {
        heading: "What we do not do",
        paragraphs: [
          "We do not sell personal data. We do not rent or trade enquiry lists, and we do not pass your contact details or project documents to third parties for their marketing. Information is shared only where necessary to operate our email and file storage, or where the law requires it.",
          "We do not send marketing email to people who have only asked for a quote. If we ever offer a mailing list, joining it will be a separate, explicit choice, with an easy way to leave.",
        ],
        bullets: [
          "No selling, renting or trading of personal data",
          "Drawings used only for your quote and your work",
          "No marketing email from a quote enquiry",
          "Minimal cookies, no advertising profiles",
        ],
      },
      {
        heading: "Keeping and deleting information",
        paragraphs: [
          "We keep enquiry emails and project records for as long as needed to carry out the work, answer follow-up questions and meet ordinary business record-keeping. Records that are no longer needed are deleted in the normal course of housekeeping.",
          "You may ask what information we hold about you, ask for it to be corrected, or ask for it to be deleted, by emailing info@lindenestimating.com. We will respond within a reasonable time and explain if any record must be kept for legal or accounting reasons.",
        ],
      },
      {
        heading: "Your rights under GDPR (UK, Ireland and EU)",
        paragraphs: [
          "If you are in the United Kingdom, Ireland or the European Union, data protection law gives you rights over your personal data. We process enquiry and project information to respond to you and to perform work you approve - the lawful bases are taking steps at your request before a contract, performing that contract, and our legitimate interest in running the service securely.",
          "You may request access to the personal data we hold about you, correction of inaccurate data, deletion, restriction of processing, and a portable copy of data you provided. You may also object to processing based on legitimate interests. Email info@lindenestimating.com and we will respond within the time the law allows, normally one month. If you believe we have handled your data unlawfully, you may complain to your national data protection authority - the ICO in the UK or the Data Protection Commission in Ireland.",
          "We are a remote service and transfer project documents electronically. We keep transfers to the minimum needed to do the work, use reputable email and storage providers, and never sell personal data. We have not appointed a data protection officer, as our processing is small in scale; privacy questions go to info@lindenestimating.com.",
        ],
      },
      {
        heading: "Your rights under CCPA (California)",
        paragraphs: [
          "If you are a California resident, the California Consumer Privacy Act gives you the right to know what personal information we collect and why, to request deletion, to correct inaccurate information, and to not be discriminated against for exercising these rights. The categories we collect are identifiers you send us - name, email address and project documents - used only to answer enquiries and carry out approved work.",
          "We do not sell or share personal information for cross-context behavioural advertising, and we do not use sensitive personal information beyond what is needed to provide the service. To make a request, email info@lindenestimating.com; we will verify the request against the email address you contacted us from and respond within the time the law allows.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "If our practices change - for example, if new website tools are added - this page will be updated to describe them honestly. The version published here is the one that applies, so please check back if the details matter to you.",
        ],
      },
    ],
    faqs: [],
    related: [
      { label: "Get a Quote", href: "/get-a-quote/", note: "Fixed written quotes agreed before any work starts." },
      { label: "Contact", href: "/contact/", note: "Email us with any privacy question or request." },
      { label: "About Linden Estimating", href: "/about/", note: "How our remote estimating service works." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Privacy Policy", href: "/privacy-policy/" },
    ],
  },
  {
    slug: "/terms/",
    title: "Terms of Service | Linden Estimating",
    description: "Terms of service for Linden Estimating - fixed written quotes, estimates as opinions, client checks before bidding, payment per quote.",
    eyebrow: "Legal",
    h1: "Terms of Service",
    intro: [
      "These terms of service describe how Linden Estimating works with clients, in plain language. The specific scope, price and timing for each job are agreed in writing in the quote for that job, and that written quote governs the work it covers.",
    ],
    sections: [
      {
        heading: "Terms of service - quotes fixed in writing first",
        paragraphs: [
          "Every job begins with a fixed quote in writing, based on the documents and scope you provide. The quote states what is included, what is excluded and the price. Work starts only after you approve the quote, and changes to scope after approval are agreed in writing before extra work is done.",
          "If documents change materially after quoting - new addenda, revised drawings or added scope - we will tell you before proceeding and agree any change to price or timing in writing. You will not be charged for work you have not approved.",
        ],
      },
      {
        heading: "Estimates are opinions based on documents provided",
        paragraphs: [
          "Takeoffs, estimates and bills of quantities are professional opinions prepared from the drawings, specification and information you provide. They reflect the documents as received, the assumptions stated with the work, and rates where applicable at the time of preparation.",
          "Construction costs move with markets, suppliers, site conditions and decisions made after documents are issued. An estimate is therefore a reasoned prediction, not a guarantee of the final cost, a tender price or a contract sum, and it should be used with that understanding.",
        ],
      },
      {
        heading: "Client checks before bidding or committing",
        paragraphs: [
          "Before submitting a bid, signing a contract or committing funds, you are responsible for checking the quantities, assumptions and exclusions we provide against your own knowledge of the project, your rates and your risk position. Tell us promptly if anything looks wrong and we will review it.",
          "Final pricing decisions - labour, materials, margin, qualifications and exclusions in your bid - remain yours. Our work supports those decisions; it does not replace your judgement as the business carrying the contract risk.",
        ],
        bullets: [
          "Check quantities and assumptions before bidding",
          "Confirm exclusions match the scope you intend to offer",
          "Apply your own current rates and margins",
          "Raise queries promptly so they can be reviewed",
        ],
      },
      {
        heading: "Payment terms agreed per quote",
        paragraphs: [
          "Payment terms - amount, timing and method - are stated in the written quote for each job and agreed before work starts. Unless the quote says otherwise, invoices are payable on the terms shown on the invoice itself.",
          "If payment is overdue, we may pause further work until the account is brought up to date. Ownership of delivered documents passes on payment in full, while you may use draft or unpaid work only as agreed in writing.",
        ],
      },
      {
        heading: "Liability and general points",
        paragraphs: [
          "We carry out work with reasonable care and skill, and if we make an error in measuring or reporting, we will correct the document. To the extent permitted by law, our liability for any job is limited to the fees paid for that job, and we are not liable for indirect or consequential losses such as lost profit or lost contracts.",
          "Nothing in these terms limits liability that cannot be limited by law. These terms may be updated from time to time; the version in force for a job is the one published when its quote was approved. Questions about these terms can be sent to info@lindenestimating.com.",
        ],
      },
    ],
    faqs: [],
    related: [
      { label: "Pricing", href: "/pricing/", note: "How estimating work is priced, job by job." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "How a fixed written quote works for your project." },
      { label: "Contact", href: "/contact/", note: "Email us with any question about these terms." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Terms", href: "/terms/" },
    ],
  },
];
