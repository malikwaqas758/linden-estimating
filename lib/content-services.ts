import type { PageContent } from "./types";

export const servicePages: PageContent[] = [
  {
    slug: "/services/construction-estimating/",
    title: "Construction Estimating Services | Linden Estimating",
    description:
      "Remote construction estimating services for contractors in the US, UK, Canada, Australia and Ireland. Send your drawings and get a fixed quote first.",
    eyebrow: "Estimating services",
    h1: "Construction estimating services, done remotely and priced up front",
    intro: [
      "Our construction estimating services help contractors, subcontractors and developers price work from drawings without adding a full-time estimator to the payroll. You send the plans, specifications and bid deadline, and we return measured quantities, priced line items and a clear summary you can check, adjust and submit with confidence.",
      "We work remotely across the United States, United Kingdom, Canada, Australia and Ireland, with no local office and no pretending otherwise. Scope, format and turnaround are confirmed in writing before work starts.",
    ],
    sections: [
      {
        heading: "What our construction estimating services include",
        paragraphs: [
          "Every estimate is built from your drawings rather than a template. We measure the scope trade by trade, note the assumptions behind each quantity, and flag anything the documents leave unclear instead of quietly guessing. That way you can see exactly what is included, what is excluded and where your own judgement still needs to sit.",
        ],
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured takeoff", "Quantities by trade and area, in editable spreadsheet format"],
            ["Priced estimate", "Line items with units, quantities and rates you can adjust"],
            ["Summary sheet", "Totals by trade, with exclusions and assumptions listed"],
            ["Marked-up drawings", "Plans showing what was measured, where that helps review"],
            ["Clarification list", "Questions raised by gaps or conflicts in the documents"],
          ],
        },
      },
      {
        heading: "Who this service suits",
        paragraphs: [
          "Most enquiries come from general contractors and subcontractors with more bid invitations than estimating hours. Others come from developers and owners wanting an independent view of likely cost before committing to a design.",
        ],
        bullets: [
          "General contractors bidding commercial, residential and civil work",
          "Subcontractors who need trade quantities priced for a tender",
          "Developers testing feasibility before design is fully developed",
          "Owners comparing contractor bids against an independent measure",
        ],
      },
      {
        heading: "How the process works, step by step",
        paragraphs: [
          "The process is deliberately simple, because bid deadlines rarely leave room for back and forth. You upload or email the drawings, tell us the deadline and the format your bid needs, and we reply with a fixed quote for the estimating work itself. Only when you approve that quote do we start measuring.",
          "During the work we raise clarification questions early rather than at the end. On delivery you get the editable files, not a locked summary, so your team can apply your own rates, margins and risk allowances before the bid goes out.",
        ],
      },
      {
        heading: "Rates, pricing basis and regional differences",
        paragraphs: [
          "Rates must reflect where the work will be built. Labour, materials and plant costs differ between Texas and Toronto, or London and Dublin, and so do units and terminology. Tell us the project location and we will structure the estimate for that market.",
          "If you have your own rates or supplier prices, send them and we will price to your numbers. Otherwise we state the basis of every rate applied, so you can check it against local knowledge.",
        ],
      },
      {
        heading: "What we need from you to start",
        paragraphs: [
          "A complete drawing set makes for a cleaner estimate, but we regularly work from tender issues, addenda and partially developed designs. What matters most is honesty about the stage the documents have reached, so allowances for missing detail are visible rather than hidden inside a single lump sum.",
        ],
        bullets: [
          "Drawings in PDF or CAD format, plus specifications if issued",
          "Project location, bid deadline and required submission format",
          "Any addenda, schedules or scope notes already received",
          "Your own rates or supplier prices, if you want them used",
          "Trades to include, and anything you plan to price yourself",
        ],
      },
    ],
    faqs: [
      {
        q: "How much do your construction estimating services cost?",
        a: "It depends on the size and complexity of the drawings, the number of trades and how quickly you need the result. Send the documents and we will confirm a fixed quote for the estimating work before you commit to anything.",
      },
      {
        q: "How long does an estimate take?",
        a: "Turnaround is confirmed in the written quote and depends on scope, drawing quality and your deadline. A single trade takeoff is quicker than a multi-trade estimate, and we will tell you plainly if a deadline looks unrealistic.",
      },
      {
        q: "Do you work with contractors outside your own country?",
        a: "Yes. We are a remote service working with clients in the US, UK, Canada, Australia and Ireland. Files move by email and shared links, and units, terminology and pricing basis are matched to the project location.",
      },
      {
        q: "Can I edit the estimate after delivery?",
        a: "Yes. Estimates are delivered in editable spreadsheet format so you can change rates, quantities, margins and allowances. Nothing is locked, because the final bid decision and the risk that goes with it remain yours.",
      },
      {
        q: "What if the drawings are incomplete?",
        a: "Tell us the design stage and we will measure what is shown, list assumptions for what is missing and separate allowances from measured work. You will always be able to see which numbers rest on drawings and which rest on judgement.",
      },
      {
        q: "Do you guarantee the final construction cost?",
        a: "No, and you should be cautious of anyone who does. We provide a careful measure and a transparent pricing basis, but market movement, site conditions and your own procurement decisions all affect the outturn cost.",
      },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities without pricing, if you price in house." },
      { label: "Construction cost estimating", href: "/services/cost-estimating/", note: "Priced estimates for budgets, bids and feasibility checks." },
      { label: "Estimating pricing explained", href: "/pricing/", note: "What drives the cost of an estimate and how quotes work." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings and receive a fixed quote for the work." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Construction estimating services", href: "/services/construction-estimating/" },
    ],
  },
  {
    slug: "/services/quantity-takeoff/",
    title: "Quantity Takeoff Services | Linden Estimating",
    description:
      "Quantity takeoff services measured from your drawings, delivered as editable spreadsheets with marked-up plans. Remote support for US, UK, CA, AU and IE bids.",
    eyebrow: "Takeoff services",
    h1: "Quantity takeoff services measured from your drawings",
    intro: [
      "Our quantity takeoff services give you accurate, organised material and labour quantities measured directly from your drawings, ready for your own pricing. Instead of spending evenings scaling plans, you receive a structured spreadsheet by trade and area, with the assumptions behind each quantity written down where you can review them.",
      "Takeoff is the foundation every estimate stands on, so we treat it as more than counting. We read the specifications alongside the plans, check details against schedules, and raise conflicts early. The result is a quantity list your team can price, order from and defend if a client questions it.",
    ],
    sections: [
      {
        heading: "What our quantity takeoff services include",
        paragraphs: [
          "A takeoff covers the measurable scope in the documents you send, organised the way you need it for pricing or ordering. Quantities are grouped by trade, floor, area or phase depending on the project, and every line carries its unit so there is no confusion between square feet, cubic yards, linear metres or each.",
        ],
        table: {
          head: ["Trade area", "Typical quantities measured"],
          rows: [
            ["Concrete and masonry", "Volumes, formwork areas, block counts, reinforcement weights"],
            ["Framing and drywall", "Stud lengths, board areas, insulation and ceiling quantities"],
            ["Electrical and plumbing", "Fixture counts, device counts, pipe and conduit lengths"],
            ["Finishes", "Flooring, tiling, painting and cladding areas"],
            ["Site work", "Excavation volumes, paving areas, fencing and drainage lengths"],
          ],
        },
      },
      {
        heading: "How we measure, and how you can check it",
        paragraphs: [
          "We measure digitally from PDF or CAD drawings using takeoff software, working through the set systematically so nothing depends on memory. Where a detail, schedule and plan disagree, we note the conflict and state which source the quantity follows, rather than silently picking one.",
          "On request we include marked-up drawings showing the areas and items measured. That visual record makes review far quicker for your team, and it is especially useful when a second pair of eyes needs to sign off quantities before a bid deadline.",
        ],
      },
      {
        heading: "Takeoff only, or takeoff with pricing?",
        paragraphs: [
          "Many clients price in house because they hold current supplier deals and know their crews. For them, a clean quantity list is exactly what they need. Others want the quantities priced as well, which moves the work into a full cost estimate. Both routes start from the same careful measure.",
        ],
        bullets: [
          "Takeoff only: quantities in an editable spreadsheet, you apply rates",
          "Takeoff plus pricing: line items priced on an agreed basis",
          "Material lists: quantities formatted for supplier quotations",
          "Re-measure: updated quantities when drawings are revised",
        ],
      },
      {
        heading: "Waste, laps and allowances handled openly",
        paragraphs: [
          "Net measured quantities and order quantities are not the same thing, and mixing them up causes both shortages and over-ordering. We state clearly whether a quantity is net as measured or includes an allowance, and if an allowance is included we show the percentage used so you can adjust it to your own practice.",
        ],
      },
      {
        heading: "Revisions and addenda during a bid",
        paragraphs: [
          "Drawings rarely stand still during a tender period. If an addendum lands after your takeoff is delivered, send it over and we will measure the change and issue a revised quantity list showing what moved. Keeping the original and the revision separate means you can see the cost effect of each change before you submit.",
        ],
      },
    ],
    faqs: [
      {
        q: "What format will my takeoff arrive in?",
        a: "An editable spreadsheet as standard, organised by trade and area with units on every line. If your estimating software needs a particular layout, tell us before we start and we will structure the file to suit.",
      },
      {
        q: "Can you take off a single trade only?",
        a: "Yes. Single trade takeoffs are common for subcontractors, for example electrical, drywall or concrete only. Tell us the trade boundary and any items you want excluded, and the quote will reflect that narrower scope.",
      },
      {
        q: "Do your quantities include waste allowances?",
        a: "Only where agreed, and always labelled. We can deliver net measured quantities, quantities with stated waste percentages, or both side by side, so your ordering and pricing decisions rest on numbers you understand.",
      },
      {
        q: "What drawings do you need for a takeoff?",
        a: "Plans, elevations, sections and details in PDF or CAD, plus specifications and schedules where they exist. If parts of the set are missing, we will tell you what cannot be measured reliably before quoting.",
      },
      {
        q: "How is a takeoff priced?",
        a: "By the size and complexity of the drawing set, the number of trades and the deadline. Send the documents and you will receive a fixed quote for the takeoff before any measuring begins.",
      },
      {
        q: "What is the difference between a takeoff and an estimate?",
        a: "A takeoff is the measured quantities. An estimate applies rates to those quantities to produce a cost. Our guide to takeoff, estimate and bill of quantities explains how the three documents relate.",
      },
    ],
    related: [
      { label: "Takeoff vs estimate vs BOQ", href: "/guides/takeoff-vs-estimate-vs-boq/", note: "A plain guide to the three documents and when each fits." },
      { label: "Sample takeoff formats", href: "/samples/", note: "See how quantities are laid out before you order." },
      { label: "Electrical estimating", href: "/trades/electrical-estimating/", note: "Trade takeoff and pricing for electrical subcontractors." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a fixed takeoff quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/" },
    ],
  },
  {
    slug: "/services/cost-estimating/",
    title: "Construction Cost Estimating Services | Linden Estimating",
    description:
      "Construction cost estimating services for bids, budgets and feasibility. Measured quantities, clear rates and editable files from a remote estimating team.",
    eyebrow: "Cost estimating",
    h1: "Construction cost estimating services for bids and budgets",
    intro: [
      "Our construction cost estimating services turn drawings into a priced, itemised view of what a project is likely to cost. We measure the quantities first, then apply rates on a basis we state openly, so the total is something you can interrogate line by line rather than a single figure you have to take on trust.",
      "Clients use cost estimates at very different stages: a developer testing whether a scheme stacks up, a contractor pricing a competitive bid, or an owner checking whether a received tender looks reasonable. The method adapts to the stage, and the assumptions change with it, but the transparency stays the same.",
    ],
    sections: [
      {
        heading: "Construction cost estimating services at each design stage",
        paragraphs: [
          "An early budget estimate and a tender estimate are different documents, even for the same building. Early on, quantities come from areas and key elements, with allowances for detail that does not exist yet. At tender stage, everything measurable is measured and priced item by item. We label which stage your estimate belongs to so nobody mistakes a budget for a bid.",
        ],
        table: {
          head: ["Stage", "Basis of the estimate", "Typical use"],
          rows: [
            ["Feasibility", "Areas, element rates and stated allowances", "Testing whether a scheme is viable"],
            ["Design development", "Measured key elements, allowances for the rest", "Keeping design inside a budget"],
            ["Tender or bid", "Full measured quantities with applied rates", "Pricing a competitive submission"],
            ["Bid review", "Independent measure against received prices", "Checking tenders before award"],
          ],
        },
      },
      {
        heading: "Where the rates come from",
        paragraphs: [
          "Rates are the part of an estimate most likely to be argued about, so we show our working. If you supply your own labour rates, supplier prices or subcontractor quotes, we build the estimate on those. If you ask us to price from scratch, we state the source and date basis of the rates used and flag the items most sensitive to local market movement.",
          "Preliminaries, overheads, profit, contingency and tax treatment are shown as separate lines rather than buried in unit rates. That separation matters when you negotiate, because it lets you adjust commercial allowances without disturbing the measured cost underneath.",
        ],
      },
      {
        heading: "What a cost estimate helps you decide",
        paragraphs: [
          "A good estimate is a decision tool, not just a total. It shows which trades drive the cost, where value engineering would actually bite, and how much of the budget rests on allowances rather than measured work. Those insights are often worth more than the headline figure itself.",
        ],
        bullets: [
          "Whether to bid, and at what margin, on a competitive tender",
          "Which elements to redesign when a scheme runs over budget",
          "How received contractor prices compare with an independent view",
          "What contingency is sensible given the design stage reached",
          "Where supplier or subcontractor quotes would sharpen the price",
        ],
      },
      {
        heading: "Regional pricing across five countries",
        paragraphs: [
          "Construction costs are local even when drawings travel. Labour markets, material supply, building codes and terminology differ between the US, UK, Canada, Australia and Ireland, and a rate that is sensible in one market can mislead in another. Tell us where the project sits and the estimate will be structured, unitised and priced for that place.",
        ],
      },
      {
        heading: "Limits of an estimate, stated plainly",
        paragraphs: [
          "No estimate can price what the documents do not show, and none can freeze a moving market. Ground conditions, design changes, procurement timing and site constraints all move final cost. Our job is to make the basis, exclusions and allowances so clear that you can judge the risk for yourself and price it accordingly.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you estimate from early concept drawings?",
        a: "Yes, with the understanding that an early estimate rests more on areas and allowances than measured detail. We will state the design stage, list the allowances and show what information would sharpen the figure.",
      },
      {
        q: "Will the estimate use my own rates?",
        a: "If you send them, yes. Many contractors prefer their own labour and supplier rates, and we are happy to price quantities on that basis. Otherwise we state the basis of the rates we apply.",
      },
      {
        q: "Do you include preliminaries, overheads and profit?",
        a: "They are shown as separate, adjustable lines where the brief asks for them. Keeping them visible means you control the commercial allowances while the measured cost stays intact underneath.",
      },
      {
        q: "Can you check a contractor bid we have received?",
        a: "Yes. We measure the scope independently and compare it with the received price, highlighting items that look high, low or missing. That gives owners and developers a grounded basis for questions before award.",
      },
      {
        q: "How much does a cost estimate cost to produce?",
        a: "It depends on project size, design stage, number of trades and deadline. Send the documents and we will confirm a fixed quote for the estimating work before starting, with no obligation to proceed.",
      },
      {
        q: "Is a cost estimate the same as a bill of quantities?",
        a: "No. A cost estimate prices the work for your own decisions, while a bill of quantities is a measured document usually issued for tenderers to price. Our bill of quantities service covers that route.",
      },
    ],
    related: [
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "Measured tender documents for contractors to price." },
      { label: "Construction estimating services", href: "/services/construction-estimating/", note: "The full service, from takeoff to priced summary." },
      { label: "Estimating pricing explained", href: "/pricing/", note: "What drives estimating fees and how fixed quotes work." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings and get a fixed quote first." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Construction cost estimating", href: "/services/cost-estimating/" },
    ],
  },
  {
    slug: "/services/bill-of-quantities/",
    title: "Bill of Quantities Services | Linden Estimating",
    description:
      "Bill of quantities services measured from drawings for tender. Clear item descriptions, consistent units and editable files for UK, IE, AU, CA and US projects.",
    eyebrow: "BOQ services",
    h1: "Bill of quantities services, measured and ready to tender",
    intro: [
      "Our bill of quantities services produce a measured, itemised document from your drawings that tenderers can price on a like-for-like basis. Each item carries a clear description, a unit and a quantity, organised by trade or element, so bids come back comparable instead of every contractor measuring the job differently.",
      "A well-built BOQ saves arguments later as well as time now. When quantities are measured once, consistently, variations and valuations during the project have a shared reference point. We prepare bills for clients in the UK, Ireland, Australia, Canada and the US, matching local terminology and units to the project.",
    ],
    sections: [
      {
        heading: "What our bill of quantities services contain",
        paragraphs: [
          "The structure follows the way the work will be priced and built. Items are grouped under trade or element headings, descriptions state what is included in the rate, and units are consistent throughout. Preliminaries, provisional sums and daywork sections are included where your tender process calls for them.",
        ],
        table: {
          head: ["Section", "Contents"],
          rows: [
            ["Preliminaries", "Site setup, supervision, temporary works and general obligations"],
            ["Measured work", "Itemised quantities by trade or element, with units"],
            ["Provisional sums", "Allowances for work not yet designed in detail"],
            ["Prime cost sums", "Allowances for items to be selected later"],
            ["Summary", "Collection of section totals for tender comparison"],
          ],
        },
      },
      {
        heading: "Measured bills versus approximate quantities",
        paragraphs: [
          "Where drawings are complete, we measure firm quantities item by item. Where design is still developing, approximate quantities with clear remeasurement rules can keep a tender moving without pretending the detail exists. We will advise which approach your documents support and state the basis on the bill itself.",
        ],
      },
      {
        heading: "Who commissions a BOQ, and why",
        paragraphs: [
          "Owners, developers, architects and quantity surveyors commission bills when they want tender prices they can compare fairly. Contractors commission them too, sometimes to price a design-and-build tender in an organised way, sometimes to break a lump sum into a schedule for valuations and progress claims.",
        ],
        bullets: [
          "Fair tender comparison on identical quantities",
          "A shared basis for variations and interim valuations",
          "Clearer scope boundaries between trades and packages",
          "Fewer quantity disputes once work is under way",
          "A structured record of what the price actually covers",
        ],
      },
      {
        heading: "Descriptions that prevent disputes",
        paragraphs: [
          "Most BOQ arguments start with a vague description. We write item descriptions that state the material, the location or context where it matters, and what ancillary work the rate is deemed to include. If the specification and drawings conflict, the conflict is flagged to you rather than buried in a description nobody reads.",
          "Units follow convention for the market the project sits in, whether that is metric measurement for UK, Irish and Australian work or imperial units for US projects. Consistency matters more than habit, and the bill states its basis up front.",
        ],
      },
      {
        heading: "Formats and tender issue",
        paragraphs: [
          "Bills are delivered as editable spreadsheets, with a print-ready version where you need one for issue. Tenderers can enter rates against your quantities, totals collect automatically, and you receive returns in a format that makes comparison and error-checking straightforward. If your procurement route needs a particular template, send it and we will build to it.",
        ],
      },
    ],
    faqs: [
      {
        q: "What do you need to prepare a bill of quantities?",
        a: "Drawings, specifications and any schedules, plus your preferred structure and tender format if you have one. The more complete the design, the firmer the quantities we can measure.",
      },
      {
        q: "Can you prepare a BOQ from incomplete design?",
        a: "Yes, using approximate quantities, provisional sums and stated assumptions where detail is missing. The bill will make clear which items are firm and which are subject to remeasurement.",
      },
      {
        q: "Do you price the bill as well as measure it?",
        a: "We can, if you want a pre-tender estimate alongside the blank bill. That gives you a budget check before tenders return, priced on a basis we state in the document.",
      },
      {
        q: "Which measurement conventions do you follow?",
        a: "The convention appropriate to the project location and your instructions, with the basis stated in the bill. Tell us if a particular standard or template is required and we will work to it.",
      },
      {
        q: "How long does a BOQ take to prepare?",
        a: "Turnaround is confirmed in the written quote and depends on project size, drawing completeness and your tender date. Larger multi-trade bills naturally take longer than single package bills.",
      },
      {
        q: "Can the bill be split into trade packages?",
        a: "Yes. Bills can be structured by trade package for subcontract tendering, by element for cost planning, or both, depending on how you intend to procure the work.",
      },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "The measured quantities that sit behind every bill." },
      { label: "Takeoff vs estimate vs BOQ", href: "/guides/takeoff-vs-estimate-vs-boq/", note: "How the three documents differ and when to use each." },
      { label: "UK estimating support", href: "/uk/", note: "Remote estimating for projects in the United Kingdom." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a fixed BOQ quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/" },
    ],
  },
  {
    slug: "/pricing/",
    title: "How Much Does Construction Estimating Cost? | Linden",
    description:
      "How much does construction estimating cost in 2027? The price drivers explained, why we quote fixed after seeing drawings, and what is included in the fee.",
    eyebrow: "Pricing",
    h1: "How much does construction estimating cost?",
    intro: [
      "How much does construction estimating cost? It depends mainly on the drawings: their size, completeness and complexity, the number of trades to measure, and how soon you need the result. That is why we do not publish a single rate card. Instead, you send the documents and we confirm a fixed quote for the estimating work before anything starts.",
      "This page explains the drivers behind estimating fees on a 2027 pricing basis, so you can judge a quote sensibly and avoid surprises. There are no hourly meters running in the background and no charge for asking. If the quote does not suit, you simply do not proceed.",
    ],
    sections: [
      {
        heading: "How much does construction estimating cost, and why",
        paragraphs: [
          "Two projects with the same floor area can take very different amounts of measuring. A repetitive warehouse frame is quick work. A refurbishment with phased areas, existing conditions and half a dozen drawing revisions is not. The quote reflects the actual documents, not a guess based on project value.",
        ],
        table: {
          head: ["Driver", "Why it affects the fee"],
          rows: [
            ["Drawing size and count", "More sheets and details mean more measuring and checking"],
            ["Number of trades", "Each trade adds its own quantities, units and review"],
            ["Design completeness", "Gaps require assumptions, allowances and clarification work"],
            ["Pricing required", "Applying and justifying rates takes longer than quantities alone"],
            ["Deadline", "Urgent turnarounds may need out-of-hours working"],
            ["Output format", "Custom templates or software imports add setup time"],
          ],
        },
      },
      {
        heading: "Why we quote fixed, after seeing drawings",
        paragraphs: [
          "A fixed quote protects both sides. You know the full cost of the estimating work before committing, and we have scoped the documents properly instead of guessing. Quotes given without seeing drawings tend to be either padded to cover the unknown or revised upward later, and neither helps you plan a bid budget.",
          "Sending drawings for a quote costs nothing and commits you to nothing. If the set is too incomplete to price the work fairly, we will say so and tell you what would make it quotable, rather than inventing a number.",
        ],
      },
      {
        heading: "What the fee includes",
        paragraphs: [
          "The quoted fee covers the agreed deliverable end to end: measuring, the editable spreadsheet, stated assumptions and exclusions, and clarification questions raised along the way. Marked-up drawings and priced line items are included where the scope asks for them. Anything outside the agreed scope is discussed before it is charged, never added silently.",
        ],
        bullets: [
          "Measured quantities in an editable spreadsheet",
          "Assumptions, exclusions and clarification list",
          "Priced line items where pricing is in scope",
          "One round of reasonable corrections if we misread a drawing",
          "Delivery in the format agreed at quote stage",
        ],
      },
      {
        heading: "Takeoff only versus a priced estimate",
        paragraphs: [
          "A quantities-only takeoff is the leanest scope and suits contractors who price in house. A priced estimate adds rate research or application of your rates, preliminaries and commercial allowances, so it sits higher. A bill of quantities adds formal item descriptions and tender structure. Choosing the leanest document that meets your need is the simplest way to control cost.",
        ],
      },
      {
        heading: "Ongoing support versus one-off jobs",
        paragraphs: [
          "Some clients send a single project. Others send a steady flow of bids and prefer an agreed arrangement so each job does not start from zero. If your bid volume is regular, mention it when you enquire and we can discuss a structure that suits your pipeline, still with each job scoped and confirmed in writing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do you not publish estimating prices on this page?",
        a: "Because honest pricing depends on the drawings. A published figure would either overcharge simple jobs or mislead on complex ones. A fixed quote after seeing your documents is fairer and costs nothing to request.",
      },
      {
        q: "Is the quote really fixed?",
        a: "Yes, for the scope agreed. If drawings change materially or you add trades after approval, we will discuss the effect before doing the extra work, so the final fee never arrives as a surprise.",
      },
      {
        q: "Do you charge by the hour?",
        a: "Our standard route is a fixed quote per job, agreed in writing before work starts. That keeps your bid costs predictable regardless of how long the measuring takes us.",
      },
      {
        q: "Does an urgent deadline cost more?",
        a: "It can, if meeting it requires out-of-hours work or reprioritising other jobs. The quote will state the turnaround and fee together, so you can decide whether the speed is worth it.",
      },
      {
        q: "What payment terms apply?",
        a: "Terms are confirmed in the written quote before work begins, so you know exactly what is due and when. Nothing is charged for requesting a quote or for declining one.",
      },
      {
        q: "Can I reduce the cost of an estimate?",
        a: "Yes. Limit the scope to the trades you need, send complete and current drawings, allow a realistic deadline, and choose quantities only if you price in house. Each of those trims the work involved.",
      },
    ],
    related: [
      { label: "Get a fixed price quote", href: "/get-a-quote/", note: "What to send so we can quote accurately first time." },
      { label: "Construction estimating services", href: "/services/construction-estimating/", note: "What the full service includes, trade by trade." },
      { label: "Sample formats", href: "/samples/", note: "See the deliverables a quote would cover." },
      { label: "Scope and Deliverables Planner", href: "/tools/scope-planner/", note: "Free tool - plan deliverables before requesting a quote." },
      { label: "For subcontractors", href: "/for/subcontractors/", note: "How trade contractors use outsourced estimating." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Pricing", href: "/pricing/" },
    ],
  },
  {
    slug: "/samples/",
    title: "Sample Takeoff and Estimate Formats | Linden Estimating",
    description:
      "What a sample takeoff pack contains: quantity sheets, priced lines, assumptions and marked-up drawings. Illustrative sample video and PDF sheets, no invented projects.",
    eyebrow: "Samples",
    h1: "Sample takeoff and estimate formats",
    intro: [
      "A sample takeoff shows you exactly how our quantities, pricing and assumptions are laid out before you trust us with a live bid. Watch the illustrative sample walkthrough and download the sample sheets below. We never post client work publicly, because drawings and prices belong to the clients who paid for them, and that confidentiality protects you too.",
      "To be straightforward: the samples are format examples that demonstrate structure, units, descriptions and summary layout. They are not presented as real named projects, and we will not dress them up as case studies. What you are judging is the clarity of the document your team would receive.",
    ],
    sections: [
      {
        heading: "What a sample takeoff pack contains",
        paragraphs: [
          "The pack mirrors a real delivery in miniature, so you can see how each part fits together. Quantities are grouped by trade with units on every line, priced items show their rate basis, and the summary collects totals with exclusions and assumptions stated rather than implied.",
        ],
        table: {
          head: ["Document", "What it demonstrates"],
          rows: [
            ["Quantity sheet", "Trade groupings, descriptions, units and measured amounts"],
            ["Priced estimate", "Line rates, extensions and how totals are built up"],
            ["Summary page", "Trade totals, allowances, exclusions and assumptions"],
            ["Marked-up drawing", "How measured areas are highlighted for quick review"],
            ["Clarification list", "The kind of questions we raise from document gaps"],
          ],
        },
      },
      {
        heading: "How to read the quantity sheet",
        paragraphs: [
          "Each line answers four questions: what the item is, where it occurs, what unit it is measured in and how much of it there is. Waste allowances, where shown, are labelled separately from net quantities. If your team prices from supplier quotes, the layout is designed so those quotes can be mapped against lines without retyping.",
        ],
      },
      {
        heading: "How pricing is presented",
        paragraphs: [
          "Priced samples show the build-up behind a rate rather than a bare number, including where labour, materials and plant sit. Preliminaries, overheads and margin appear as their own lines. That separation is deliberate: it lets you adjust commercial decisions without disturbing the measured cost underneath.",
          "Rates in a sample are illustrative of format only. Your estimate would be priced on the basis agreed for your project location, or on your own rates if you supply them, and the basis would be stated in the document.",
        ],
      },
      {
        heading: "Marked-up drawings and checking",
        paragraphs: [
          "The marked-up drawing example shows measured areas and counted items highlighted on the plan, so a reviewer can trace a quantity back to the drawing in seconds. Not every job needs markups, but for complex floor plates or disputed scope they are often the fastest route to confidence before a deadline.",
        ],
      },
      {
        heading: "Using the samples, and what happens next",
        paragraphs: [
          "Download the illustrative sample sheets on this page and judge the layout against your own bid process. If the layout suits, the next step is simply sending drawings for a fixed quote. If you need a different structure for your estimating software, say so early and we will confirm whether we can match it.",
        ],
        bullets: [
          "Tell us your trade and project country",
          "Mention metric or imperial units if you have a preference",
          "Note any estimating software format you need matched",
          "Ask questions about the layout before sending live drawings",
        ],
      },
    ],
    faqs: [
      {
        q: "Are the samples from real projects?",
        a: "They are format examples showing structure and presentation, not named client projects. We do not publish client drawings or prices, and we would rather be honest about that than invent a case study.",
      },
      {
        q: "How do I get a sample pack?",
        a: "The illustrative sample video and PDF sheets are downloadable on this page. For a format closer to your trade and country, ask through the get a quote page and mention your trade, country and preferred units.",
      },
      {
        q: "Can I see a sample for my specific trade?",
        a: "Where a trade-specific format example is available, yes. Electrical and drywall layouts differ from concrete or site work, so tell us the trade and we will match the sample as closely as we can.",
      },
      {
        q: "Will my estimate look exactly like the sample?",
        a: "The structure will be recognisably the same, adapted to your project, trades and any template you supply. Assumptions, exclusions and rate basis are written for your job specifically, not copied from a sample.",
      },
      {
        q: "Can you match our company template instead?",
        a: "Often, yes. Send the template with your drawings and we will confirm at quote stage whether the deliverable can be built directly into it, so there is no reformatting work left for your team.",
      },
      {
        q: "Is there a charge for a sample?",
        a: "No. The illustrative samples on this page are free to watch and download so you can judge the format before committing. The first thing you would ever pay for is estimating work you have approved in a written quote.",
      },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "How quantities are measured and organised." },
      { label: "Drywall estimating", href: "/trades/drywall-estimating/", note: "Trade-specific takeoff and pricing for drywall work." },
      { label: "Estimating pricing explained", href: "/pricing/", note: "What drives the fee for a job like the samples show." },
      { label: "Get a quote", href: "/get-a-quote/", note: "Request a sample or send drawings for a fixed quote." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Samples", href: "/samples/" },
    ],
  },
  {
    slug: "/get-a-quote/",
    title: "Get a Fixed Price Estimating Quote | Linden Estimating",
    description:
      "Request a fixed price estimating quote. Send drawings, deadline and project location, and we confirm scope, format, turnaround and fee in writing first.",
    eyebrow: "Get a quote",
    h1: "Get a fixed price estimating quote for your next bid",
    intro: [
      "To get a fixed price estimating quote, send your drawings, the bid deadline and the project location, and tell us whether you need quantities only, a priced estimate or a bill of quantities. We review the documents and reply with the scope, format, turnaround and fee confirmed in writing, before any work starts.",
      "There is no charge for the quote and no obligation to accept it. If the documents are too incomplete to scope fairly, or the deadline cannot be met honestly, we will tell you that instead of taking the job and hoping. A clear no is more useful than a late estimate.",
    ],
    sections: [
      {
        heading: "What to send for a fixed price estimating quote",
        paragraphs: [
          "The more complete the information, the more accurate and keener the quote. Drawings are the essential item; everything else on this list helps us scope the work without padding for unknowns. If something is not available yet, send what you have and note what is still to come.",
        ],
        table: {
          head: ["Send this", "Why it matters"],
          rows: [
            ["Drawings (PDF or CAD)", "The basis for measuring scope and judging complexity"],
            ["Specifications and schedules", "Materials and standards that affect quantities and rates"],
            ["Project location", "Units, terminology and pricing basis for that market"],
            ["Bid deadline", "Whether the turnaround is achievable, and at what fee"],
            ["Trades required", "Narrows scope to what you actually need priced"],
            ["Output format", "Spreadsheet layout or template your team works in"],
            ["Your own rates, if any", "Lets us price on your numbers from the start"],
          ],
        },
      },
      {
        heading: "What happens after you send drawings",
        paragraphs: [
          "We review the set, check it is complete enough to measure, and come back with a written quote covering scope, deliverables, turnaround and the fixed fee. If we spot gaps or conflicts that affect pricing, they are raised at this stage, not discovered halfway through your bid period.",
          "Once you approve the quote, measuring starts and clarification questions are sent early. Delivery is in editable format, with assumptions and exclusions stated, in time for your team to review, apply margins and submit.",
        ],
      },
      {
        heading: "Choosing the right scope",
        paragraphs: [
          "Not every bid needs the full service. Subcontractors often need a single trade takeoff. General contractors may want every trade measured but price it themselves. Owners and developers usually want the priced view. Picking the leanest scope that meets the need keeps the fee down without cutting corners on accuracy of measurement.",
        ],
        bullets: [
          "Quantity takeoff only, if you price in house",
          "Priced estimate, if you want rates applied for you",
          "Bill of quantities, if tenderers must price identical items",
          "Single trade scope, if only one package is yours to bid",
          "Bid review, if you are checking prices already received",
        ],
      },
      {
        heading: "Deadlines, stated honestly",
        paragraphs: [
          "Turnaround is confirmed in the written quote and depends on scope, drawing quality and how much work is already scheduled. Tell us the real submission deadline, including the review time your team needs, and we will work back from it. If it cannot be done properly in the time available, we will say so before you rely on us.",
        ],
      },
      {
        heading: "Confidentiality of your documents",
        paragraphs: [
          "Drawings, prices and bid information you send are used only to quote and carry out your work. We do not publish client projects as samples or share documents with third parties. That is also why our sample packs are format examples rather than real jobs, and the same protection applies to yours.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a charge for requesting a quote?",
        a: "No. Reviewing your drawings and confirming a fixed quote is free, and you are under no obligation to proceed. You only pay for estimating work you approve in writing.",
      },
      {
        q: "How do I send large drawing files?",
        a: "Email smaller sets directly, or share a download link for large files. Mention the project name and deadline in your message so the documents can be matched to your enquiry straight away.",
      },
      {
        q: "What if my drawings are not final yet?",
        a: "Send the current issue and tell us the design stage. We can quote for measuring what exists, with assumptions and allowances clearly labelled, and re-measure later revisions as a separate agreed scope.",
      },
      {
        q: "How quickly will I receive the quote?",
        a: "As promptly as a proper review allows. A careful look at the documents is what makes the quote fixed and reliable, so we would rather scope it correctly than reply instantly with a guess.",
      },
      {
        q: "Can you work to our bid deadline?",
        a: "Turnaround is confirmed in the written quote based on scope and deadline. If the date cannot be met to a proper standard, we will tell you at quote stage rather than let you down later.",
      },
      {
        q: "Which countries do you quote for?",
        a: "Projects in the United States, United Kingdom, Canada, Australia and Ireland. Tell us the project location so units, terminology and pricing basis match the market the work will be built in.",
      },
    ],
    related: [
      { label: "Estimating pricing explained", href: "/pricing/", note: "The drivers behind a fixed estimating quote." },
      { label: "Sample formats", href: "/samples/", note: "See deliverable layouts before sending drawings." },
      { label: "All trades", href: "/trades/", note: "Trade estimating services by discipline." },
      { label: "For subcontractors", href: "/for/subcontractors/", note: "How subcontractors use a remote estimating team." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Get a quote", href: "/get-a-quote/" },
    ],
  },
];
