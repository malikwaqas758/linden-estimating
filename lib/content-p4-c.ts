import type { PageContent } from "./types";

/**
 * Phase 4 batch C - country child pages (clustering rows 26-39).
 * Each page is localised on currency, tax line, units, measurement
 * standard and tender route. No name-swap duplication.
 */
export const p4cPages: PageContent[] = [
  {
    slug: "/us/subcontractor-estimating/",
    title: "Subcontractor Estimating Services USA | Linden Estimating",
    description:
      "Subcontractor estimating services USA for trade contractors: CSI-format takeoff in imperial units, USD pricing basis, exclusions in writing. Fixed quote first.",
    eyebrow: "United States - subcontractors",
    h1: "Subcontractor estimating services USA for trade contractors who bid every week",
    intro: [
      "Our subcontractor estimating services USA are built for trade contractors who live on a bid calendar: drywall, concrete, masonry, electrical, plumbing, HVAC, steel, roofing and the rest of the CSI divisions. You send the drawing set and the bid date, and we measure your package only, in imperial units, organized the way a general contractor's bid form expects to receive it.",
      "We are a remote estimating desk, not a US office, and we say so plainly. What you get is overflow capacity without another full-time hire: quantities traced to marked-up sheets, labor and material separated, and an exclusions list written before bid day rather than argued about after award. Scope, format and fee are confirmed in writing before we start.",
    ],
    sections: [
      {
        heading: "What subcontractor estimating services USA include",
        paragraphs: [
          "Every measure starts from your package boundary, not from the whole building. We read the architectural, structural and relevant trade drawings together, because a drywall contractor who only looks at floor plans will miss shaft walls on the sections and soffits on the reflected ceiling plan.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Package takeoff", "Quantities in SF, LF, CY and counts, grouped by CSI division and by floor or area"],
            ["Marked-up plans", "Color-marked sheets showing exactly what was measured, sheet by sheet"],
            ["Labor and material split", "Material quantities separated from labor hours basis so you can apply your own crew rates"],
            ["Exclusions and assumptions", "Written list of what is not in your number, ready to attach to your bid"],
            ["Alternates and unit prices", "Bid alternates and unit-price items measured separately, never folded into base bid"],
          ],
        },
      },
      {
        heading: "Scope boundaries: where subcontractor bids leak money",
        paragraphs: [
          "Most subcontractor losses do not come from bad rates. They come from scope that sat between two trades and got priced by neither, or by both. Blocking behind drywall, sleeves through concrete, firestopping at penetrations, hoisting, dumpsters, layout, testing - each one belongs to somebody, and the bid documents do not always say who.",
          "We flag those boundary items in a separate list with the specification section that mentions them, so you can decide to include, exclude or qualify each one deliberately. Your exclusions then match your takeoff, which is what protects you when a general contractor tries to buy the job twice at leveling.",
        ],
      },
      {
        heading: "Built for a weekly bid calendar",
        paragraphs: [
          "Trade contractors rarely lose work because they cannot estimate. They lose it because three bids land in the same week and the estimator can only chase two. That is the gap we fill: you keep the relationships and the final pricing judgment, we carry the measuring load on the packages you would otherwise have to pass on.",
          "Send the invitations you are serious about and tell us the order of priority. We confirm in writing which packages we can take and when each file will be back, before any work starts. If a set is incomplete or the drawings are too early to measure honestly, we tell you that instead of inventing quantities.",
        ],
      },
      {
        heading: "Worked example: a drywall package, illustratively",
        paragraphs: [
          "Illustrative figures only, to show the structure rather than any market rate: a single-floor office fit-out might come back as 8,400 SF of 3-5/8 inch metal stud partition at 10 feet high, 1,150 SF of shaft wall, 6,900 SF of acoustic ceiling tile with grid, 420 LF of soffit, and 38 door openings framed and blocked. Each line carries its wall type, board layers and finish level.",
          "Because the quantities are split that way, you can price board, studs, insulation and finishing from your own supplier quotes and crew production, then see exactly which wall type drives the total. If the general contractor asks what an added office costs, you can answer from the same sheet instead of re-measuring under pressure.",
        ],
      },
      {
        heading: "USD, sales tax and what to send us",
        paragraphs: [
          "Estimates are prepared on a USD basis with material, labor, equipment and subcontracted items shown separately. Sales tax treatment varies by state and by whether tax sits on materials, the contract or neither, so we show tax as its own line for you to set to your state's rules rather than burying an assumed rate in the material prices.",
        ],
        bullets: [
          "Drawing set with sheet index, plus specifications for your division",
          "Bid form, alternates and unit-price schedule, if the GC issued them",
          "Your package boundary - what you carry and what others carry",
          "Bid date and the spreadsheet format your team prices in",
          "Any supplier quotes or crew rates you want built in",
        ],
      },
    ],
    faqs: [
      { q: "Which trades do you measure for US subcontractors?", a: "Single-trade packages across the CSI divisions, including concrete, masonry, steel, drywall, electrical, plumbing, HVAC, roofing, flooring and painting. If a package is outside what we can measure well, we say so before quoting." },
      { q: "Do you apply our labor rates and supplier prices?", a: "Yes, if you send them. Otherwise we deliver quantities with labor and material separated so your team can drop in current rates. We do not invent US labor rates for your market." },
      { q: "How is sales tax handled?", a: "As a separate line you set. Sales tax on construction materials and contracts differs by state, so an assumed rate buried in material prices would mislead. The structure keeps it visible and adjustable." },
      { q: "Are you based in the United States?", a: "No. We are a remote service working for US trade contractors and claim no US office. Drawings come to us digitally and the estimate returns the same way, with scope agreed in writing first." },
      { q: "Can you handle addenda issued close to bid day?", a: "Yes. Send each addendum as it lands and we update the affected quantities and note what changed, so your final number reflects the latest set rather than the first one." },
    ],
    related: [
      { label: "Construction estimating services USA", href: "/us/", note: "Our US hub - USD, imperial units, CSI format" },
      { label: "Estimating services for subcontractors", href: "/for/subcontractors/", note: "How subcontractor support works worldwide" },
      { label: "Pricing", href: "/pricing/", note: "What drives the fee for a package takeoff" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send your drawings and bid date" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United States", href: "/us/" },
      { label: "Subcontractor Estimating", href: "/us/subcontractor-estimating/" },
    ],
  },
  {
    slug: "/us/general-contractor-estimating/",
    title: "General Contractor Estimating USA | Linden Estimating",
    description:
      "General contractor estimating USA: whole-job CSI estimates, general requirements separated, sub-quote leveling in USD. Fixed fee confirmed first.",
    eyebrow: "United States - general contractors",
    h1: "General contractor estimating USA for whole-job bids and GMP packages",
    intro: [
      "Our general contractor estimating USA service covers the whole job the way a GC has to buy it: every CSI division measured or scoped, general requirements priced as their own section, and subcontractor quotes leveled against a common scope so the low number is actually the complete number. It is built for bid day, not for a brochure.",
      "We work remotely for US general contractors and claim no US office. Your team keeps subcontractor relationships, buyout strategy and the final margin call. We carry the measuring and the comparison work that eats the week before a bid, with quantities in imperial units and a USD cost structure your preconstruction team can adjust line by line.",
    ],
    sections: [
      {
        heading: "What general contractor estimating USA covers",
        paragraphs: [
          "A GC estimate fails in the seams: a division nobody measured, general requirements guessed as a percentage, alternates mixed into base bid. Our structure keeps each of those visible, so your bid review can challenge real lines instead of arguing about a lump sum.",
        ],
        table: {
          head: ["Section", "What you receive"],
          rows: [
            ["Trade divisions", "Measured quantities by CSI division, or a scoped check quantity where subs will price"],
            ["General requirements", "Supervision, temporary facilities, hoisting, cleanup and safety items itemized, not a percentage"],
            ["Sub-quote leveling", "Quotes normalized to one scope basis with gaps and exclusions priced and listed"],
            ["Alternates and allowances", "Bid alternates, allowances and unit prices separated from base bid"],
            ["Assumptions register", "Every judgment call in writing, ready for the bid review meeting"],
          ],
        },
      },
      {
        heading: "General requirements priced, not percentaged",
        paragraphs: [
          "Division 01 and general conditions are where experienced GCs separate from hopeful ones. Supervision weeks, trailer and utilities, temporary fencing, crane time, winter conditions, testing and inspection support - each has a duration and a cost that moves with the schedule, not with the trade total.",
          "We build general requirements from your stated schedule and staffing plan, item by item, in USD. If the schedule slips by a month in negotiation, you can reprice the time-related lines in minutes because they were never hidden inside a percentage of construction cost.",
        ],
      },
      {
        heading: "Leveling subcontractor quotes against measured scope",
        paragraphs: [
          "The cheapest drywall quote is often the one that excluded shaft walls, blocking and finishing above ceilings. We level incoming quotes against the measured scope for that division, list each exclusion, and put a check value beside the gaps so your team compares complete prices, not optimistic ones.",
          "That leveling sheet becomes your buyout record. When a subcontractor later claims an item was never in their number, the scope basis you both priced from is documented rather than remembered differently by each side.",
        ],
      },
      {
        heading: "Worked example: reading a bid summary, illustratively",
        paragraphs: [
          "Illustrative structure only: a mid-size commercial bid summary might show trade divisions totaling the bulk of the job, general requirements as a distinct section tied to a stated number of weeks, then alternates priced as adds and deducts below the base bid line, with allowances carried at the owner's stated values and sales tax shown separately for your state's treatment.",
          "Read that way, the bid review can ask the right questions. Is supervision staffed for the real duration? Which division carries the most leveling risk? What does the owner actually save if alternate two is rejected? None of those answers survive inside a single lump sum.",
        ],
      },
      {
        heading: "What to send for a whole-job estimate",
        paragraphs: [
          "The more of the bid package you share, the fewer assumptions we have to make. If drawings are at design development stage rather than issued for bid, tell us - the estimate structure changes, and we will label allowances and exclusions accordingly instead of pretending the set is final.",
        ],
        bullets: [
          "Full drawing set and specifications, with the sheet index",
          "Bid form, alternates, allowances and unit-price schedule",
          "Your schedule assumption and general requirements staffing plan",
          "Subcontractor quotes received so far, for leveling",
          "Bid date, delivery method and the format your team reviews in",
        ],
      },
    ],
    faqs: [
      { q: "Do you measure every division or only check sub quotes?", a: "Either, agreed in writing first. Some GCs want full measured quantities as a check against quotes; others want leveling and general requirements only. The scope confirmation states exactly which divisions we measure." },
      { q: "Can you support a GMP or design-build package?", a: "Yes. At earlier design stages we structure the estimate with allowances, assumptions and exclusions labeled by drawing status, so the number can mature as design develops instead of being rebuilt each time." },
      { q: "How do you treat sales tax and permit fees?", a: "As separate lines. Sales tax treatment and permit costs vary by state and municipality, so we show them visibly for your team to set rather than assuming a rate." },
      { q: "Are you a US-based estimating firm?", a: "No, we are a remote service and claim no US office. US general contractors use us for measuring and leveling capacity; your team keeps local market judgment, subcontractor relationships and final pricing." },
      { q: "What if drawings change after you start?", a: "Send revisions and addenda as they issue. We update affected divisions and keep a change note, so the bid-day file reflects the current set and your team can see what moved." },
    ],
    related: [
      { label: "Construction estimating services USA", href: "/us/", note: "Our US hub - USD, imperial units, CSI format" },
      { label: "Estimating for general contractors", href: "/for/general-contractors/", note: "The GC audience page, worldwide scope" },
      { label: "Bid leveling and scope gaps", href: "/services/bid-leveling-scope-gap/", note: "How our leveling sheets are structured" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the bid package and bid date" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United States", href: "/us/" },
      { label: "General Contractor Estimating", href: "/us/general-contractor-estimating/" },
    ],
  },
  {
    slug: "/us/public-bid-estimating/",
    title: "Public Works Estimating USA | Linden Estimating",
    description:
      "Public works estimating USA for schools, civic and infrastructure bids: bid-form compliance, unit prices, addenda tracking in USD and imperial units.",
    eyebrow: "United States - public works",
    h1: "Public works estimating USA measured to the bid form, not around it",
    intro: [
      "Public works estimating USA is a compliance exercise as much as a measuring one. The low bid that misses a unit-price line, an alternate or an addendum acknowledgment is not low - it is non-responsive. We measure public projects to the owner's bid form, item by item, so every line the form asks for has a quantity and a price basis behind it.",
      "We are a remote estimating desk serving US contractors who bid public work, and we claim no US office or agency registration. Federal opportunities are generally advertised through SAM.gov and state, county, school district and municipal work through their own portals and plan rooms; you bring the opportunity and the documents, we bring the measuring capacity behind your bid.",
    ],
    sections: [
      {
        heading: "What public works estimating USA includes",
        paragraphs: [
          "Public bid documents are prescriptive for a reason: the owner compares bids line by line. Our estimate mirrors that structure exactly, including the items contractors most often leave blank and then have to defend.",
        ],
        table: {
          head: ["Bid element", "How we handle it"],
          rows: [
            ["Base bid items", "Measured quantities in imperial units, grouped to match the bid schedule"],
            ["Unit-price schedule", "Each unit item measured separately with its unit - CY, SF, LF, ton or each - as the form states"],
            ["Alternates", "Add and deduct alternates priced apart from base bid, in the order the form lists them"],
            ["Allowances", "Carried at the owner's stated amounts, labeled so they are never double-counted"],
            ["Addenda", "Logged and incorporated, with changed quantities noted for your acknowledgment"],
          ],
        },
      },
      {
        heading: "Prevailing wage and compliance items, flagged early",
        paragraphs: [
          "Public work often carries prevailing wage requirements, certified payroll, domestic material preferences, bonding and specific insurance or licensing conditions. We do not set your wage rates or certify your compliance - that stays with your team - but we flag where those requirements touch the estimate so labor is priced on the right basis from the start.",
          "The same applies to phasing and occupancy conditions. A school renovation that only allows summer work, or a civic building that stays occupied during construction, changes crew sizes, protection and general requirements. Those conditions belong in the estimate structure, not in a footnote discovered after award.",
        ],
      },
      {
        heading: "Unit prices that survive quantity changes",
        paragraphs: [
          "On unit-price contracts the estimated quantities are the owner's, but the unit prices are yours, and they govern payment when actual quantities move. We build each unit price from its labor, material and equipment components in USD, so a price is defensible when quantities overrun and does not quietly subsidize another item when they underrun.",
          "Where the bid form mixes lump sum and unit-price items, we keep the boundary exact. Work measured in the unit schedule never also hides inside a lump sum division, which is the double-count owners' engineers look for first.",
        ],
      },
      {
        heading: "Schools, civic buildings and infrastructure",
        paragraphs: [
          "The project types differ, but the estimating discipline is the same. School work turns on phasing, summer windows and finish standards. Civic and public safety buildings carry heavy Division 01 and security scope. Water, road and site infrastructure turns on earthwork quantities, pipe runs by diameter and depth, and restoration areas.",
          "We measure each from the drawings and specifications you provide, organized by CSI division for buildings and by bid item for civil work. Sales tax treatment on public projects varies by state and owner type, so tax is shown as its own line for your team to set correctly.",
        ],
      },
      {
        heading: "What to send for a public bid",
        paragraphs: [
          "Public sets are large, but the bid form tells us what matters. Send the documents early enough that addenda can be incorporated as they issue rather than reconciled the night before the bid opening.",
        ],
        bullets: [
          "Bid form and unit-price schedule, exactly as issued",
          "Drawings, specifications and geotechnical or existing-conditions reports",
          "Instructions to bidders, wage determinations and compliance requirements",
          "All addenda to date, and a route for sending new ones",
          "Bid opening date, alternates order and your spreadsheet format",
        ],
      },
    ],
    faqs: [
      { q: "Are you registered on SAM.gov or with any agency?", a: "No, and we do not claim to be. SAM.gov is generally where federal opportunities are advertised; you hold the registrations and submit the bid. We provide estimating support behind your team." },
      { q: "Can you price prevailing wage labor?", a: "We structure labor separately so your prevailing wage rates drop straight in, and we flag where wage determinations apply. We do not invent wage rates for your locality - your team sets those from the determination in the bid documents." },
      { q: "How do you handle addenda?", a: "Each addendum is logged, affected quantities are updated, and changes are noted so your acknowledgment on the bid form matches the set you actually priced." },
      { q: "Do you measure civil and sitework items?", a: "Yes - earthwork in cubic yards, pipe by diameter and depth band, paving and restoration areas, measured to the bid item structure the owner issued." },
      { q: "Are you based in the United States?", a: "No. We are a remote service for US contractors bidding public work and claim no US office. Local licensing, bonding and submission stay with your firm; measuring capacity is what we add." },
    ],
    related: [
      { label: "Construction estimating services USA", href: "/us/", note: "Our US hub - USD, imperial units, CSI format" },
      { label: "Public bid estimating services", href: "/services/public-bid-estimating/", note: "The worldwide public bid service page" },
      { label: "Samples", href: "/samples/", note: "See how quantities and assumptions are presented" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the bid documents and opening date" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United States", href: "/us/" },
      { label: "Public Bid Estimating", href: "/us/public-bid-estimating/" },
    ],
  },
  {
    slug: "/uk/tender-pricing/",
    title: "Tender Pricing UK | Linden Estimating",
    description:
      "Tender pricing UK for contractors: NRM2 bills priced in GBP from labour, plant and materials, VAT shown separately, tender summary checked before return.",
    eyebrow: "United Kingdom - tender pricing",
    h1: "Tender pricing UK that builds every rate from labour, plant and materials",
    intro: [
      "Our tender pricing UK service prices measured bills and schedules for contractors who have the documents but not the estimating hours. Rates are built up from labour, plant and materials in GBP, preliminaries are priced against the programme rather than guessed, and the tender summary is checked line by line before your return date.",
      "We are a remote estimating desk for UK contractors and claim no UK office. Public opportunities are generally advertised through routes such as Contracts Finder and Find a Tender, and private work through your own enquiries; either way, you keep the client relationship and the final commercial judgment, and we carry the pricing workload behind it.",
    ],
    sections: [
      {
        heading: "What tender pricing UK includes",
        paragraphs: [
          "Tender estimating for contractors UK-wide usually fails in the same places: a rate copied from the last job, preliminaries as a round sum, and a summary nobody added up twice. Our structure is designed to make each of those visible while there is still time to fix them.",
        ],
        table: {
          head: ["Element", "How we price it"],
          rows: [
            ["Measured items", "NRM2-structured quantities priced from labour, plant and material build-ups in GBP"],
            ["Preliminaries", "Site setup, supervision, welfare, scaffolding and time-related items against your programme"],
            ["Provisional sums", "Carried at the stated amounts, labelled, never priced as if they were measured work"],
            ["Dayworks and percentages", "Schedules completed in the format the tender documents require"],
            ["Tender summary", "Collections checked, arithmetic verified, VAT shown separately from the tender total"],
          ],
        },
      },
      {
        heading: "Rates built up, not copied across",
        paragraphs: [
          "A brickwork rate from a housing job in one region tells you very little about a school extension in another. Labour gangs, output, merchant prices, mortar specification and access all move the number. We build each rate from its components - gang size and hours, plant, materials with waste - so you can see what the rate assumes and adjust it to your supply chain.",
          "Where you have current merchant or subcontractor quotes, send them and we build around real prices. Where you do not, we flag the items where a fresh quote will move the tender total most, so your buyers chase the prices that matter rather than every line in the bill.",
        ],
      },
      {
        heading: "Preliminaries against the programme",
        paragraphs: [
          "Preliminaries are time wearing a price tag. Site management, welfare, temporary services, scaffolding hire and protection all run by the week, so a tender priced without a programme duration is guessing at its second-largest section. Tell us the contract period and how you intend to staff the job, and we price preliminaries to match.",
          "If the programme is still being argued about, we show the weekly cost of the time-related items separately. Extending or shortening the period then reprices cleanly in negotiation instead of reopening the whole tender.",
        ],
      },
      {
        heading: "Worked example: one rate build-up, illustratively",
        paragraphs: [
          "Illustrative figures only, showing structure rather than any market rate: a square metre of cavity wall might be built as bricklayer and labourer hours at your gang rate, plus bricks, blocks, mortar, ties and insulation at merchant prices with a stated waste allowance, plus a share of mixer and scaffold time. The build-up sheet shows each component beside the total.",
          "That transparency is the point. If your merchant beats the brick price we allowed, or your gang lays faster than the output assumed, you change one component and the tender total moves honestly - instead of shaving a percentage off a rate nobody can explain.",
        ],
      },
      {
        heading: "VAT, metric measure and what to send",
        paragraphs: [
          "Quantities are measured in metric units and priced in GBP. Tender totals are presented excluding VAT, with VAT shown separately where the documents ask for it, which is the usual UK tender presentation and keeps the comparison clean. Domestic reverse charge considerations sit with your finance team; we keep the tax line visible so they can apply the right treatment.",
        ],
        bullets: [
          "Bill of quantities or schedule of works, with drawings and specification",
          "Tender return date, contract form and contract period",
          "Your labour rates, gang compositions and current merchant quotes",
          "Preliminaries requirements - staffing, welfare, access and phasing",
          "Any subcontractor quotes already received for specialist packages",
        ],
      },
    ],
    faqs: [
      { q: "Do you price bills you did not measure?", a: "Yes. Send the issued bill with the drawings and we price it as issued, flagging any quantities that look materially wrong so you can raise a tender query rather than pricing an error." },
      { q: "Can you measure and price the whole tender?", a: "Yes - takeoff or NRM2 bill first, then rate build-ups, preliminaries and summary. Scope is confirmed in writing before we start so you know exactly which stages we carry." },
      { q: "Is VAT included in the tender total?", a: "No. Totals are shown excluding VAT with VAT as a separate line where required, matching normal UK tender presentation. Your team applies the correct VAT treatment for the contract." },
      { q: "Do you find tenders for us on Contracts Finder?", a: "No. Contracts Finder and Find a Tender are routes where public opportunities are generally advertised; you select and pursue the work. We price the tenders you bring to us." },
      { q: "Are you based in the United Kingdom?", a: "No. We are a remote service for UK contractors and claim no UK office. Everything is digital, with scope, format and return-date planning agreed in writing first." },
    ],
    related: [
      { label: "Estimating services UK", href: "/uk/", note: "Our UK hub - GBP, metric and NRM2" },
      { label: "Tender pricing services", href: "/services/tender-pricing/", note: "How tender pricing works worldwide" },
      { label: "Bill of quantities service UK", href: "/uk/bill-of-quantities/", note: "NRM2 bills ready to price" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the tender documents and return date" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United Kingdom", href: "/uk/" },
      { label: "Tender Pricing", href: "/uk/tender-pricing/" },
    ],
  },
  {
    slug: "/uk/extension-estimating/",
    title: "Extension Estimating UK | Linden Estimating",
    description:
      "Extension estimating UK for builders: single and double storey extensions, loft conversions and new build houses measured in GBP by stage, VAT separate.",
    eyebrow: "United Kingdom - extensions and housing",
    h1: "Extension estimating UK measured stage by stage, from footings to finishes",
    intro: [
      "Our extension estimating UK service measures house extensions the way they are actually built: groundworks and drainage first, then structure, roof, openings, services and finishes, each stage priced separately in GBP. Builders use it to quote homeowners with confidence and to see exactly where the money sits before they commit to a fixed price.",
      "The same stage structure covers loft conversion estimating and new build house estimating, because the risks are cousins - steelwork, structural alterations and the junction between new work and an existing building. We are a remote desk for UK builders and claim no UK office; you keep the client, the site knowledge and the final price.",
    ],
    sections: [
      {
        heading: "What extension estimating UK covers, by stage",
        paragraphs: [
          "A single square-metre rate hides everything that makes one extension dearer than another. Staging the measure exposes it, and it gives you a payment-stage breakdown that matches how you will actually claim the money.",
        ],
        table: {
          head: ["Stage", "What is measured"],
          rows: [
            ["Groundworks", "Excavation, foundations, oversite, drainage runs and connections, spoil disposal"],
            ["Structure", "Cavity walls, blockwork, steel beams and posts, floor and roof structure"],
            ["Roof and openings", "Coverings, insulation, rooflights, bifold and window openings with lintels"],
            ["Knock-through", "Structural openings into the existing house, propping and making good"],
            ["Services and finishes", "Electrics, plumbing, heating alterations, plastering, joinery and decoration basis"],
          ],
        },
      },
      {
        heading: "The junction with the existing house",
        paragraphs: [
          "Extensions are won and lost at the junction. Removing a load-bearing rear wall means steel, padstones, propping and making good floors, ceilings and decorations on both sides. Drainage that runs under the new footprint has to be diverted or bridged. Existing roof lines have to be cut into and weathered.",
          "We measure those junction items as their own lines rather than hoping the wall rate absorbs them. Where drawings do not show what is inside the existing structure, the item is listed as an assumption or provisional allowance, so your quote to the homeowner is honest about what a fixed price can and cannot cover.",
        ],
      },
      {
        heading: "Loft conversions and new build houses",
        paragraphs: [
          "Loft conversion estimating follows the same logic with different traps: floor strengthening, dormer structure, stair access, fire doors and escape windows, and insulation to current standards. Each is measured from the drawings, with the structural engineer's details governing steel and timber sizes where provided.",
          "For new build house estimating - a single plot or a small development - we measure by element in metric units, so house types can be compared and repeated plots repriced when specifications change. Rates are yours to apply or ours to build from your merchant prices, agreed before we start.",
        ],
      },
      {
        heading: "Worked example: a rear extension, illustratively",
        paragraphs: [
          "Illustrative quantities only, to show the staging: a single-storey rear extension might measure as 14 cubic metres of foundation excavation, 22 square metres of cavity wall, one steel beam over a 4.2 metre knock-through, 18 square metres of flat roof with two rooflights, and a 3.6 metre bifold opening. Each stage carries its own subtotal in GBP, excluding VAT.",
          "Presented that way, the homeowner conversation changes. If the budget is tight, you can show what the rooflights or the wider opening actually cost, and agree changes against real lines instead of discounting blindly and hoping the job still pays.",
        ],
      },
      {
        heading: "VAT, drawings and what to send",
        paragraphs: [
          "Prices are presented in GBP excluding VAT, with VAT shown separately - important on domestic work where the homeowner is comparing your total against their budget. Reduced-rate or zero-rate situations, such as some conversions or new builds, are for your accountant to confirm; we keep the tax line clean so the right rate can be applied.",
        ],
        bullets: [
          "Planning and building regulations drawings, with structural details if available",
          "Specification or schedule of finishes the client has chosen",
          "Notes on drainage, access, and anything known about ground conditions",
          "Whether you want quantities only, or priced stages as well",
          "Your merchant prices or labour rates, if you want them built in",
        ],
      },
    ],
    faqs: [
      { q: "Can you estimate from planning drawings only?", a: "Yes, with assumptions stated. Planning drawings rarely show foundations, steel sizes or drainage in detail, so those items are measured on stated assumptions and flagged for confirmation at building regulations stage." },
      { q: "Do you price the extension or just measure it?", a: "Either. Many builders take quantities and apply their own rates; others send merchant prices and labour rates and take back priced stages. We confirm which before starting." },
      { q: "Is VAT included in the figures?", a: "Figures are shown excluding VAT with VAT as a separate line. Domestic extension work is normally standard-rated, but conversions and new builds can differ, so your accountant confirms the treatment." },
      { q: "Can homeowners use this service directly?", a: "Our clients are builders and contractors pricing work. If you are a homeowner, the estimate is most useful in your builder's hands, so ask them to send us the drawings." },
      { q: "Are you based in the United Kingdom?", a: "No. We are a remote estimating desk for UK builders and claim no UK office. Drawings arrive digitally and the staged estimate returns the same way." },
    ],
    related: [
      { label: "Estimating services UK", href: "/uk/", note: "Our UK hub - GBP, metric and NRM2" },
      { label: "Extension and renovation estimating", href: "/projects/extension-renovation-estimating/", note: "The worldwide extension service page" },
      { label: "Quantity takeoff service UK", href: "/uk/quantity-takeoff/", note: "Metric takeoff for UK packages" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the drawings for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United Kingdom", href: "/uk/" },
      { label: "Extension Estimating", href: "/uk/extension-estimating/" },
    ],
  },
  {
    slug: "/uk/quantity-surveying-support/",
    title: "Freelance Quantity Surveyor Estimating Support UK",
    description:
      "Freelance quantity surveyor estimating support for UK QS practices: overflow NRM2 measuring and bill checking in GBP, remote and honest about status.",
    eyebrow: "United Kingdom - QS support",
    h1: "Freelance quantity surveyor estimating support for busy UK teams",
    intro: [
      "Our freelance quantity surveyor estimating support gives UK QS practices, contractors and subcontractors overflow measuring capacity without a permanent hire. Bills of quantities to NRM2, package takeoffs, tender document preparation and bill checking - measured in metric units, structured for GBP pricing, and returned in the format your team already uses.",
      "One point of honesty first: we are an estimating support desk, not a chartered surveying practice, and we do not imply RICS status or sign off work that requires it. Your qualified team keeps professional responsibility, client contact and final sign-off. We carry the measuring volume that would otherwise force you to turn work away or miss a tender date.",
    ],
    sections: [
      {
        heading: "What the support covers",
        paragraphs: [
          "The work that piles up in a QS office is rarely the judgement calls - it is the measuring volume underneath them. That is the layer we take, to your templates and your house style.",
        ],
        table: {
          head: ["Task", "What you receive"],
          rows: [
            ["NRM2 bills of quantities", "Measured bills with preliminaries, measured work, provisional sums and summary"],
            ["Package takeoffs", "Trade packages measured for subcontractor enquiry or tender comparison"],
            ["Bill checking", "Issued bills remeasured on major items, differences reported with marked drawings"],
            ["Cost plan quantities", "Elemental quantities for early cost plans, labelled by design stage"],
            ["Tender analysis support", "Returned tenders tabulated and checked for arithmetic and qualifications"],
          ],
        },
      },
      {
        heading: "Measured to NRM2, in your format",
        paragraphs: [
          "Where a formal bill is wanted, we measure in line with NRM2 principles: work sections, item descriptions that carry the specification reference, and quantities in the units the rules prescribe. Preliminaries, provisional sums, prime cost sums and daywork schedules sit in their proper places rather than being squeezed into measured rates.",
          "If your practice prices from a rate library or a standard spreadsheet, send the template and we measure into it. Quantities arrive ready for your rates, in GBP terms, with VAT excluded from totals in the usual tender presentation. The marked-up drawings come with the file so any item can be audited back to a sheet.",
        ],
      },
      {
        heading: "Overflow without the overhead",
        paragraphs: [
          "QS workloads spike around tender dates and framework deadlines, then ease. A permanent hire sized for the spike is idle between them; a freelancer found in a panic is a quality gamble. A standing support arrangement smooths the spike: you send the packages that would break the programme, we confirm scope and timing in writing, and your team reviews rather than measures.",
          "Confidentiality is treated as standard. Drawings and bills are used only for your commission, and if your client requires an NDA before documents move, send it and we will work under it.",
        ],
      },
      {
        heading: "Worked example: checking an issued bill, illustratively",
        paragraphs: [
          "Illustrative only: on a housing tender, remeasuring the major items might show substructure concrete within a small margin of the issued quantity, brickwork close, but roof coverings understated because a dormer cheek area was missed, and drainage runs short by one chamber. Each difference is reported with the drawing reference and the quantity effect.",
          "Your team then decides whether to raise a tender query, qualify the return, or price the risk. That decision is commercial judgement - ours is simply to make sure it is taken with the real quantities on the table.",
        ],
      },
      {
        heading: "What to send us",
        paragraphs: [
          "A drawing register matters more than anything. It lets us log what we measured against, flag missing sheets before they become missing quantities, and scale-check each drawing before measuring begins.",
        ],
        bullets: [
          "Drawings with register, specification and any preliminaries requirements",
          "The standard you want - NRM2 bill, package takeoff or elemental quantities",
          "Your spreadsheet template or rate library format",
          "Tender or reporting date, and the order of priority if several packages",
          "Any client confidentiality or NDA requirements",
        ],
      },
    ],
    faqs: [
      { q: "Are you chartered quantity surveyors?", a: "No, and we do not imply it. We provide estimating and measuring support; professional sign-off, client advice and any work requiring chartered status stay with your qualified team." },
      { q: "Can you work in our spreadsheet template?", a: "Yes. Send the template and we measure into your structure, so quantities land ready for your rates and your checking process." },
      { q: "Do you price as well as measure?", a: "We can build rates from labour, plant and materials in GBP if you provide your rate basis, or deliver quantities only for your team to price. Scope is confirmed in writing first." },
      { q: "How is VAT treated?", a: "Totals exclude VAT, shown separately where needed, in line with normal UK tender presentation. Your team applies the correct treatment for the contract." },
      { q: "Are you based in the United Kingdom?", a: "No. We are a remote support desk for UK practices and contractors and claim no UK office. The arrangement works because measuring is digital; judgement and sign-off stay with you." },
    ],
    related: [
      { label: "Estimating services UK", href: "/uk/", note: "Our UK hub - GBP, metric and NRM2" },
      { label: "Bill of quantities service UK", href: "/uk/bill-of-quantities/", note: "Formal NRM2 bills for tender" },
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "How our BOQ service works worldwide" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the package and the date you need it" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United Kingdom", href: "/uk/" },
      { label: "Quantity Surveying Support", href: "/uk/quantity-surveying-support/" },
    ],
  },
  {
    slug: "/ca/pricing/",
    title: "Quantity Takeoff Canada CAD | Linden Estimating",
    description:
      "Quantity takeoff Canada CAD pricing explained: what drives construction takeoff pricing Canada-wide, GST and HST shown separately, fixed fee confirmed first.",
    eyebrow: "Canada - pricing",
    h1: "Quantity takeoff Canada CAD: what drives the fee before you commit",
    intro: [
      "Quantity takeoff Canada CAD pricing is the first question Canadian contractors ask us, and the honest answer is that the fee follows the work: how many sheets, how many trades, how complete the drawings are, and how close the closing date sits. This page explains construction takeoff pricing Canada-wide in those terms, so you can judge a quote - ours or anyone's - before you send a drawing set.",
      "We are a remote estimating desk for Canadian contractors and claim no Canadian office. Every job is quoted as a fixed fee in writing after we see the drawings, on a CAD basis, with the scope and format stated plainly. No hourly meter running while you wonder what the total will be.",
    ],
    sections: [
      {
        heading: "What drives quantity takeoff Canada CAD fees",
        paragraphs: [
          "Two projects with the same floor area can carry very different measuring loads. A warehouse shell is repetitive; a multi-unit residential building with six unit types, amenity spaces and underground parking is not. These are the drivers we price from, in roughly the order they move the fee.",
        ],
        table: {
          head: ["Fee driver", "Why it moves the price"],
          rows: [
            ["Sheet count and complexity", "More drawings, details and sections mean more measuring and cross-checking"],
            ["Number of trades", "A single-trade takeoff is a fraction of a full multi-trade measure"],
            ["Drawing completeness", "Issued-for-tender sets measure cleanly; early sets need stated assumptions"],
            ["Units and format", "Metric, imperial or both, and whether quantities land in your template"],
            ["Closing date pressure", "Work that must jump the queue costs more than work planned ahead"],
          ],
        },
      },
      {
        heading: "Fixed fee, confirmed after we see the drawings",
        paragraphs: [
          "We do not publish a per-page rate card, because a rate card would pretend all sheets are equal. Instead, send the drawing set and the closing date, and we reply with a fixed fee, the scope it covers, the format you will receive and the date it will be back. If the set is too incomplete to measure honestly, we tell you that and explain what would make it measurable.",
          "That fixed fee is the fee. Addenda that change quantities are handled as agreed in the scope confirmation, so there are no surprise invoices for revision work you did not approve.",
        ],
      },
      {
        heading: "CAD basis, GST and HST shown separately",
        paragraphs: [
          "Estimates and quantities are prepared on a CAD basis, with labour, material and equipment separated so your team can apply current Canadian supplier pricing. Tax is never buried in the numbers: GST, HST or provincial sales tax treatment differs by province and project type, so tax sits on its own line for your team to set correctly.",
          "The same discipline applies to our own fee. The quote states the fee and the tax treatment plainly, so your accounts team is not reverse-engineering an invoice.",
        ],
      },
      {
        heading: "Worked example: two jobs, two fees, illustratively",
        paragraphs: [
          "Illustrative comparison only, without dollar figures, because the point is the structure: a single-trade drywall takeoff for a retail fit-out - a handful of sheets, one package boundary, standard wall types - sits at the small end of the scale. A full multi-trade measure for a six-storey wood-frame residential building, with parking levels, unit-type repetition and a closing date inside the same week, sits at the large end.",
          "Both are quoted the same way: drawings reviewed first, scope and fixed fee in writing, then measuring starts. If you send both kinds of work over time, you will see the fee move with the drivers in the table above, which is how you know the pricing is honest.",
        ],
      },
      {
        heading: "Metric, imperial and CSI format in Canada",
        paragraphs: [
          "Canadian drawings live in both unit systems - metric on institutional and civil work, imperial still common in residential and wood-frame construction. We measure in the units your drawings use and state them on every sheet, converting only where you ask, so quantities match how your suppliers sell and your crews build.",
          "Quantities are organized by CSI MasterFormat division where a full measure is wanted, which matches how Canadian general contractors structure bid forms and how institutional owners such as municipalities and school boards generally tender work through their portals and services such as MERX or BidNet.",
        ],
        bullets: [
          "Drawing set with sheet list, plus specifications for the trades involved",
          "Closing date and the order of priority if several jobs land together",
          "Units required - metric, imperial or both - and your spreadsheet template",
          "Package boundary if the takeoff is single-trade",
          "Province of the project, so tax lines are structured correctly",
        ],
      },
    ],
    faqs: [
      { q: "How much does a quantity takeoff cost in Canada?", a: "It depends on sheets, trades, drawing completeness and deadline, which is why we quote a fixed fee after seeing the set rather than publishing a rate card. Send the drawings and closing date and the quote states fee, scope and delivery date in writing." },
      { q: "Is the fee in CAD?", a: "Quotes for Canadian work are prepared on a CAD basis with tax treatment stated separately, so there is no currency conversion surprise between quote and invoice." },
      { q: "Do you charge by the hour or by the sheet?", a: "Neither. A fixed fee for a defined scope, confirmed before measuring starts. Hourly billing rewards slow work and per-sheet pricing pretends all sheets are equal." },
      { q: "How are GST and HST handled in estimates?", a: "As separate lines. GST, HST and provincial tax treatment varies by province and project type, so quantities and cost build-ups stay tax-exclusive with the tax line visible for your team to set." },
      { q: "Are you based in Canada?", a: "No. We are a remote desk for Canadian contractors and claim no Canadian office. You keep local pricing knowledge and client relationships; we add measuring capacity." },
    ],
    related: [
      { label: "Estimating service Canada", href: "/ca/", note: "Our Canada hub - CAD, ICI and multi-unit work" },
      { label: "Pricing", href: "/pricing/", note: "How estimating fees work worldwide" },
      { label: "Estimating fee calculator", href: "/tools/estimating-fee-calculator/", note: "Place your job in a scope band" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a fixed fee in writing" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Canada", href: "/ca/" },
      { label: "Pricing", href: "/ca/pricing/" },
    ],
  },
  {
    slug: "/ca/subcontractor-takeoff/",
    title: "Subcontractor Takeoff Canada | Linden Estimating",
    description:
      "Subcontractor takeoff Canada for trade contractors: single-trade quantities in CAD, metric or imperial, CSI divisions, exclusions listed for bid day.",
    eyebrow: "Canada - subcontractors",
    h1: "Subcontractor takeoff Canada for trade contractors chasing closing dates",
    intro: [
      "Our subcontractor takeoff Canada service measures single-trade packages for Canadian trade contractors - framing, drywall, electrical, plumbing, mechanical, concrete, masonry and more. You send the drawings and the closing date; we return quantities in the units your drawings use, organized by CSI division, with a marked-up set showing what was measured.",
      "Trade takeoff Canada-wide lives or dies on package boundaries, so exclusions and assumptions are listed in writing with every file. We are a remote desk and claim no Canadian office; your team keeps supplier pricing, labour judgment and the final number, and we carry the measuring when bids stack up in the same week.",
    ],
    sections: [
      {
        heading: "What a subcontractor takeoff Canada file contains",
        paragraphs: [
          "A takeoff you cannot audit is just a number. Every file we return can be traced back to a sheet, a detail and a stated assumption, which is what lets your estimator price with confidence instead of re-measuring our work.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Trade quantities", "Counts, lengths and areas in metric or imperial units, grouped by system and floor"],
            ["Marked-up drawings", "Colour-marked sheets showing exactly what was counted, sheet by sheet"],
            ["Material list basis", "Quantities structured for supplier quotes - sizes, types and lengths separated"],
            ["Exclusions list", "Written scope boundary ready to attach to your bid submission"],
            ["Addenda log", "Each addendum noted with the quantities it changed"],
          ],
        },
      },
      {
        heading: "Wood frame, ICI and multi-unit work",
        paragraphs: [
          "Canadian subcontracting spans wood-frame residential, institutional and commercial ICI work, and multi-unit buildings where repetition is the whole game. A six-storey wood-frame project might have four unit types repeated across floors; we measure each type once, multiply it out transparently, and keep corridors, amenity areas and parking levels separate so phasing and progress claims stay clean.",
          "On ICI work the drawings are usually metric and the specifications heavier. We measure to the specification as well as the plans, because the detail that costs money - fire ratings, acoustic assemblies, backing requirements - often lives in the spec section rather than on the drawing.",
        ],
      },
      {
        heading: "Winter conditions and Canadian specifics",
        paragraphs: [
          "Canadian bids carry items that southern estimating templates forget: winter heating and hoarding, snow clearing, frost protection for concrete, and shorter effective seasons for exterior work. We do not price your winter conditions for you, but we flag where the schedule and location make them relevant so the allowance is a decision, not an oversight.",
          "The same applies to tax. Quantities are tax-exclusive, and any priced summary shows GST, HST or provincial tax as a separate line for your province and project type, in CAD, rather than embedding an assumed rate in material prices.",
        ],
      },
      {
        heading: "Worked example: an electrical package, illustratively",
        paragraphs: [
          "Illustrative quantities only, showing structure: a multi-unit electrical takeoff might return device counts by type and unit, panel schedules counted by size, feeder runs by cable type and length, and common-area lighting separated from in-suite work. Each count traces to a marked plan.",
          "Split that way, your supplier can quote gear accurately, your labour can be priced by system, and if the general contractor asks for a price to add a unit type, you can answer from the file instead of starting again.",
        ],
      },
      {
        heading: "What to send for a trade takeoff",
        paragraphs: [
          "The package boundary is the most important thing you send. Tell us what your trade carries on this project - and what the GC carries - because the same drawings produce different quantities depending on where that line sits.",
        ],
        bullets: [
          "Drawings and specifications for your division, with sheet list",
          "Package boundary - inclusions, exclusions and who supplies what",
          "Closing date and bid form requirements, including alternates",
          "Units required and your spreadsheet template, if you use one",
          "Province and project type, for tax line structure",
        ],
      },
    ],
    faqs: [
      { q: "Which trades do you measure in Canada?", a: "Single-trade packages across the CSI divisions, including framing, drywall, electrical, plumbing, mechanical, concrete and masonry. If a package is outside what we measure well, we say so before quoting." },
      { q: "Metric or imperial units?", a: "Whichever your drawings use, stated on every sheet. Institutional work is usually metric, residential often imperial; we convert only where you ask us to." },
      { q: "Do you apply Canadian supplier pricing?", a: "If you send supplier quotes or labour rates, we build them in. Otherwise quantities arrive structured for your team to price in CAD, with tax shown separately." },
      { q: "How do addenda get handled?", a: "Send each addendum as it issues. We update affected quantities and log what changed, so your bid reflects the latest set and your exclusions stay accurate." },
      { q: "Are you based in Canada?", a: "No. We are a remote takeoff desk for Canadian trade contractors and claim no Canadian office. Local pricing and relationships stay with you; measuring capacity is what we add." },
    ],
    related: [
      { label: "Estimating service Canada", href: "/ca/", note: "Our Canada hub - CAD, ICI and multi-unit work" },
      { label: "Estimating services for subcontractors", href: "/for/subcontractors/", note: "How subcontractor support works worldwide" },
      { label: "Quantity takeoff Canada CAD pricing", href: "/ca/pricing/", note: "What drives the fee for a takeoff" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send your package and closing date" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Canada", href: "/ca/" },
      { label: "Subcontractor Takeoff", href: "/ca/subcontractor-takeoff/" },
    ],
  },
  {
    slug: "/ca/bid-leveling/",
    title: "Bid Leveling Canada | Linden Estimating",
    description:
      "Bid leveling Canada for general contractors: subcontractor quotes normalized to one scope, scope gap analysis Canada-wide in CAD with GST and HST separate.",
    eyebrow: "Canada - bid leveling",
    h1: "Bid leveling Canada that compares complete scope, not low numbers",
    intro: [
      "Bid leveling Canada is where general contractors find out whether the low quote is actually low. We normalize subcontractor quotes to one scope basis - same inclusions, same exclusions priced, same alternates separated - so your award decision in CAD rests on complete prices rather than optimistic ones.",
      "Scope gap analysis Canada-wide follows the same discipline: every gap between what the drawings require and what a quote covers is listed, valued and tracked to clarification. We are a remote desk for Canadian GCs and claim no Canadian office; your team keeps subcontractor relationships and the award call, and we do the comparison work that closing week never leaves time for.",
    ],
    sections: [
      {
        heading: "What bid leveling Canada includes",
        paragraphs: [
          "Leveling is not a spreadsheet with three totals and a highlighted minimum. It is a scope audit of each quote against the drawings, specifications and bid form, presented so the award meeting can see risk as clearly as price.",
        ],
        table: {
          head: ["Leveling element", "What you receive"],
          rows: [
            ["Scope normalization", "Each quote restated on the same inclusions basis, division by division"],
            ["Exclusions priced", "Every exclusion listed with a check value, so gaps carry a CAD figure"],
            ["Alternates and unit prices", "Separated from base bid and compared in the order the bid form states"],
            ["Qualifications log", "Conditions, validity periods and assumptions each bidder attached"],
            ["Award recommendation basis", "Leveled totals with risk notes, ready for your team's decision"],
          ],
        },
      },
      {
        heading: "Where scope gaps hide in Canadian bids",
        paragraphs: [
          "The recurring gaps are familiar: winter conditions and hoarding assumed by nobody, firestopping between trades, backing and blocking, testing and commissioning support, crane time and hoisting, and cleanup responsibilities. On institutional work tendered through portals such as MERX or BidNet, the documents are prescriptive, which makes gaps easier to prove - if someone checks.",
          "We check each quote against the specification sections for its division, not just the drawings. The item that causes the dispute is usually specified in text and absent from the quote, and it is far cheaper to surface it before award than to buy it afterward as an extra.",
        ],
      },
      {
        heading: "Tax, currency and comparison hygiene",
        paragraphs: [
          "Quotes arrive in inconsistent tax states - some include GST or HST, some exclude it, some are silent. We restate every quote tax-exclusive in CAD, with GST, HST or provincial tax shown as its own line, because a comparison that mixes tax treatments will pick the wrong bidder with complete confidence.",
          "Validity periods, escalation conditions and payment terms are logged beside the prices for the same reason. A quote that expires before award or escalates monthly is not the same price as one held firm, and the leveling sheet should say so.",
        ],
      },
      {
        heading: "Worked example: three drywall quotes, illustratively",
        paragraphs: [
          "Illustrative structure only: three drywall quotes arrive, the lowest well under the others. Leveling shows it excludes shaft walls, acoustic insulation and finishing above ceilings, while the middle quote includes all three and the highest includes them plus winter heating. Priced gaps bring the low quote level with the middle one, and the award discussion becomes about capacity and track record instead of a false saving.",
          "That is the entire value of the exercise. The leveling sheet does not pick your subcontractor - it stops you picking one based on scope they never offered to provide.",
        ],
      },
      {
        heading: "What to send for leveling",
        paragraphs: [
          "Leveling quality depends on the documents behind the quotes. The bid form and specifications matter as much as the quote letters themselves, because they define the scope every bidder was supposed to price.",
        ],
        bullets: [
          "All subcontractor quotes for the divisions to be leveled, as received",
          "Bid form, drawings and specifications the quotes were based on",
          "Addenda list, so quotes priced on old sets are identified",
          "Alternates and unit-price requirements, in bid-form order",
          "Award date and any owner reporting format you must match",
        ],
      },
    ],
    faqs: [
      { q: "Do you contact subcontractors for clarifications?", a: "We prepare the clarification questions from the gaps we find; your team sends them, since the relationships are yours. Answers come back to us and the leveling sheet is updated." },
      { q: "Can you level quotes without measured quantities?", a: "Yes, by auditing each quote against drawings and specifications. Where we also hold a measured takeoff, gaps can be valued more precisely, and we will tell you which basis a check value rests on." },
      { q: "How is tax handled in the comparison?", a: "Every quote is restated tax-exclusive in CAD, with GST, HST or provincial tax as a separate line, so bidders are compared on the same basis regardless of how they presented their numbers." },
      { q: "Is leveling only for general contractors?", a: "Mostly, but owners and construction managers also use it before award, and subcontractors sometimes ask us to check their own quote for gaps before submission. The method is the same." },
      { q: "Are you based in Canada?", a: "No. We are a remote desk supporting Canadian general contractors and claim no Canadian office. Award decisions and subcontractor relationships stay with your team." },
    ],
    related: [
      { label: "Estimating service Canada", href: "/ca/", note: "Our Canada hub - CAD, ICI and multi-unit work" },
      { label: "Bid leveling and scope gaps", href: "/services/bid-leveling-scope-gap/", note: "How leveling sheets are structured worldwide" },
      { label: "Subcontractor takeoff Canada", href: "/ca/subcontractor-takeoff/", note: "Measured scope to level quotes against" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the quotes and the bid documents" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Canada", href: "/ca/" },
      { label: "Bid Leveling", href: "/ca/bid-leveling/" },
    ],
  },
  {
    slug: "/au/quantity-takeoff/",
    title: "Construction Takeoff Services Australia | Linden Estimating",
    description:
      "Construction takeoff services Australia: quantity takeoff Australia-wide in metric units to ASMM and ANZSMM, AUD basis, GST shown separately. Fixed quote first.",
    eyebrow: "Australia - quantity takeoff",
    h1: "Construction takeoff services Australia measured in metric, to ASMM and ANZSMM",
    intro: [
      "Our construction takeoff services Australia measure building work in metric units for builders, subcontractors and quantity surveyors who need quantities they can price and defend. Quantity takeoff Australia-wide is structured to ASMM or ANZSMM principles where a formal bill is wanted, or grouped by trade package where a builder simply needs to order and price.",
      "We are a remote estimating desk for Australian clients and claim no Australian office. Government work is generally advertised through routes such as AusTender and state portals, and private work through your own tender invitations; you keep the client and the local pricing knowledge, and we add measuring capacity in AUD terms with GST kept visible.",
    ],
    sections: [
      {
        heading: "What construction takeoff services Australia include",
        paragraphs: [
          "A takeoff is only useful if the person pricing it can see what was counted, in what unit, and on what basis. Every file states its measurement basis up front and arrives with the marked-up drawings behind it.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured quantities", "Metric quantities - square metres, lineal metres, cubic metres and counts - by element or trade"],
            ["ASMM / ANZSMM structure", "Bills structured to the standard method where a formal tender document is required"],
            ["Marked-up plans", "Colour-marked sheets showing what was measured, drawing by drawing"],
            ["Openings and waste basis", "Deduction rules and waste allowances stated, never silently embedded"],
            ["Assumptions list", "Every judgement call in writing, ready to qualify your tender"],
          ],
        },
      },
      {
        heading: "ASMM, ANZSMM and when each applies",
        paragraphs: [
          "Australia measures under two related traditions. ASMM, the Australian Standard Method of Measurement, is the long-standing basis for bills of quantities, while ANZSMM is the joint Australia and New Zealand method used where that standard is specified. The practical difference for a tenderer is item structure and description rules, and getting it wrong makes rates hard to compare.",
          "Tell us which standard the documents call for and we measure to it. Where no standard is specified - common on builder and subcontractor packages - we group quantities by trade and element in a structure your suppliers and subcontractors can price directly, with boundaries stated.",
        ],
      },
      {
        heading: "Metric measure that matches how you order",
        paragraphs: [
          "Quantities are only half the job; the other half is presenting them the way materials are bought. Brickwork in square metres with openings stated, roofing by area and pitch, framing timber by size and length, concrete by cubic metre and strength grade - each item structured so a supplier quote or a subcontractor price drops straight onto it.",
          "Waste is shown as its own allowance where it applies, rather than inflated into the measured quantity. That way your measured figure stays auditable against the drawings, and your ordering figure is a deliberate decision you can adjust to the product and the site.",
        ],
      },
      {
        heading: "Worked example: a brick veneer wall, illustratively",
        paragraphs: [
          "Illustrative quantities only: a brick veneer external wall might be measured as 96 square metres of brickwork with window and door openings deducted and listed, 88 square metres of sarking, lineal metres of cavity flashing and weep holes counted, and wall ties as a counted item. The frame behind it is measured separately by stud size and spacing.",
          "Priced that way, the bricklayer, the frame carpenter and the materials supplier each see their own scope without overlap, and a variation to a window size reprices from the same lines instead of reopening the whole wall rate.",
        ],
      },
      {
        heading: "GST, AUD and what to send",
        paragraphs: [
          "Cost build-ups are prepared on an AUD basis with labour, materials and plant separated. GST is shown as its own line, never embedded in rates, matching the usual Australian tender presentation and keeping comparisons clean. Your team applies the correct GST treatment for the contract.",
        ],
        bullets: [
          "Drawings with a register, plus specification and finishes schedules",
          "The standard required - ASMM, ANZSMM or trade-package grouping",
          "Tender closing date and the format your team prices in",
          "Package boundary if the takeoff is for one trade only",
          "Any supplier pricing or labour rates you want built in",
        ],
      },
    ],
    faqs: [
      { q: "Do you measure to ASMM or ANZSMM?", a: "Whichever the documents specify. Where neither is called for, we group quantities by trade and element with boundaries stated, which suits builder and subcontractor pricing." },
      { q: "Are quantities metric?", a: "Yes. Australian work is measured in metric units - square metres, lineal metres, cubic metres and counts - with the basis stated on every file." },
      { q: "Is GST included in priced summaries?", a: "No. Totals are shown excluding GST with GST as a separate line, in AUD, so your team applies the correct treatment and comparisons stay clean." },
      { q: "Do you find tenders on AusTender for us?", a: "No. AusTender and state portals are where government opportunities are generally advertised; you select the work and we measure the packages you bring to us." },
      { q: "Are you based in Australia?", a: "No. We are a remote desk for Australian builders and subcontractors and claim no Australian office. Local pricing and client relationships stay with you." },
    ],
    related: [
      { label: "Estimating Australia", href: "/au/", note: "Our Australia hub - AUD, metric, ASMM and ANZSMM" },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "How takeoff works worldwide" },
      { label: "Quantity surveying and BOQ Australia", href: "/au/quantity-surveying-boq/", note: "Formal bills for tender" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings and the closing date" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Australia", href: "/au/" },
      { label: "Quantity Takeoff", href: "/au/quantity-takeoff/" },
    ],
  },
  {
    slug: "/au/residential-estimating/",
    title: "Residential Estimating Australia | Linden Estimating",
    description:
      "Residential estimating Australia for builders: house takeoff Australia-wide by construction stage in AUD, inclusions separated, GST shown separately.",
    eyebrow: "Australia - residential",
    h1: "Residential estimating Australia for builders pricing houses stage by stage",
    intro: [
      "Our residential estimating Australia service measures houses the way they are built and claimed: slab and footings, frame, roof, brickwork or cladding, lock-up, fit-off and finishes, each stage quantified separately in metric units. Builders use the stage structure for client pricing, progress claims and supplier orders from the same file.",
      "House takeoff Australia-wide turns on inclusions, so we separate the base house from the upgrades clients actually argue about - stone benchtops, higher ceilings, upgraded appliances, alfresco extensions. We are a remote desk for Australian builders and claim no Australian office; you keep the client relationship and local trade pricing, and we carry the measuring.",
    ],
    sections: [
      {
        heading: "What residential estimating Australia covers, by stage",
        paragraphs: [
          "A house priced as one lump sum cannot answer a client's simplest question: what does this change cost? Staging the estimate answers it from the file, and matches the progress payment stages in a typical residential contract.",
        ],
        table: {
          head: ["Stage", "What is measured"],
          rows: [
            ["Slab and footings", "Excavation, piers, slab concrete by grade, reinforcement and membrane"],
            ["Frame", "Wall frames, trusses, bracing, tie-downs and structural steel where specified"],
            ["Roof and external walls", "Roofing by area and pitch, brickwork or cladding, windows and external doors"],
            ["Lock-up and fit-off", "Plasterboard, joinery, kitchen and bathroom fit-off items counted by type"],
            ["Finishes and externals", "Flooring, tiling, painting areas, driveway, fencing and landscaping basis"],
          ],
        },
      },
      {
        heading: "Inclusions, upgrades and provisional sums",
        paragraphs: [
          "Residential disputes rarely start with the slab. They start with an inclusion list that two people read differently. We structure the estimate so standard inclusions, selected upgrades and provisional sum or prime cost items sit in separate sections, each labelled, so the contract sum can be explained line by line.",
          "Where selections are not yet made - tiles, tapware, appliances - the allowance is shown as an allowance, not dressed up as a measured price. When the client selects, the difference is a clean adjustment rather than an argument about what the original figure contained.",
        ],
      },
      {
        heading: "Single homes, duplexes and small developments",
        paragraphs: [
          "The same stage structure scales from a single custom home to duplexes and small multi-dwelling developments. Repeated house types are measured once and multiplied transparently, with shared items - common driveways, retaining, services connections - kept separate so costs can be allocated per dwelling honestly.",
          "Site costs get their own section: excavation and spoil, retaining walls, stormwater, service connections and any slope or access allowances the drawings and site information support. Site costs buried in a square-metre rate are how residential margins quietly disappear.",
        ],
      },
      {
        heading: "Worked example: reading a stage summary, illustratively",
        paragraphs: [
          "Illustrative structure only: a single-storey brick veneer home summary might show slab and footings as the first stage total, frame and roof next, then brickwork and lock-up, fit-off, and finishes, with provisional sums and site costs listed below the base house total and GST shown separately in AUD.",
          "Read that way, a client meeting stays factual. Raising ceiling height reprices frame, brickwork and plasterboard lines. Deleting the alfresco removes its slab, roof and paving lines. Nobody has to discount blindly and hope.",
        ],
      },
      {
        heading: "GST and what to send",
        paragraphs: [
          "Figures are presented in AUD excluding GST, with GST as its own line. Residential building contracts have their own presentation requirements in each state, so we keep the tax line clean for your contract format rather than embedding it in stage totals.",
        ],
        bullets: [
          "Floor plans, elevations, sections and structural drawings",
          "Inclusions list and any client selections already made",
          "Site information - survey, soil classification and services if available",
          "Whether you want quantities only, or priced stages from your rates",
          "Your trade and supplier pricing, if you want it built in",
        ],
      },
    ],
    faqs: [
      { q: "Can you estimate from concept plans?", a: "Yes, with assumptions and allowances labelled by design stage. Early plans rarely fix structure or selections, so those items are shown as allowances rather than false precision." },
      { q: "Do you price the house or just measure it?", a: "Either. Many builders take stage quantities and apply their own trade pricing; others send rates and take back priced stages in AUD. Scope is confirmed in writing first." },
      { q: "How are provisional sums handled?", a: "Shown separately at the stated allowance, never merged into measured work, so client selections adjust cleanly against the original figure." },
      { q: "Is GST included?", a: "Stage totals exclude GST, with GST as a separate line, so the figures drop into your contract format and state requirements." },
      { q: "Are you based in Australia?", a: "No. We are a remote estimating desk for Australian builders and claim no Australian office. Local trade pricing and client contact stay with you." },
    ],
    related: [
      { label: "Estimating Australia", href: "/au/", note: "Our Australia hub - AUD, metric, ASMM and ANZSMM" },
      { label: "Residential construction estimating", href: "/projects/residential-estimating/", note: "The worldwide residential service page" },
      { label: "Construction takeoff services Australia", href: "/au/quantity-takeoff/", note: "Metric takeoff to ASMM and ANZSMM" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the plans and inclusions list" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Australia", href: "/au/" },
      { label: "Residential Estimating", href: "/au/residential-estimating/" },
    ],
  },
  {
    slug: "/au/commercial-estimating/",
    title: "Commercial Estimating Australia | Linden Estimating",
    description:
      "Commercial estimating Australia for builders and subcontractors: offices, retail, warehouses and fit-out measured in metric units, AUD, GST separate.",
    eyebrow: "Australia - commercial",
    h1: "Commercial estimating Australia for offices, retail, warehouses and fit-out",
    intro: [
      "Our commercial estimating Australia service measures commercial projects for builders and subcontractors tendering offices, retail, warehouses, childcare, medical and mixed-use work. Quantities are metric, structured by element and trade for AUD pricing, with base build and fit-out kept apart so tenancy scope never contaminates the shell price.",
      "Commercial tenders in Australia are often won on programme and preliminaries as much as trade rates, so we price those sections against your stated duration rather than as a percentage. We are a remote desk and claim no Australian office; government opportunities are generally advertised through AusTender and state portals, and you bring the tender while we carry the measuring load.",
    ],
    sections: [
      {
        heading: "What commercial estimating Australia includes",
        paragraphs: [
          "Commercial documents mix shell, services and fit-out in one set, and the estimate has to untangle them. Our structure follows how the job will be bought: trade packages a subcontractor can price, preliminaries tied to time, and provisional items labelled.",
        ],
        table: {
          head: ["Section", "What you receive"],
          rows: [
            ["Structure and envelope", "Concrete, steel, roofing and cladding measured by element in metric units"],
            ["Services packages", "Mechanical, electrical, hydraulic and fire quantities grouped for subcontractor pricing"],
            ["Fit-out", "Partitions, ceilings, joinery and finishes separated by tenancy or area"],
            ["Preliminaries", "Site setup, supervision, cranage and time-related items against your programme"],
            ["Provisional sums", "Carried at stated amounts and labelled, with GST shown separately"],
          ],
        },
      },
      {
        heading: "Base build versus fit-out",
        paragraphs: [
          "The most expensive commercial misunderstanding is scope that sits between landlord base build and tenant fit-out: ceilings, air-conditioning distribution, lighting, floor finishes and amenities. We measure the two scopes in separate sections with the boundary stated, so a variation or a tenancy change reprices one section without reopening the other.",
          "For retail and office fit-out tenders, quantities are grouped by tenancy and by trade, which matches how fit-out subcontractors quote and how progress claims are assessed. After-hours work, mall or building management requirements and staging constraints are flagged as preliminaries items where the documents impose them.",
        ],
      },
      {
        heading: "Warehouses and industrial buildings",
        paragraphs: [
          "Industrial estimating turns on repetition and span: portal frames by bay, purlins and girts, roof and wall cladding by area, slab by thickness and load, hardstand and drainage externally. We measure by bay and element so a change in building length or height reprices from the same structure.",
          "Fire services, dock equipment, office pods inside the warehouse and mezzanine structures are measured as their own packages, because they are bought from specialists and priced on different logic to the shell.",
        ],
      },
      {
        heading: "Worked example: a small commercial tender, illustratively",
        paragraphs: [
          "Illustrative structure only: a two-storey commercial building summary might show structure and envelope as the largest section, services packages next, fit-out separated for the ground-floor tenancy, preliminaries tied to a stated programme in weeks, and provisional sums below the line with GST shown separately in AUD.",
          "That layout lets the tender review ask commercial questions properly. What does a four-week programme extension cost in preliminaries? Which services package carries the most scope risk? What is genuinely provisional, and what have we actually measured?",
        ],
      },
      {
        heading: "GST, standards and what to send",
        paragraphs: [
          "Where a formal bill is required, we measure to ASMM or ANZSMM as specified; otherwise quantities are grouped by element and trade for direct pricing. Totals exclude GST, shown as its own line in AUD, in line with normal Australian tender presentation.",
        ],
        bullets: [
          "Architectural, structural and services drawings with a register",
          "Specification, finishes schedules and tenancy scope definitions",
          "Tender closing date, contract form and programme duration",
          "Preliminaries requirements - access, staging and working hours",
          "Subcontractor quotes already received, if leveling is wanted",
        ],
      },
    ],
    faqs: [
      { q: "Do you measure services packages as well as structure?", a: "Yes - mechanical, electrical, hydraulic and fire quantities grouped for subcontractor pricing, alongside structure, envelope and fit-out. Scope per division is confirmed in writing first." },
      { q: "Can you separate base build and fit-out?", a: "Yes, and we recommend it. The two scopes are measured in separate sections with the boundary stated, so tenancy changes and variations reprice cleanly." },
      { q: "Is GST included in tender totals?", a: "No. Totals are shown excluding GST with GST as a separate line in AUD, matching normal Australian tender presentation." },
      { q: "Do you source tenders from AusTender?", a: "No. AusTender and state portals are where government work is generally advertised; you pursue the opportunities and we measure and price the packages you bring." },
      { q: "Are you based in Australia?", a: "No. We are a remote estimating desk for Australian builders and subcontractors and claim no Australian office. Local pricing and client relationships stay with you." },
    ],
    related: [
      { label: "Estimating Australia", href: "/au/", note: "Our Australia hub - AUD, metric, ASMM and ANZSMM" },
      { label: "Commercial estimating services", href: "/projects/commercial-estimating/", note: "The worldwide commercial service page" },
      { label: "Construction takeoff services Australia", href: "/au/quantity-takeoff/", note: "Metric takeoff to ASMM and ANZSMM" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the tender set and closing date" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Australia", href: "/au/" },
      { label: "Commercial Estimating", href: "/au/commercial-estimating/" },
    ],
  },
  {
    slug: "/ie/quantity-surveying-support/",
    title: "Quantity Surveying Support Ireland | Linden Estimating",
    description:
      "Quantity surveying support Ireland for QS practices and contractors: pre-contract QS Ireland measuring to ARM in EUR, bills ready for eTenders, remote desk.",
    eyebrow: "Ireland - QS support",
    h1: "Quantity surveying support Ireland for practices carrying tender deadlines",
    intro: [
      "Our quantity surveying support Ireland service gives Irish QS practices, contractors and developers overflow measuring capacity at pre-contract stage: bills of quantities measured to ARM, cost plan quantities, tender document preparation and bill checking, all in metric units and structured for EUR pricing.",
      "Pre-contract QS Ireland work spikes around eTenders deadlines and public works submissions, and that spike is what we absorb. One point of honesty: we are an estimating support desk, not a chartered surveying practice, and we do not imply SCSI or RICS status. Your qualified team keeps client advice, professional responsibility and sign-off; we carry the measuring volume underneath it.",
    ],
    sections: [
      {
        heading: "What quantity surveying support Ireland covers",
        paragraphs: [
          "The bottleneck in a QS office is rarely judgement - it is measuring volume against a fixed tender date. These are the tasks we take off your team's desk, in your templates and house style.",
        ],
        table: {
          head: ["Task", "What you receive"],
          rows: [
            ["ARM bills of quantities", "Measured bills with preliminaries, measured work, sums and tender summary"],
            ["Cost plan quantities", "Elemental quantities labelled by design stage for early cost advice"],
            ["Tender document support", "Pricing schedules and bills structured for eTenders submission formats"],
            ["Bill checking", "Issued bills remeasured on major items, differences reported with evidence"],
            ["Tender analysis", "Returned tenders tabulated, arithmetic checked, qualifications logged"],
          ],
        },
      },
      {
        heading: "Measured to ARM, priced in EUR",
        paragraphs: [
          "Irish bills are measured under the Agreed Rules of Measurement - ARM4 and its successor ARM5 - and the structure matters: work sections, item descriptions carrying specification references, and quantities in the units the rules prescribe. A bill measured loosely to another country's standard creates pricing queries and incomparable tenders.",
          "We measure to ARM where a formal bill is wanted, with preliminaries, provisional and prime cost sums in their proper places. Totals are presented in EUR excluding VAT, with VAT shown separately, matching Irish tender presentation. If your practice prices from its own rate library, quantities arrive in your template ready for your rates.",
        ],
      },
      {
        heading: "Public works and eTenders deadlines",
        paragraphs: [
          "Irish public work is generally tendered through eTenders using public works contract forms, with prescribed pricing documents and strict return requirements. We structure bills and pricing schedules to match the documents issued, so your submission is complete in the format the contracting authority expects.",
          "We do not register on eTenders on your behalf or submit tenders for you - that stays with your practice or contracting firm. Our role is the measuring and document preparation behind the submission, confirmed in writing against your return date.",
        ],
      },
      {
        heading: "Worked example: a cost plan check, illustratively",
        paragraphs: [
          "Illustrative only: at design development stage, elemental quantities for a housing scheme might show substructure and frame as the dominant cost elements, external walls and roof next, with services and finishes still carrying stated allowances. Each element is labelled with the drawing information it rests on.",
          "Your team then prices the elements, advises the client where the budget pressure sits, and knows exactly which figures are measured and which are allowances waiting for design detail. That distinction is what makes early cost advice trustworthy.",
        ],
      },
      {
        heading: "What to send us",
        paragraphs: [
          "A drawing register is the single most useful document you can send. It lets us log what we measured against, flag missing information early, and scale-check drawings before measuring starts.",
        ],
        bullets: [
          "Drawings with register, specification and preliminaries requirements",
          "The output wanted - ARM bill, cost plan quantities or bill check",
          "Your spreadsheet template or rate library format",
          "Tender return date and contract form, including public works forms",
          "Any confidentiality or NDA requirements from your client",
        ],
      },
    ],
    faqs: [
      { q: "Are you chartered quantity surveyors?", a: "No, and we do not imply SCSI or RICS status. We provide measuring and estimating support; client advice, professional responsibility and sign-off stay with your qualified team." },
      { q: "Do you measure to ARM4 or ARM5?", a: "To the ARM edition the documents specify. Tell us which applies to the commission and we structure the bill accordingly, in metric units for EUR pricing." },
      { q: "Can you prepare documents for eTenders?", a: "We prepare bills and pricing schedules in the format the tender documents require. Registration and submission on eTenders remain with your practice or firm." },
      { q: "How is VAT treated?", a: "Totals exclude VAT, with VAT shown separately in EUR, matching Irish tender presentation. Your team applies the correct treatment for the contract." },
      { q: "Are you based in Ireland?", a: "No. We are a remote support desk for Irish practices and contractors and claim no Irish office. Measuring is digital; judgement and sign-off stay with you." },
    ],
    related: [
      { label: "Estimating services Ireland", href: "/ie/", note: "Our Ireland hub - EUR, metric and ARM" },
      { label: "Bill of quantities Ireland", href: "/ie/bill-of-quantities/", note: "ARM bills ready for tender" },
      { label: "Tender pricing Ireland", href: "/ie/tender-pricing/", note: "Pricing measured bills for return" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the package and return date" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Ireland", href: "/ie/" },
      { label: "Quantity Surveying Support", href: "/ie/quantity-surveying-support/" },
    ],
  },
  {
    slug: "/ie/extension-renovation-estimating/",
    title: "Extension Estimating Ireland | Linden Estimating",
    description:
      "Extension estimating Ireland for builders: extensions and renovation estimating Ireland-wide measured by stage in EUR, VAT separate, unknowns shown honestly.",
    eyebrow: "Ireland - extensions and renovation",
    h1: "Extension estimating Ireland measured by stage, renovation unknowns shown",
    intro: [
      "Our extension estimating Ireland service measures house extensions stage by stage - groundworks, structure, roof, openings, services and finishes - priced in EUR so Irish builders can quote homeowners from real quantities rather than a square-metre guess. Renovation estimating Ireland-wide follows the same structure, with one honest difference: what is hidden inside an existing building is listed as provisional, not pretended away.",
      "We are a remote estimating desk for Irish builders and claim no Irish office. You keep the client, the site knowledge and the final price. We carry the measuring, in metric units, with VAT shown separately so the homeowner sees exactly what the total contains.",
    ],
    sections: [
      {
        heading: "What extension estimating Ireland covers, by stage",
        paragraphs: [
          "An extension priced as one rate cannot answer a homeowner who asks what the rooflights cost, or what deleting the utility room saves. Staging the measure answers both from the same file, and gives you progress stages that match how the work is built.",
        ],
        table: {
          head: ["Stage", "What is measured"],
          rows: [
            ["Groundworks", "Excavation, strip or raft foundations, drainage alterations and connections"],
            ["Structure", "Blockwork cavity walls, steel beams over openings, floor and roof structure"],
            ["Roof and openings", "Coverings, insulation, rooflights, sliding or bifold doors and windows"],
            ["Knock-through", "Structural opening into the existing house, propping and making good"],
            ["Services and finishes", "Heating alterations, electrics, plumbing, plastering, joinery and decoration basis"],
          ],
        },
      },
      {
        heading: "Renovation: pricing what you cannot see",
        paragraphs: [
          "Renovation estimating Ireland builders know the pattern: the drawings show new finishes, but the cost sits in what the strip-out reveals - rotten joists, outdated wiring, damp, undersized drainage. A fixed price that ignores those items is not brave, it is exposed.",
          "We measure the known work precisely and list the unknowns as provisional items with stated allowances, tied to the areas of risk in that particular house. Your quote can then be fixed where it honestly can be, and provisional where it cannot, which protects both you and the homeowner when the floors come up.",
        ],
      },
      {
        heading: "Irish house types and grant-aided work",
        paragraphs: [
          "Much Irish extension and renovation work sits on semi-detached and terraced houses built to repeatable patterns, which makes careful measuring worthwhile: the same wall build-ups, roof forms and drainage layouts recur, and a staged estimate from one job informs the next without copying its price.",
          "Where work is grant-aided, such as energy upgrade measures, the estimate structure separates grant-eligible items - insulation, windows, heating upgrades - from general building work, so your paperwork and the homeowner's claim rest on the same figures. Grant rules change, so eligibility itself is for you and the homeowner to confirm; we keep the cost split clean.",
        ],
      },
      {
        heading: "Worked example: a rear extension with renovation, illustratively",
        paragraphs: [
          "Illustrative quantities only: a single-storey rear extension with kitchen renovation might measure as 11 cubic metres of foundation excavation, 19 square metres of cavity blockwork, one steel beam over a 3.8 metre opening, 15 square metres of roof with two rooflights, plus a provisional allowance for floor joist repairs in the existing kitchen, each stage subtotalled in EUR excluding VAT.",
          "Presented that way, the homeowner can see the extension, the renovation and the risk allowance as three different decisions - and you are not funding the unknowns out of your margin.",
        ],
      },
      {
        heading: "VAT and what to send",
        paragraphs: [
          "Figures are presented in EUR excluding VAT, with VAT shown separately. The VAT rate applying to residential building work and renovation in Ireland depends on the nature of the work, so your accountant confirms the treatment; we keep the tax line clean so the correct rate drops straight in.",
        ],
        bullets: [
          "Planning and construction drawings, with structural details if available",
          "Specification or finishes the homeowner has selected",
          "Notes on the existing house - age, construction, known defects",
          "Drainage and access information, and any grant-aided elements",
          "Whether you want quantities only, or priced stages from your rates",
        ],
      },
    ],
    faqs: [
      { q: "Can you estimate from planning drawings only?", a: "Yes, with assumptions stated. Foundations, steel sizes and drainage are rarely detailed at planning stage, so those items are measured on stated assumptions for confirmation later." },
      { q: "How do you handle renovation unknowns?", a: "Known work is measured precisely; hidden-condition items are listed as provisional allowances tied to the risk areas in that house, so your quote is fixed where it can be and honest where it cannot." },
      { q: "Do you price the work or just measure it?", a: "Either. Take stage quantities and apply your own rates, or send your rates and take back priced stages in EUR. Scope is confirmed in writing before we start." },
      { q: "Is VAT included in the figures?", a: "No. Figures exclude VAT with VAT shown separately. The applicable rate depends on the work type, so your accountant confirms it and the clean tax line accepts it." },
      { q: "Are you based in Ireland?", a: "No. We are a remote estimating desk for Irish builders and claim no Irish office. Drawings arrive digitally and the staged estimate returns the same way." },
    ],
    related: [
      { label: "Estimating services Ireland", href: "/ie/", note: "Our Ireland hub - EUR, metric and ARM" },
      { label: "Extension and renovation estimating", href: "/projects/extension-renovation-estimating/", note: "The worldwide extension service page" },
      { label: "Bill of quantities Ireland", href: "/ie/bill-of-quantities/", note: "ARM bills for larger Irish projects" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the drawings for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Ireland", href: "/ie/" },
      { label: "Extension and Renovation Estimating", href: "/ie/extension-renovation-estimating/" },
    ],
  },
];
