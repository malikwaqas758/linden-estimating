import type { PageContent } from "./types";

export const p23aPages: PageContent[] = [
  {
    slug: "/services/bid-estimating-support/",
    title: "Bid Estimating Services | Linden Estimating",
    description:
      "Bid estimating services for contractors across the US, UK, Canada, Australia and Ireland. Send drawings, get measured quantities and a priced bid pack.",
    eyebrow: "Bid support",
    h1: "Bid estimating services that keep your deadline in sight",
    intro: [
      "Our bid estimating services step in when bid invitations pile up faster than your in-house hours. You send the drawings, specifications and submission deadline, and we return measured quantities, priced line items and a summary your team can review, adjust and submit without starting from a blank spreadsheet at midnight.",
      "We work remotely for contractors and subcontractors in the United States, United Kingdom, Canada, Australia and Ireland. Scope, format and timing are agreed in writing before measuring begins, so you know exactly what will land in your inbox and when to plan your review around it.",
    ],
    sections: [
      {
        heading: "What our bid estimating services deliver",
        paragraphs: [
          "Every bid pack is built from your documents, not copied from a previous job. We measure trade by trade, price against an agreed basis and list assumptions where the drawings leave room for interpretation, so your reviewers can spot the judgement calls quickly instead of hunting through hundreds of lines.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured takeoff", "Quantities by trade and area, in editable spreadsheet format"],
            ["Priced bid summary", "Line items with units, quantities and rates you can adjust"],
            ["Assumptions log", "Inclusions, exclusions and allowances stated in plain language"],
            ["Marked-up drawings", "Plans showing what was measured, to speed up your review"],
            ["Clarification list", "Document gaps and conflicts flagged before submission day"],
          ],
        },
      },
      {
        heading: "Built around your bid calendar, not ours",
        paragraphs: [
          "Bid weeks rarely arrive one at a time. A school extension, a retail fit-out and a warehouse shell can all land with deadlines in the same fortnight. We plan the measuring sequence around your submission dates and tell you early if a deadline looks unrealistic for the document volume involved.",
          "That honesty matters more than a cheerful yes. If a set is too large or too incomplete for the time available, we will say so before you commit, and suggest trimming scope to the trades where outside help saves you the most hours.",
        ],
      },
      {
        heading: "Addenda, revisions and late scope changes",
        paragraphs: [
          "Addenda have a habit of arriving just as the estimate settles. When revised drawings or a new scope note lands, we update the affected quantities and highlight what changed, rather than reissuing the whole pack with no trail. You can see the delta and decide how it moves your price.",
          "Send addenda as soon as you receive them, even before you have read them fully. Early sight of a changed detail, a swapped specification section or a new alternate gives us room to remeasure calmly instead of rebuilding under pressure.",
        ],
      },
      {
        heading: "What to send so we can start measuring",
        paragraphs: [
          "A tidy document set makes for a cleaner bid, but we regularly work from tender issues with known gaps. What helps most is knowing the submission format your client expects, whether that is a priced schedule, a lump sum breakdown or your own bid form with alternates and unit prices.",
        ],
        bullets: [
          "Drawings and specifications, plus every addendum issued so far",
          "Bid deadline, submission format and any required alternates",
          "Trades to include, and anything your team will price itself",
          "Your rates, supplier quotes or preferred pricing basis",
          "Project location, so units and terminology match the market",
        ],
      },
      {
        heading: "Units, currencies and regional bid conventions",
        paragraphs: [
          "A bid in Ohio reads differently from one in Ontario or Queensland. Imperial quantities and dollars suit most US work, metric measurement and pounds or euros suit UK and Irish tenders, and Canadian and Australian bids carry their own conventions for preliminaries, taxes and allowances.",
          "Tell us where the project sits and we will structure the pack for that market, with tax treatment and provisional sums shown the way local reviewers expect. Your final numbers stay editable, because margin, risk and strategy belong to you, not to us.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you help with a single trade instead of the whole bid?",
        a: "Yes. Many clients send one or two trades, such as drywall, electrical or concrete, and price the rest in house. Tell us the split when you enquire so the quote for our work reflects only the scope you need covered.",
      },
      {
        q: "What happens if the drawings change after you start?",
        a: "Send the revision straight away. We update the affected quantities, note the change in the assumptions log and show you what moved. Large scope changes may need a revised quote for our time, which we agree with you before doing the extra work.",
      },
      {
        q: "Will the estimate match our bid form?",
        a: "Send the bid form or schedule with the drawings and we will structure quantities and pricing to line up with its items, alternates and unit price sections. That saves your team from re-keying numbers under deadline pressure.",
      },
      {
        q: "Do you set our margin or final bid price?",
        a: "No. We deliver measured quantities and a transparent priced basis. Overhead, profit, risk allowances and bid strategy are commercial decisions for your team, and the editable files make those adjustments straightforward.",
      },
      {
        q: "How do we get a quote for bid support?",
        a: "Send the drawings, deadline and scope you want covered through the quote page. We review the document volume and reply with a fixed quote for the estimating work before anything starts, so there are no surprises later.",
      },
    ],
    related: [
      { label: "Public bid estimating", href: "/services/public-bid-estimating/", note: "Support for schools, civic and infrastructure tenders." },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities only, if you price in house." },
      { label: "Outsourced estimating", href: "/services/outsourced-estimating/", note: "A standing remote estimating arrangement for busy teams." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings and receive a fixed quote for the work." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Bid estimating support", href: "/services/bid-estimating-support/" },
    ],
  },
  {
    slug: "/services/public-bid-estimating/",
    title: "Public Bid Estimating Services | Linden Estimating",
    description:
      "Public bid estimating services for schools, civic and infrastructure tenders in the US, UK, Canada, Australia and Ireland, priced from your documents.",
    eyebrow: "Public sector bids",
    h1: "Public bid estimating services for civic and infrastructure tenders",
    intro: [
      "Our public bid estimating services help contractors price schools, libraries, municipal buildings, roadworks and utility projects where the documents are formal, the rules are strict and the deadline does not move. We measure from the issued drawings and specifications and price to the exact schedule the authority asks you to return.",
      "Public work rewards careful reading as much as careful measuring. Alternates, unit price items, allowance lines and compliance notes all carry consequences if they are priced casually. We build the estimate around those requirements and flag anything in the documents that needs a formal clarification question.",
    ],
    sections: [
      {
        heading: "What our public bid estimating services include",
        paragraphs: [
          "Public tender packs tend to be long on paperwork and short on forgiveness. We work through the drawings, specification sections and bid forms together, so quantities, alternates and unit prices line up with the submission schedule instead of needing a last-minute reshuffle by your team.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Schedule-aligned pricing", "Quantities and rates mapped to the authority bid form"],
            ["Alternates and unit prices", "Add or deduct alternates priced separately and clearly"],
            ["Compliance notes", "Specification requirements that affect cost, listed for review"],
            ["Assumptions and exclusions", "What is included, excluded or carried as an allowance"],
            ["Clarification questions", "Conflicts and gaps drafted for the formal RFI process"],
          ],
        },
      },
      {
        heading: "Reading the rules before measuring the work",
        paragraphs: [
          "Prevailing wage requirements, domestic material rules, bonding thresholds and staged submission formats can all change how a public bid should be priced. We read the front-end documents alongside the drawings and note where those conditions affect labour rates, procurement or programme assumptions.",
          "We are estimators, not lawyers, so legal interpretation stays with your team. Our job is to make sure cost-affecting requirements are visible in the estimate rather than discovered after award, when the room to recover them has gone.",
        ],
      },
      {
        heading: "Schools, civic buildings and infrastructure scope",
        paragraphs: [
          "A classroom block, a fire station and a road widening scheme measure very differently. Building work turns on areas, finishes and services coordination, while civil scope turns on earthworks volumes, pavement build-ups, drainage runs and traffic management allowances that drawings only partly describe.",
          "We structure quantities to match how the work will actually be built and measured for payment. That matters on unit price contracts, where the quantities you bid against may be remeasured and every rate needs to stand on its own.",
        ],
      },
      {
        heading: "What to send for a public tender estimate",
        paragraphs: [
          "Public document sets are usually complete but bulky. Sending the full issue, including front-end conditions and bid forms, lets us price the job the authority actually described rather than the job the drawings alone suggest. Partial sets are workable if you tell us what is still to come.",
        ],
        bullets: [
          "Complete drawing set, specifications and front-end conditions",
          "Bid form, schedule of rates or unit price schedule to complete",
          "All addenda, plus the deadline for clarification questions",
          "Wage determinations or labour conditions that apply to the job",
          "Alternates, allowances and phasing requirements stated in the documents",
        ],
      },
      {
        heading: "Public procurement across five markets",
        paragraphs: [
          "Terminology shifts between a US school district bid, a UK local authority tender under JCT forms, a Canadian municipal RFT, an Australian council tender and an Irish public works contract. Measurement conventions, tax treatment and preliminaries structures shift with them.",
          "We match the estimate structure to the market and the contract form named in your documents, in dollars, pounds or euros as appropriate. The aim is a pack your team can check quickly against local practice before the sealed submission goes in.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you price unit price and remeasurement contracts?",
        a: "Yes. We build rates item by item so each unit price can stand alone if quantities are remeasured during the works. Where an item looks sensitive to quantity change, we note it so your team can judge the risk.",
      },
      {
        q: "Do you handle alternates and allowance lines?",
        a: "Yes. Add and deduct alternates are priced separately from the base bid, and allowance or provisional sum items are shown exactly as the bid form requires, so nothing is double counted or quietly absorbed.",
      },
      {
        q: "What if the specifications conflict with the drawings?",
        a: "We log the conflict and draft a clarification question for the formal process. If no answer arrives before the deadline, the assumption we priced is stated in writing so your team can decide how to qualify the bid.",
      },
      {
        q: "Can you work to a sealed bid deadline?",
        a: "Yes, provided the documents reach us with realistic time to measure them. We agree the delivery point in writing up front, leaving your team room for review, margin decisions and the submission itself.",
      },
      {
        q: "Do you advise on whether we should bid at all?",
        a: "We can share what the documents suggest about scope clarity and risk, but the bid or no-bid decision is yours. Our role is to give you a clear, checkable price basis for that decision.",
      },
    ],
    related: [
      { label: "Bid estimating support", href: "/services/bid-estimating-support/", note: "General bid help when deadlines stack up." },
      { label: "Tender pricing services", href: "/services/tender-pricing/", note: "Pricing a bill of quantities or schedule of rates." },
      { label: "Bill of quantities", href: "/services/bill-of-quantities/", note: "Measured BOQs prepared from your drawings." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the tender set and receive a fixed quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Public bid estimating", href: "/services/public-bid-estimating/" },
    ],
  },
  {
    slug: "/services/bid-leveling-scope-gap/",
    title: "Bid Leveling Services | Linden Estimating",
    description:
      "Bid leveling services that normalise subcontractor quotes, expose scope gaps and overlaps, and show you the true comparable cost before you award.",
    eyebrow: "Bid comparison",
    h1: "Bid leveling services that expose scope gaps before award",
    intro: [
      "Our bid leveling services turn a pile of subcontractor quotes into one honest comparison. We line each bid up against the same scope, normalise inclusions and exclusions, and price the gaps and overlaps so the cheapest number on paper stops hiding the most expensive surprise later.",
      "Leveling is where margin is protected or quietly lost. A low drywall quote that excludes shaft walls, or an electrical price missing the fire alarm scope, only looks competitive until the variation claims arrive. We do the slow reading so your award decision rests on like-for-like figures.",
    ],
    sections: [
      {
        heading: "What our bid leveling services produce",
        paragraphs: [
          "You send the quotes as received, with the drawings and scope documents they were priced against. We build a leveling matrix that shows, item by item, what each bidder included, excluded, qualified or simply never mentioned, with a cost allowance against every gap we find.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Leveling matrix", "Each bidder mapped against the same scope checklist"],
            ["Gap and overlap log", "Missing scope and double-counted items, priced where possible"],
            ["Adjusted comparison", "Leveled totals beside the original quoted figures"],
            ["Qualification summary", "Bidder conditions and assumptions in plain language"],
            ["Clarification questions", "Questions to put to each bidder before award"],
          ],
        },
      },
      {
        heading: "Why the lowest quote is often not the cheapest",
        paragraphs: [
          "Subcontractors price what they read, and they read drawings with different levels of care. One includes hoisting and waste removal, another assumes you provide both. One carries overtime for a tight programme, another prices straight time and hopes. The totals differ for reasons that have nothing to do with efficiency.",
          "Leveling separates genuine price advantage from scope omission. Once gaps are priced and overlaps removed, the ranking often changes, and the bidder you would have awarded on headline price may not be the one who costs least by practical completion.",
        ],
      },
      {
        heading: "Trades where scope gaps hide most often",
        paragraphs: [
          "Services trades are repeat offenders. Electrical quotes vary on low-voltage scope, temporary power and testing. Mechanical bids differ on controls, insulation and commissioning support. Drywall and ceilings split differently around bulkheads, access panels and fire stopping at every penetration.",
          "We build the scope checklist from your drawings and specifications rather than a generic template, so the comparison tests what this project actually needs. Trade-specific details, from firestopping to final clean responsibilities, get their own line instead of being assumed.",
        ],
      },
      {
        heading: "What to send for a leveling exercise",
        paragraphs: [
          "The more context we have, the sharper the comparison. Quotes alone tell us what bidders chose to write down; the scope documents tell us what they should have priced. Send both, plus any bid instructions or scope sheets you issued, and we will test every quote against them.",
        ],
        bullets: [
          "Subcontractor quotes exactly as received, including qualifications",
          "Drawings, specifications and scope sheets issued for pricing",
          "Bid instructions, inclusions lists or trade scope exhibits",
          "Programme dates that affect overtime or phasing assumptions",
          "Any post-bid clarifications or revised figures already exchanged",
        ],
      },
      {
        heading: "From leveling sheet to award decision",
        paragraphs: [
          "A good leveling exercise ends with questions, not just numbers. We draft the clarifications to put to each bidder, so exclusions can be confirmed or withdrawn in writing before contract. That paper trail matters when memories differ three months into the job.",
          "The final comparison shows original quotes, gap allowances and leveled totals side by side, in the currency and tax treatment of your market. Your team keeps the award decision, but makes it with the true cost of each option on the table.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many quotes can you level at once?",
        a: "As many as you received for the trade. Three to five bidders is typical, but larger tender lists are fine. The matrix format stays readable either way, with one column per bidder and a clear adjusted total for each.",
      },
      {
        q: "Can you price the scope gaps you find?",
        a: "Where the missing scope can be measured from the drawings, yes. We add a stated allowance so totals compare fairly. Where pricing needs bidder input, we flag it as a clarification item instead of guessing a number.",
      },
      {
        q: "Do you contact subcontractors directly?",
        a: "Usually not. We prepare the clarification questions and your team keeps the bidder relationship. If you would rather we join a scope review call to work through the matrix, that can be arranged when we agree the work.",
      },
      {
        q: "What if quotes arrive in completely different formats?",
        a: "That is normal, and it is exactly why leveling exists. Lump sums, unit rates, allowances and long qualification lists all get mapped onto the same scope checklist so the comparison holds together.",
      },
      {
        q: "Is leveling useful after we have already chosen a bidder?",
        a: "Yes. A pre-award scope check on the preferred bidder alone can surface exclusions worth negotiating before signature, while you still have leverage and alternatives. It is cheaper than discovering them as variations.",
      },
    ],
    related: [
      { label: "Bid estimating support", href: "/services/bid-estimating-support/", note: "Help pricing your own bid before quotes come back." },
      { label: "Construction cost estimating", href: "/services/cost-estimating/", note: "Independent priced estimates for budget checks." },
      { label: "For subcontractors", href: "/for/subcontractors/", note: "Estimating support shaped around trade contractors." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the quotes and scope documents for a fixed quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Bid leveling and scope gap review", href: "/services/bid-leveling-scope-gap/" },
    ],
  },
  {
    slug: "/services/material-takeoff/",
    title: "Material Takeoff Services | Linden Estimating",
    description:
      "Material takeoff services with order-ready quantities for lumber, steel, concrete and finishes, measured from drawings for US, UK, CA, AU and IE projects.",
    eyebrow: "Material quantities",
    h1: "Material takeoff services with order-ready quantities",
    intro: [
      "Our material takeoff services measure the materials your project needs, in the units your suppliers actually sell. Lumber by length and grade, concrete by volume, block by count, flooring by area with waste stated openly. You get quantities your purchasing team can order against, not a vague allowance buried in a lump sum.",
      "Material quantities sit between estimating and procurement, and mistakes there cost twice: once in over-ordered stock sitting in the yard, and again in emergency deliveries when a count falls short. We measure from the drawings, show our workings and separate net quantities from waste so you control both numbers.",
    ],
    sections: [
      {
        heading: "What our material takeoff services include",
        paragraphs: [
          "Each takeoff is organised by material and location, so a delivery can be phased by floor, building or pour sequence. Quantities carry the specification reference they came from, which helps when a supplier asks why a particular grade, size or finish was counted the way it was.",
        ],
        table: {
          head: ["Material group", "Typical quantities measured"],
          rows: [
            ["Lumber and framing", "Board lengths, sheet goods, studs, joists and trusses by size"],
            ["Concrete and masonry", "Volumes by pour, block and brick counts, mortar and grout"],
            ["Steel and metals", "Rebar weights, structural sections, decking and fixings"],
            ["Envelope and roofing", "Membranes, insulation, cladding and roofing areas"],
            ["Finishes and fit-out", "Flooring, tile, paint areas, doors, hardware and fixtures"],
          ],
        },
      },
      {
        heading: "Net quantities, waste and order quantities kept apart",
        paragraphs: [
          "A takeoff that hides waste inside every line helps nobody. We report the net measured quantity first, then show the waste or lap allowance applied, then the suggested order quantity. If your supplier cuts to length or your crew wastes less than typical, you can trim the order with confidence.",
          "Waste factors differ by material and layout. Herringbone tile, diagonal flooring and complex roof geometry all consume more than a straight grid. We state the allowance used for each material so your team can challenge it with site experience before orders are placed.",
        ],
      },
      {
        heading: "From drawings to delivery schedule",
        paragraphs: [
          "Quantities grouped by phase turn a takeoff into a purchasing plan. Foundation materials first, framing next, finishes last, each tied to the area of the building they serve. That structure helps suppliers quote accurately and helps your site team check deliveries against something firmer than memory.",
          "Where drawings show options or alternates, we measure them separately rather than blending them into the base count. You can then order for the confirmed scope and hold the alternate quantities ready if the client selects them.",
        ],
      },
      {
        heading: "What to send for a material takeoff",
        paragraphs: [
          "Architectural and structural drawings carry most material information, but specifications decide grades, finishes and performance requirements that change what gets ordered. Send both where you have them, and tell us which materials you want counted and which your suppliers will measure themselves.",
        ],
        bullets: [
          "Architectural and structural drawings, with schedules where issued",
          "Specifications covering grades, finishes and material standards",
          "Materials to include, and any supplier-measured items to skip",
          "Phasing or delivery sequence you want quantities grouped by",
          "Preferred units and pack sizes your suppliers work in",
        ],
      },
      {
        heading: "Units and material conventions by market",
        paragraphs: [
          "North American lumber is sold by nominal dimension and board foot, while UK, Irish and Australian timber is metric and graded differently. Concrete arrives by cubic yard in the US and cubic metre almost everywhere else, and sheet goods sizes vary enough to change a count.",
          "We measure in the units and standard sizes of the project location, whether that is Texas framing lumber, Ontario winter concrete or Queensland roofing sheets. Tell us the site address region and the quantity list will read the way local suppliers expect.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is a material takeoff different from a quantity takeoff?",
        a: "A quantity takeoff usually covers labour and material scope for pricing a bid. A material takeoff focuses on orderable products, pack sizes, waste and delivery grouping, so purchasing can act on it directly.",
      },
      {
        q: "Do you include waste allowances?",
        a: "Yes, shown separately from net quantities. You will see the measured amount, the waste percentage applied and the resulting order quantity for each material, and you can adjust any of them before ordering.",
      },
      {
        q: "Can you split quantities by phase or building?",
        a: "Yes. Tell us the sequence, such as foundations, structure, envelope and finishes, or separate buildings on one site, and quantities will be grouped that way for phased ordering and delivery checks.",
      },
      {
        q: "Will suppliers accept your quantities?",
        a: "Suppliers quote against clear quantity lists every day, and ours state sizes, grades and specification references. Final order confirmation remains between you and the supplier, as it should, since they know their pack sizes best.",
      },
      {
        q: "What if finishes are not selected yet?",
        a: "We measure the areas and counts from the drawings and note the assumed product type. When selections are confirmed, quantities can be updated for tile sizes, flooring format or fixture changes without remeasuring everything.",
      },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Full trade quantities for pricing your bid." },
      { label: "Drywall estimating", href: "/trades/drywall-estimating/", note: "Board, stud and finishing quantities for drywall scope." },
      { label: "Samples", href: "/samples/", note: "See the format our quantity lists are delivered in." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings and receive a fixed quote for the takeoff." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Material takeoff", href: "/services/material-takeoff/" },
    ],
  },
  {
    slug: "/services/preliminary-budget-estimates/",
    title: "Preliminary Estimating Services | Linden Estimating",
    description:
      "Preliminary estimating services for concept and feasibility stage budgets, with clear allowances and ranges before design is fully developed.",
    eyebrow: "Early budgets",
    h1: "Preliminary estimating services for concept stage budgets",
    intro: [
      "Our preliminary estimating services give developers, owners and design teams a grounded budget while drawings are still sketches. We build the estimate from concept plans, areas and a written scope narrative, with allowances and ranges shown openly where design decisions have not been made yet.",
      "Early numbers shape every later decision, from land purchase to lender conversations. A single optimistic figure helps nobody when the developed design prices higher. We would rather show you a range, the assumptions inside it, and which choices move the total most, so the budget can mature with the design.",
    ],
    sections: [
      {
        heading: "What our preliminary estimating services deliver",
        paragraphs: [
          "A preliminary estimate is structured so it can be updated, not replaced, as design develops. Elemental or trade groupings stay consistent from concept to tender, which means each new issue of drawings refines the same budget instead of starting an argument about why the number changed.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Elemental budget", "Costs grouped by substructure, frame, envelope, services and finishes"],
            ["Area schedule check", "Gross and net areas measured from the concept plans"],
            ["Allowance register", "Every provisional allowance listed with its basis"],
            ["Range and sensitivity notes", "Which decisions move the total, and by roughly how much"],
            ["Exclusions list", "Fees, taxes, escalation and other items outside the figure"],
          ],
        },
      },
      {
        heading: "Feasibility first: is the scheme worth designing?",
        paragraphs: [
          "Before architects develop a scheme in detail, somebody has to ask whether the numbers can work at all. A preliminary budget tested against land cost, expected rents or sales values and finance terms tells you whether to proceed, redesign or walk away while walking away is still cheap.",
          "We keep that test honest. If the concept only works with the lowest allowance in every category, the estimate will show it. Developers across the US, UK, Canada, Australia and Ireland use that clarity to resize schemes early, when changes cost drawings rather than concrete.",
        ],
      },
      {
        heading: "Allowances that admit what they are",
        paragraphs: [
          "At concept stage, some costs are measured, some are benchmarked by area and some are honest allowances. The problem with many early budgets is that all three wear the same disguise. We label each line by its basis, so a lender or partner can see how much of the total rests on drawings.",
          "Finishes, services intensity and ground conditions usually carry the widest uncertainty. Naming those items, with a range for each, turns a fragile single figure into a planning tool. As surveys, selections and engineering arrive, allowances convert into measured costs one by one.",
        ],
      },
      {
        heading: "What to send for a preliminary budget",
        paragraphs: [
          "Concept material is enough to start. Floor plans, elevations or massing studies, a site address and a short narrative of quality expectations tell us more than a polished render. If a geotechnical report, planning conditions or utility information exists, send that too, because ground and services surprises move early budgets most.",
        ],
        bullets: [
          "Concept plans, elevations, sections or massing model extracts",
          "Site location, access notes and any survey or ground information",
          "Intended use, quality level and must-have scope items",
          "Target budget or funding constraints you are testing against",
          "Programme expectations, including any phasing or staged delivery",
        ],
      },
      {
        heading: "Updating the budget as design develops",
        paragraphs: [
          "A preliminary estimate earns its keep when it is revisited at each design milestone. Schematic design, planning submission and tender issue each replace assumptions with decisions, and the budget should narrow as they do. We can update the same structure at every stage if you want continuity.",
          "Regional cost differences are built in from the start, in dollars, pounds or euros, with local labour and material conditions reflected in the rates applied. An early budget for Dublin and one for Denver should not share a rate library, and ours do not.",
        ],
      },
    ],
    faqs: [
      {
        q: "How accurate is a preliminary estimate?",
        a: "It is a planning range, not a tender price. Accuracy depends on how much design exists and how many allowances remain. We show the basis of each line so you can judge confidence item by item rather than trusting one headline figure.",
      },
      {
        q: "Can you work from a sketch or a feasibility study?",
        a: "Yes. Concept plans, area schedules and a scope narrative are enough for an elemental budget. The less design detail exists, the more the estimate relies on stated allowances, and we label those clearly.",
      },
      {
        q: "Do you include professional fees and taxes?",
        a: "Only if you ask us to. Construction cost is the core of the estimate, and fees, permits, taxes, escalation and finance costs are listed as exclusions or separate lines so nothing is silently included or missed.",
      },
      {
        q: "Can the budget be updated at later design stages?",
        a: "Yes, and we recommend it. Keeping the same elemental structure from concept to tender shows exactly which decisions changed the cost, which makes value engineering conversations far more productive.",
      },
      {
        q: "Who uses preliminary estimates?",
        a: "Developers testing a site, owners planning a building, architects checking a design against a client budget and contractors pricing early contractor involvement work. Anyone who needs a defensible number before drawings are complete.",
      },
    ],
    related: [
      { label: "Construction cost estimating", href: "/services/cost-estimating/", note: "Priced estimates as design becomes detailed." },
      { label: "Construction estimating services", href: "/services/construction-estimating/", note: "Full estimating support from concept to bid." },
      { label: "Estimating pricing explained", href: "/pricing/", note: "What drives the cost of an estimate and how quotes work." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the concept material and receive a fixed quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Preliminary budget estimates", href: "/services/preliminary-budget-estimates/" },
    ],
  },
  {
    slug: "/services/tender-pricing/",
    title: "Tender Pricing Services | Linden Estimating",
    description:
      "Tender pricing services that price your bill of quantities or schedule of rates from drawings, supplier quotes and a stated rate basis.",
    eyebrow: "Tender pricing",
    h1: "Tender pricing services for bills of quantities and schedules",
    intro: [
      "Our tender pricing services take a measured bill of quantities or schedule of rates and return it priced, item by item, ready for your commercial review. Rates are built from labour, material and plant components or applied from your own library, with the basis of each significant rate stated rather than hidden.",
      "Pricing a tender well is slower work than it looks. Preliminaries, temporary works, attendances and risk items decide whether a competitive total is also a profitable one. We price the measured work carefully and surface the unmeasured costs so your team can judge the whole picture before submission.",
    ],
    sections: [
      {
        heading: "What our tender pricing services include",
        paragraphs: [
          "Send the bill or schedule in editable form and we return it priced in the same structure, so it can be checked against the tender documents line by line. Summary pages, preliminaries and provisional sums are completed as the documents require, not left as blanks for deadline day.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Priced bill or schedule", "Every item rated, extended and totalled in tender format"],
            ["Rate build-ups", "Labour, material and plant components for significant items"],
            ["Preliminaries pricing", "Site setup, supervision, temporary works and attendances"],
            ["Supplier quote log", "Material prices used, with source and date noted"],
            ["Risk and query list", "Items needing clarification or carrying pricing risk"],
          ],
        },
      },
      {
        heading: "Rate build-ups you can actually interrogate",
        paragraphs: [
          "A rate with no workings is an opinion. For significant items we show the gang composition, output assumption, material cost and plant allowance behind the figure, so your commercial team can test it against site experience and adjust where local knowledge says otherwise.",
          "That transparency also helps after award. When variations are valued against tender rates, or a client queries an item, the build-up explains how the price was formed. Contractors in the UK and Ireland, where bills of quantities remain common, ask for this most often.",
        ],
      },
      {
        heading: "Supplier and subcontractor prices, handled properly",
        paragraphs: [
          "Material quotes arrive with different validity periods, delivery terms and exclusions. We log which quote sits behind each rate, note what it includes and flag where a price looks stale or conditional. A cheap quote that excludes delivery to a constrained site is not cheap for long.",
          "Where you have subcontractor prices for specialist packages, we incorporate them as received and identify them as such, rather than blending them into measured rates. Your summary then shows clearly which parts of the tender rest on firm quotes and which on our pricing.",
        ],
      },
      {
        heading: "What to send for tender pricing",
        paragraphs: [
          "The bill or schedule is the starting point, but drawings and specifications decide whether descriptions match the work. Send the full tender set where you can, plus your own rate library or recent project rates if you want pricing anchored to your actual costs.",
        ],
        bullets: [
          "Bill of quantities or schedule of rates in editable format",
          "Drawings, specifications and tender conditions for reference",
          "Your rate library, labour rates or recent tender rates",
          "Supplier and subcontractor quotes already obtained",
          "Programme, site constraints and preliminaries expectations",
        ],
      },
      {
        heading: "Pricing conventions across our markets",
        paragraphs: [
          "Bills of quantities follow NRM2 conventions in the UK, ARM4 in Ireland and trade-based schedules in Australia, while US and Canadian tenders more often price CSI or MasterFormat divisions. Preliminaries, general requirements and tax treatment differ in each system.",
          "We price in the structure your documents use, in pounds, euros or dollars, and keep the arithmetic clean enough for a quantity surveyor or owner representative to audit. The final margin and commercial strategy remain yours to set on top of a sound priced base.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you price a bill someone else measured?",
        a: "Yes. We price the document as issued and note any descriptions that look incomplete or inconsistent with the drawings. If quantities themselves need checking, that can be agreed as a separate review before pricing begins.",
      },
      {
        q: "Do you use our rates or your own?",
        a: "Either. Send your library, labour rates and supplier prices and we will price to your cost base. Where gaps exist, we build rates from components and state the basis so you can replace them with your own figures.",
      },
      {
        q: "Are preliminaries included in the pricing?",
        a: "Yes, where the tender documents call for them. Site establishment, supervision, temporary services, scaffolding access and similar items are priced as their own section rather than spread invisibly across measured rates.",
      },
      {
        q: "What format is the priced tender returned in?",
        a: "The same editable structure you sent, usually spreadsheet, with totals and summaries completed. If the tender portal needs a specific upload format, tell us early so the file matches it first time.",
      },
      {
        q: "Can you help with post-tender queries?",
        a: "Yes. Because rate build-ups and the supplier quote log are kept with the priced bill, queries about how an item was formed can usually be answered from the workings without repricing the tender.",
      },
    ],
    related: [
      { label: "Bill of quantities", href: "/services/bill-of-quantities/", note: "Measured BOQs prepared from drawings and specifications." },
      { label: "Public bid estimating", href: "/services/public-bid-estimating/", note: "Pricing formal public sector tender documents." },
      { label: "Bid leveling services", href: "/services/bid-leveling-scope-gap/", note: "Comparing subcontractor quotes on a like-for-like basis." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the tender set and receive a fixed quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Tender pricing", href: "/services/tender-pricing/" },
    ],
  },
  {
    slug: "/services/outsourced-estimating/",
    title: "Outsource Estimating Services | Linden Estimating",
    description:
      "Outsource estimating services to a remote team across US, UK, Canadian, Australian and Irish bids, with fixed quotes agreed before work starts.",
    eyebrow: "Outsourced estimating",
    h1: "Outsource estimating services without hiring another estimator",
    intro: [
      "When you outsource estimating services to Linden, you gain measuring and pricing capacity without payroll, software licences or a desk in your office. Send drawings as bids arrive, agree a fixed quote for each job, and receive editable estimates your team reviews and submits under your own name.",
      "Outsourcing works best as a rhythm, not a rescue. Contractors who send us a steady flow of bids get consistent formats, familiar assumptions and fewer surprises, while still keeping margin decisions and client relationships firmly in house where they belong.",
    ],
    sections: [
      {
        heading: "What you get when you outsource estimating services",
        paragraphs: [
          "Each commission is scoped before it starts: trades included, format required, deadline and pricing basis. You approve a fixed quote for the estimating work, we measure and price, and the deliverables arrive as editable files with assumptions stated. No retainer is required to begin.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured takeoff", "Quantities by trade and area from your drawings"],
            ["Priced estimate", "Line items with rates on an agreed, stated basis"],
            ["Assumptions log", "Inclusions, exclusions and allowances in plain language"],
            ["Marked-up drawings", "Plans showing measured scope for quick review"],
            ["Clarification list", "Document gaps flagged before they become problems"],
          ],
        },
      },
      {
        heading: "Why contractors outsource instead of hiring",
        paragraphs: [
          "Bid volume is lumpy. A contractor may chase six tenders one month and two the next, while a full-time estimator costs the same in both. Outsourcing turns that fixed salary into a variable cost tied to actual bid activity, which suits growing firms and lean estimating departments alike.",
          "It also covers absence and overload. When your estimator is on leave, ill or buried in a major tender, outside capacity keeps smaller bids moving instead of letting good invitations expire unanswered. Many clients start with overflow work and keep the arrangement for exactly that insurance.",
        ],
      },
      {
        heading: "Confidentiality and working under your name",
        paragraphs: [
          "Your drawings, rates and bid strategy stay between us. Estimates are delivered for your review and submitted by you, with no Linden branding on anything your client sees. We do not contact your clients, subcontractors or suppliers unless you ask us to join a specific conversation.",
          "Tell us if a project carries particular sensitivity, such as a negotiated bid or a repeat client relationship. Handling instructions, file naming and who receives copies are agreed up front, then followed without you needing to repeat them on every job.",
        ],
      },
      {
        heading: "What to send to get started",
        paragraphs: [
          "Start with one real bid rather than a trial exercise. A live project shows both sides how formats, rates and review habits fit together. Send the documents, your deadline and the output format your team prefers, and we will quote the estimating work before measuring anything.",
        ],
        bullets: [
          "Drawings and specifications for the first project",
          "Bid deadline and the format your submission needs",
          "Your rate library or preferred pricing basis, if you have one",
          "Trades to cover, and scope your team keeps in house",
          "Review contact who will check and approve the estimate",
        ],
      },
      {
        heading: "Remote, but matched to your market",
        paragraphs: [
          "We work remotely with clients across the United States, United Kingdom, Canada, Australia and Ireland, and structure every estimate for the project location. Units, terminology, tax treatment and trade conventions follow the market the building sits in, not the desk the estimate was typed at.",
          "Files move by email and shared links, and questions are raised early in writing so time zone differences do not stall a deadline. You always know who is measuring your job and what stage it has reached when you ask.",
        ],
      },
    ],
    faqs: [
      {
        q: "How does pricing work when we outsource estimating?",
        a: "Each project is quoted fixed before work starts, based on document volume, trades and deadline. If you send a steady flow of bids, a monthly arrangement may suit better, and we can discuss that once the working rhythm is proven.",
      },
      {
        q: "Will our clients know an outside estimator was involved?",
        a: "Not unless you tell them. Deliverables carry no Linden branding and are submitted by your team. Our role is back-office capacity, and your client relationships remain entirely yours.",
      },
      {
        q: "Can you match our existing estimate format?",
        a: "Yes. Send a previous estimate you were happy with and we will follow its structure, grouping and terminology. Consistent formats make your internal review faster and bid comparisons cleaner across projects.",
      },
      {
        q: "What if we only need help occasionally?",
        a: "That is fine. Many clients outsource only overflow or holiday cover, with no retainer and no minimum volume. Each job is quoted on its own, and the door stays open between commissions.",
      },
      {
        q: "How do we share large drawing sets?",
        a: "Shared drive links, file transfer services or email all work. Send documents in PDF or CAD format, keep addenda in the same folder, and tell us the deadline. We confirm receipt and flag anything missing straight away.",
      },
    ],
    related: [
      { label: "Dedicated estimator services", href: "/services/dedicated-estimator/", note: "A named estimator who learns your rates and routine." },
      { label: "Monthly estimating package", href: "/services/monthly-estimating-plan/", note: "Predictable capacity for a steady bid pipeline." },
      { label: "Bid estimating support", href: "/services/bid-estimating-support/", note: "One-off help when bid deadlines stack up." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send a live project and receive a fixed quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Outsourced estimating", href: "/services/outsourced-estimating/" },
    ],
  },
  {
    slug: "/services/dedicated-estimator/",
    title: "Dedicated Estimator Services | Linden Estimating",
    description:
      "Dedicated estimator services giving your team a named remote estimator who learns your rates, formats and bid routine week after week.",
    eyebrow: "Dedicated support",
    h1: "Dedicated estimator services with a named estimator on your bids",
    intro: [
      "Our dedicated estimator services assign a named remote estimator to your business, so the person measuring your bids this month is the same person who measured them last month. They learn your rates, your preferred formats, your subcontractor habits and the way your team likes assumptions presented.",
      "That continuity is the difference between outsourcing tasks and adding a team member you happen not to employ. Briefings get shorter, review comments get fewer, and your in-house staff spend their hours on strategy and client relationships instead of re-explaining house rules on every tender.",
    ],
    sections: [
      {
        heading: "What our dedicated estimator services include",
        paragraphs: [
          "Your dedicated estimator handles the measuring and pricing workload we agree together, from full bid estimates to single-trade takeoffs and budget updates. Work is planned around your bid calendar, with priorities confirmed as invitations arrive rather than discovered at deadline.",
        ],
        table: {
          head: ["Included", "What it means in practice"],
          rows: [
            ["Named estimator", "One consistent contact who knows your business"],
            ["Your rate library", "Pricing built on your costs, maintained over time"],
            ["Your formats", "Estimates delivered in your house structure"],
            ["Bid calendar planning", "Work sequenced around your submission deadlines"],
            ["Review support", "Walkthrough of assumptions before you submit"],
          ],
        },
      },
      {
        heading: "Continuity that compounds over time",
        paragraphs: [
          "Estimating judgement improves with feedback. When a bid wins, loses or comes back with client comments, your dedicated estimator hears about it and adjusts. Rates that proved light, allowances that proved generous and scope items clients always query all feed into the next estimate.",
          "That learning loop is hard to get from rotating freelancers or one-off commissions. It is also what makes review faster: your team stops checking whether house rules were followed and starts checking only the genuinely new judgements on each project.",
        ],
      },
      {
        heading: "Planned capacity, honest limits",
        paragraphs: [
          "A dedicated arrangement works when workload is planned, not wished into existence. We agree a realistic weekly capacity together, review the bid pipeline regularly and tell you plainly when incoming tenders exceed what one estimator can measure well. Quality does not survive silent overload.",
          "When a surge arrives, options are discussed before deadlines suffer: extra support from the wider Linden team, trimming scope to priority trades, or declining the weakest invitation. You stay in control of which bids get your best effort.",
        ],
      },
      {
        heading: "What we need to set up your dedicated estimator",
        paragraphs: [
          "Setup is a short, practical exercise. We look at recent estimates you were happy with, your rate sources and your bid calendar, then agree formats, file handling and review routine. The first live project usually teaches both sides more than any amount of planning paperwork.",
        ],
        bullets: [
          "Recent estimates showing your preferred format and structure",
          "Rate library, labour rates and key supplier pricing",
          "Current bid pipeline with deadlines and priorities",
          "Trades and project types you typically pursue",
          "Review process: who checks, who approves, who submits",
        ],
      },
      {
        heading: "Working across regions and time zones",
        paragraphs: [
          "Dedicated estimators support clients across the US, UK, Canada, Australia and Ireland, structuring work for each project market. A contractor bidding in two states or provinces gets consistent formats with location-specific rates, units and tax treatment handled inside the same routine.",
          "Communication is planned around your working day, with questions batched in writing and progress visible before deadlines rather than at them. Remote should feel like the next desk, not another continent, and the routine is built to make it so.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is a dedicated estimator different from outsourcing per job?",
        a: "Continuity. The same named estimator handles your work, maintains your rate library and learns from bid outcomes. Per-job outsourcing suits occasional overflow; a dedicated arrangement suits a steady pipeline where consistency pays.",
      },
      {
        q: "What happens when our estimator is away?",
        a: "Planned leave is covered by a colleague briefed on your formats and rates, and we tell you in advance. Your bid calendar should never depend on one person's diary, including ours.",
      },
      {
        q: "Can capacity flex up or down?",
        a: "Yes, by agreement. Busy quarters can carry more estimating hours and quiet ones fewer. We review the pipeline with you regularly so capacity follows real bid activity rather than a guess made months earlier.",
      },
      {
        q: "Do we manage the estimator day to day?",
        a: "You set priorities and deadlines; we manage the estimating work itself. A short regular check-in keeps the pipeline ordered, and day-to-day questions are handled in writing as projects progress.",
      },
      {
        q: "How do we start?",
        a: "Send a current project and tell us about your typical bid volume. We will propose a setup based on real workload, agree formats and rates handling, and begin with live work rather than a long onboarding exercise.",
      },
    ],
    related: [
      { label: "Monthly estimating package", href: "/services/monthly-estimating-plan/", note: "A predictable monthly arrangement for steady pipelines." },
      { label: "Outsourced estimating", href: "/services/outsourced-estimating/", note: "Per-project estimating capacity with fixed quotes." },
      { label: "For subcontractors", href: "/for/subcontractors/", note: "Support shaped around trade contractor workloads." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Tell us about your pipeline and receive a proposal." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Dedicated estimator", href: "/services/dedicated-estimator/" },
    ],
  },
  {
    slug: "/services/monthly-estimating-plan/",
    title: "Monthly Estimating Package | Linden Estimating",
    description:
      "A monthly estimating package for contractors with a steady bid pipeline, covering takeoffs and priced estimates under one predictable arrangement.",
    eyebrow: "Monthly plan",
    h1: "Monthly estimating package for a steady bid pipeline",
    intro: [
      "Our monthly estimating package gives contractors a predictable block of estimating capacity each month, covering takeoffs, priced estimates and bid support under one arrangement. Instead of quoting every small job separately, you send work as invitations arrive and we plan it against your deadlines.",
      "The package suits firms that bid regularly but not enough to justify another full-time estimator. One monthly arrangement, one familiar format and one point of contact replace a string of one-off commissions, while margin decisions and submissions stay with your team.",
    ],
    sections: [
      {
        heading: "What the monthly estimating package covers",
        paragraphs: [
          "Capacity is agreed around your typical bid volume, then used across whatever the month brings: a full priced estimate one week, two trade takeoffs the next, a budget update after that. Work is sequenced by deadline, and priorities are confirmed with you as invitations land.",
        ],
        table: {
          head: ["Covered work", "How it is handled"],
          rows: [
            ["Quantity and material takeoffs", "Measured quantities in your preferred format"],
            ["Priced bid estimates", "Line items priced on your rates or a stated basis"],
            ["Budget and feasibility updates", "Early figures refreshed as design develops"],
            ["Bid leveling support", "Subcontractor quotes compared like for like"],
            ["Addenda revisions", "Affected quantities updated with changes highlighted"],
          ],
        },
      },
      {
        heading: "Predictable cost, planned capacity",
        paragraphs: [
          "A monthly arrangement replaces per-job negotiation with a known commitment, which makes estimating cost easier to budget against bid activity. You know what capacity you have bought, we know what workload to plan for, and neither side renegotiates every time a drawing set arrives.",
          "Unused capacity and overflow are handled by rules agreed at the start, not improvised at month end. If a major tender needs more than the month holds, we discuss options early: borrowing against next month, adding a one-off commission or narrowing scope to priority trades.",
        ],
      },
      {
        heading: "A rhythm your team can plan around",
        paragraphs: [
          "Regular work builds regular habits. Your team sends documents in an agreed way, questions arrive in writing, and estimates return in a format reviewers already know. Bid meetings get shorter because the numbers arrive structured the same way every time.",
          "We also keep a simple running log of projects measured, deadlines met and assumptions carried, so nothing depends on memory. When a client returns months later with a revised scheme, the earlier estimate and its basis are easy to pick back up.",
        ],
      },
      {
        heading: "What to share when setting up the package",
        paragraphs: [
          "Setup starts with your real pipeline, not a sales questionnaire. Tell us how many bids you typically chase, which trades and project sizes dominate, and where estimating currently bottlenecks. From that we propose a monthly capacity that matches the workload honestly.",
        ],
        bullets: [
          "Typical monthly bid volume and average project size",
          "Trades and sectors you bid most often",
          "Preferred estimate format and rate sources",
          "Current pipeline with upcoming deadlines",
          "Who reviews estimates and who approves submissions",
        ],
      },
      {
        heading: "Flexible across markets and seasons",
        paragraphs: [
          "Contractors bidding across regions can run one package covering US, UK, Canadian, Australian and Irish work, with units, currencies and conventions matched per project. Seasonal firms can agree capacity that follows their tender season rather than paying for quiet months at full rate.",
          "The arrangement is reviewed as your pipeline changes. Growing firms often step up capacity or move to a dedicated estimator; firms entering a quieter patch can step down. The point is estimating support that fits the business you have this quarter, not last year.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much estimating capacity does a month include?",
        a: "It is agreed around your typical bid volume and project sizes, then confirmed in writing before the arrangement starts. We would rather size it from your real pipeline than sell a generic block that fits nobody.",
      },
      {
        q: "What happens if we exceed the monthly capacity?",
        a: "We flag it early, before deadlines are at risk, and agree the route together: carry work into the next month, add a one-off commission at a fixed quote, or trim scope to the trades that matter most.",
      },
      {
        q: "Does unused capacity roll over?",
        a: "Rollover rules are agreed at setup so there are no surprises. Many clients prefer limited rollover for quiet months, balanced against planned capacity on our side. The exact terms are written down before the first month begins.",
      },
      {
        q: "Can the package cover several regions?",
        a: "Yes. One arrangement can cover bids in different states, provinces or countries, with each estimate structured for its project market. Formats stay consistent while rates, units and taxes follow the job location.",
      },
      {
        q: "How do we start, and can we stop?",
        a: "Start by sharing your pipeline and a current project. Terms, including notice for pausing or ending the arrangement, are agreed in writing up front, so you are never locked into capacity your bid volume no longer needs.",
      },
    ],
    related: [
      { label: "Dedicated estimator services", href: "/services/dedicated-estimator/", note: "A named estimator for higher, steadier workloads." },
      { label: "Outsourced estimating", href: "/services/outsourced-estimating/", note: "Per-project capacity if your pipeline is irregular." },
      { label: "Estimating pricing explained", href: "/pricing/", note: "How estimating costs are structured and quoted." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Share your pipeline and receive a package proposal." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Monthly estimating plan", href: "/services/monthly-estimating-plan/" },
    ],
  },
  {
    slug: "/guides/how-to-choose-estimating-service/",
    title: "How to Choose a Construction Estimating Service",
    description:
      "How to choose a construction estimating service: check samples, rate basis, formats, communication and terms before you trust anyone with a bid.",
    eyebrow: "Buying guide",
    h1: "How to choose a construction estimating service you can trust",
    intro: [
      "Knowing how to choose a construction estimating service matters because you are handing over drawings, deadlines and, indirectly, your margin. The right provider measures carefully, states assumptions plainly and returns files your team can actually review. The wrong one sends a single total and a confident smile.",
      "This guide walks through the checks that separate the two, from sample deliverables and rate transparency to communication habits and contract terms. Use it with any provider, including us. A service that welcomes these questions is usually a service that expects to pass them.",
    ],
    sections: [
      {
        heading: "Start with samples, not sales claims",
        paragraphs: [
          "Ask to see a sample takeoff and priced estimate, ideally for a project type like yours. Look at structure before numbers: quantities grouped sensibly, units on every line, assumptions written down, exclusions listed. A tidy sample does not guarantee a tidy job, but a messy one rarely improves under deadline.",
          "Check whether files are editable. Locked PDFs and image-only summaries force your team to re-key figures and hide how totals were formed. A professional service delivers spreadsheets you can adjust, because your margin and risk decisions belong on top of their measure.",
        ],
        table: {
          head: ["Check", "What good looks like"],
          rows: [
            ["Sample deliverables", "Editable files, clear grouping, units on every line"],
            ["Assumptions", "Inclusions, exclusions and allowances stated in writing"],
            ["Rate basis", "Your rates used, or sources named for theirs"],
            ["Marked-up drawings", "Measured scope visible on the plans"],
            ["Clarifications", "Document gaps raised early, not at delivery"],
          ],
        },
      },
      {
        heading: "Ask where the rates come from",
        paragraphs: [
          "Rates decide whether an estimate is a bid tool or a guess with formatting. Ask whether the service prices from your rate library, builds rates from labour and material components, or applies a database. Each can work, but you need to know which, and how local conditions are reflected.",
          "Be wary of any provider who will not explain a rate. A contractor in Alberta and one in Arizona face different labour markets, codes and material logistics. If the answer to where rates come from is vague, the numbers built on them probably are too.",
        ],
      },
      {
        heading: "Test communication before the deadline does",
        paragraphs: [
          "Estimating is a conversation disguised as a spreadsheet. Drawings conflict, specifications lag and addenda arrive late. Ask how questions are raised, how quickly receipt of documents is confirmed and who your named contact will be when something looks wrong at short notice.",
          "Notice the enquiry process itself. A provider who asks about scope, format, deadline and pricing basis before quoting is showing you their working habits. One who quotes instantly from a page count may measure with the same level of care.",
        ],
      },
      {
        heading: "Questions to ask before you commit",
        paragraphs: [
          "A short, direct conversation covers most of what matters. You are not looking for perfect answers, just specific ones. Vague reassurance about accuracy or speed, with no process behind it, is the clearest warning sign in this market.",
        ],
        bullets: [
          "Can we see a sample estimate in the format we would receive?",
          "Whose rates will you price from, and how are they kept current?",
          "Who measures our job, and who do we contact with questions?",
          "How are assumptions, exclusions and document gaps reported?",
          "What happens if addenda change the scope mid-estimate?",
          "Are files editable, and is our information kept confidential?",
        ],
      },
      {
        heading: "Choosing a construction estimating service: terms and first project",
        paragraphs: [
          "Prefer a fixed quote for the estimating work, agreed before measuring starts, over open-ended hourly billing. Check what revisions are included, how scope changes are charged and whether there is any minimum commitment. Clear terms protect both sides when a bid goes sideways.",
          "Then start with one real project, not your largest tender. Review the deliverable the way you would review an employee's work: check a few quantities against drawings, test the assumptions log, and see how questions were handled. Trust earned on one job scales; trust assumed on ten does not.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should an estimating service guarantee accuracy?",
        a: "Be cautious of anyone who does. Careful measuring and transparent rates are deliverable; final construction cost also depends on market movement, site conditions and procurement. A good service explains its basis instead of promising outcomes it cannot control.",
      },
      {
        q: "Is the cheapest estimating service a false economy?",
        a: "Often. The fee for estimating is small beside the value of the bid it supports. A missed scope item or an unexplained rate can cost many times the saving. Compare deliverables and process first, then price.",
      },
      {
        q: "Does the service need to be in our country?",
        a: "Not necessarily, but it must work in your market: correct units, terminology, tax treatment and rate basis for the project location. Ask how they handle regional differences and judge the specificity of the answer.",
      },
      {
        q: "What should the first project be?",
        a: "A typical bid of moderate size, with a deadline that leaves room for your review. It tests measuring quality, format, communication and assumption handling without putting your biggest opportunity at risk.",
      },
      {
        q: "How do we protect our drawings and rates?",
        a: "Agree confidentiality in writing, confirm who receives files and check that deliverables carry no provider branding. A professional service treats your documents and cost data as yours, full stop.",
      },
    ],
    related: [
      { label: "Outsourced estimating", href: "/services/outsourced-estimating/", note: "How our per-project estimating arrangement works." },
      { label: "Samples", href: "/samples/", note: "See the format our estimates are delivered in." },
      { label: "Takeoff vs estimate vs BOQ", href: "/guides/takeoff-vs-estimate-vs-boq/", note: "Choosing the right deliverable for your stage." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Start with one real project and a fixed quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Guides", href: "/blog/" },
      { label: "How to choose an estimating service", href: "/guides/how-to-choose-estimating-service/" },
    ],
  },
];
