import type { PageContent } from "./types";

// Phase 4 batch D: Tier 2 country hubs (AE, SA, QA, NZ, KW, OM), trust,
// bid deadline planner tool page and consultant-company core service.
// Remote service throughout: no local office, registration or chartered
// status is claimed for any Tier 2 market.
export const p4dPages: PageContent[] = [
  {
    slug: "/ae/",
    title: "BOQ Preparation Services UAE | Linden Estimating",
    description:
      "BOQ preparation services UAE for contractors and consultants - POMI bills in AED, MEP and facade quantities, VAT shown separately, remote delivery.",
    eyebrow: "United Arab Emirates",
    h1: "BOQ Preparation Services in the UAE",
    intro: [
      "Our BOQ preparation services UAE-wide support main contractors, subcontractors and consultants pricing towers, villas, warehouses and fit-out work across the Emirates. You send the tender drawings and specification, and we return a measured bill of quantities in dirhams, structured the way your pricing team expects to receive it.",
      "We work remotely and claim no UAE office, licence or local registration. That honesty matters on tender returns: the bill is measured from your documents, preliminaries and tax lines are shown openly, and every assumption is written down for your reviewers to challenge before submission.",
    ],
    sections: [
      {
        heading: "BOQ preparation services UAE, measured to POMI",
        paragraphs: [
          "Gulf building bills commonly follow POMI, the Principles of Measurement (International), with CESMM conventions where the scope turns civil. We measure to the standard named in your tender documents rather than imposing our own, so elemental sections, MEP bills and external works line up with the form of tender you must return.",
          "Facade, district cooling interfaces and high-rise logistics get their own visibility instead of being folded into measured rates. Curtain walling by type, chilled water pipework, hoist and crane allowances and summer working preliminaries are exactly the lines that decide whether a UAE tender price survives contact with site reality.",
        ],
        table: {
          head: ["Item", "United Arab Emirates approach"],
          rows: [
            ["Currency", "UAE dirhams (AED), rates left editable for your market pricing"],
            ["Units", "Metric - m, m2, m3, nr and tonnes"],
            ["Measurement", "POMI for building work, CESMM conventions for civil scope"],
            ["Tender route", "Private and government tenders priced into your issued bill format"],
            ["Tax note", "VAT excluded from measured rates, shown as its own line on request"],
            ["Deliverable", "Measured BOQ in Excel with marked drawings and assumptions log"],
          ],
        },
      },
      {
        heading: "Heat, height and preliminaries priced in the open",
        paragraphs: [
          "Summer heat shapes UAE programmes, from restricted midday working to cooling, shading and welfare for the workforce. Those costs belong in preliminaries, priced deliberately, not absorbed silently into labour rates where nobody can test them at tender adjudication.",
          "On tower work we also separate vertical logistics: tower cranes, hoists, loading platforms and material handling between podium and upper floors. When the bill shows those items plainly, your team can judge whether the preliminaries allowance matches the building height and the access the site actually offers.",
        ],
      },
      {
        heading: "MEP and facade quantities that reconcile",
        paragraphs: [
          "MEP bills fail when drawings, schedules and specification sections tell three different stories. We cross-check equipment schedules against layouts, count terminal units from the plans, and flag where a schedule quantity and a drawn quantity disagree, so the query goes to the consultant before pricing closes.",
          "Facade measurement follows the same discipline: panel types, glazing build-ups, fins, louvres and interfaces with structure are separated by system. If the specification calls for performance testing or mock-ups, those items appear as identifiable lines rather than disappearing into a square metre rate.",
        ],
      },
      {
        heading: "What to send for a UAE bill of quantities",
        paragraphs: [
          "A complete tender set produces the cleanest bill, but we regularly start from issued-for-tender drawings with addenda still to come. Tell us the submission deadline and whether you need a blank measured bill for pricing, a priced bill, or quantities only for your own estimators to rate.",
        ],
        bullets: [
          "Architectural, structural and MEP drawings with the specification",
          "The issued BOQ template or pricing schedule, if the client supplied one",
          "Measurement standard named in the tender documents, if any",
          "Addenda, tender queries and answers issued so far",
          "Trades to include, and packages you will measure in house",
          "Whether VAT, provisional sums and dayworks need separate lines",
        ],
      },
      {
        heading: "Remote delivery, local conventions respected",
        paragraphs: [
          "Remote measuring works because the documents carry the information: grid references, floor-to-floor heights, specification sections and schedule data. What remote delivery cannot do is invent local rates, so pricing uses figures you supply or approve, and unpriced items stay visibly unpriced rather than carrying a guessed rate.",
          "You receive an editable Excel bill, marked drawings showing what was measured, and a list of assumptions, exclusions and tender queries. Your team keeps control of margin, risk and final submission, with a bill that can be audited line by line.",
        ],
      },
    ],
    faqs: [
      { q: "Are you based in the UAE?", a: "No. We are a remote estimating service and claim no UAE office or local registration. Bills are measured from your documents and delivered digitally, with scope and timing agreed in writing first." },
      { q: "Which measurement standard do you use?", a: "The one your tender documents name. POMI is common for Gulf building work and CESMM conventions suit civil scope, but if your client issued a bill format, we measure into that format instead." },
      { q: "Can you prepare an MEP-only bill?", a: "Yes. Mechanical, electrical and plumbing packages can be measured separately, with equipment schedules cross-checked against layouts and disagreements listed as tender queries." },
      { q: "How is VAT handled in the bill?", a: "Measured rates exclude VAT. If you want it shown, we add it as a separate summary line so the tender total reconciles the way your finance team expects." },
      { q: "Can you price the bill as well as measure it?", a: "Yes, using rates you provide or approve for your market. We do not invent UAE market rates, and any item without an agreed rate is flagged rather than guessed." },
    ],
    related: [
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "How our measured bills are structured and checked" },
      { label: "MEP estimating", href: "/trades/mep-estimating/", note: "Mechanical, electrical and plumbing quantities" },
      { label: "Sample estimates", href: "/samples/", note: "See the format of our Excel deliverables" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the tender set for a written scope and fee" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United Arab Emirates", href: "/ae/" },
    ],
  },
  {
    slug: "/sa/",
    title: "BOQ Preparation Saudi Arabia | Linden Estimating",
    description:
      "BOQ preparation Saudi Arabia for contractors pricing building and infrastructure tenders - POMI and CESMM bills in SAR, remote delivery, VAT separate.",
    eyebrow: "Saudi Arabia",
    h1: "BOQ Preparation in Saudi Arabia",
    intro: [
      "Our BOQ preparation Saudi Arabia service helps contractors and consultants price building, housing and infrastructure tenders across the Kingdom, from Riyadh commercial work to remote industrial and logistics sites. You send the tender documents, and we return a measured bill of quantities in Saudi riyals, ready for your pricing team.",
      "We are a remote service with no Saudi office, commercial registration or local sponsorship to claim, and we say so plainly. What we bring is careful measurement, a clear audit trail back to the drawings, and preliminaries that reflect distance, heat and logistics instead of hiding them.",
    ],
    sections: [
      {
        heading: "BOQ preparation Saudi Arabia, POMI and CESMM",
        paragraphs: [
          "Saudi tender bills for building work commonly follow POMI measurement, while roads, utilities and heavy civil scope lean on CESMM-style itemisation. We follow the standard and bill structure named in your documents, including client-issued templates, so section totals reconcile with the form of tender you must submit.",
          "Where documents arrive in Arabic and English, we work from the set you confirm as governing and list any item where the two versions appear to describe different scope. That small discipline prevents a priced bill built on the wrong paragraph.",
        ],
        table: {
          head: ["Item", "Saudi Arabia approach"],
          rows: [
            ["Currency", "Saudi riyals (SAR), with rates editable for your pricing"],
            ["Units", "Metric - m, m2, m3, nr, tonnes and linear metres of services"],
            ["Measurement", "POMI for buildings, CESMM conventions for civil and infrastructure"],
            ["Tender route", "Government tenders commonly run through the Etimad platform; we price into the issued bill format"],
            ["Tax note", "VAT excluded from measured rates, shown separately on request"],
            ["Deliverable", "Measured BOQ in Excel, marked drawings and tender query list"],
          ],
        },
      },
      {
        heading: "Distance and desert logistics in preliminaries",
        paragraphs: [
          "A site two hours from the nearest batching plant prices differently from a city plot, and the bill should show why. Water supply, worker accommodation and transport, fuel, temporary roads and laydown areas belong in preliminaries as visible allowances your team can test against the actual location.",
          "Heat management carries the same weight: shading, cooling, adjusted working patterns and welfare provision all cost money through a Saudi summer. Separating those items lets adjudicators see the allowance instead of wondering which measured rate quietly absorbed it.",
        ],
      },
      {
        heading: "Pre-tender estimates and cost plans",
        paragraphs: [
          "Not every commission is a full tender bill. Developers and consultants ask for pre-tender estimates and elemental cost plans from concept or schematic drawings, where quantities are necessarily approximate and the assumptions matter as much as the numbers.",
          "We state the design stage, the information relied on and the exclusions in writing, and we separate measured work from allowances and provisional sums. A budget built that way can be updated as design develops instead of being rebuilt from scratch at each stage.",
        ],
      },
      {
        heading: "What to send for a Saudi tender bill",
        paragraphs: [
          "Send the full tender issue where you have it, including the bill template and any Etimad submission requirements that dictate format. If the set is partial, tell us what is outstanding and we will confirm what can be measured now and what must wait for addenda.",
        ],
        bullets: [
          "Drawings and specifications, with the governing language version confirmed",
          "Issued BOQ template, pricing schedule or submission format",
          "Site location, so logistics and preliminaries reflect real distance",
          "Addenda, circulars and tender query answers to date",
          "Packages to include, and scopes your team will handle itself",
          "Whether you need quantities only, or a priced bill from your rates",
        ],
      },
      {
        heading: "An auditable bill your team can defend",
        paragraphs: [
          "Every quantity traces back to a marked drawing or a stated measurement rule. Assumptions, exclusions and provisional items sit in their own schedule, so when a client or consultant queries a figure, your team can show its working instead of defending a lump sum.",
          "Pricing remains your commercial decision. We can rate the bill from figures you supply, but margin, risk allowance and bid strategy stay with the people who will sign the contract and build the work.",
        ],
      },
    ],
    faqs: [
      { q: "Do you have an office in Saudi Arabia?", a: "No. We work remotely and claim no Saudi office or registration. Measurement is done from your documents and delivered digitally, with scope agreed in writing before we start." },
      { q: "Can you work to an Etimad tender format?", a: "We price into the bill format issued with the tender, which is what the submission requires. Uploading and submitting through Etimad stays with your authorised team." },
      { q: "Which standard do you measure to?", a: "The standard named in your documents - commonly POMI for building work and CESMM conventions for civil scope. Client-issued templates take precedence over both." },
      { q: "Can you prepare a pre-tender estimate from early drawings?", a: "Yes. We produce elemental cost plans from concept or schematic information, with design stage, allowances and exclusions stated so the budget can be tracked as design develops." },
      { q: "How is VAT shown?", a: "Excluded from measured rates and shown as a separate summary line when you ask for it, so tender totals reconcile cleanly." },
    ],
    related: [
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "Measured bills structured for tender pricing" },
      { label: "Tender pricing services", href: "/services/tender-pricing/", note: "Pricing a bill or schedule of rates" },
      { label: "Preliminary budget estimates", href: "/services/preliminary-budget-estimates/", note: "Cost plans from early design information" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the tender documents for a written fee" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Saudi Arabia", href: "/sa/" },
    ],
  },
  {
    slug: "/qa/",
    title: "BOQ Preparation Qatar | Linden Estimating",
    description:
      "BOQ preparation Qatar for building and civil tenders - QCS-aligned specifications, CESMM civil bills and POMI building bills in QAR, remote delivery.",
    eyebrow: "Qatar",
    h1: "BOQ Preparation in Qatar",
    intro: [
      "Our BOQ preparation Qatar service supports contractors and consultants pricing building, infrastructure and MEP tenders in Doha and beyond. You send the drawings, specification and issued bill format, and we return measured quantities in Qatari riyals that your team can price, check and submit with confidence.",
      "We work remotely and claim no Qatar office, registration or local sponsorship. The value we add is measurement discipline: quantities tied to drawings, specification requirements made visible in the bill, and tender queries raised while there is still time to ask them.",
    ],
    sections: [
      {
        heading: "BOQ preparation Qatar, QCS and CESMM aware",
        paragraphs: [
          "Qatar tenders frequently reference the Qatar Construction Specifications, QCS, for materials and workmanship, and public infrastructure work is commonly associated with Ashghal standards and formats. We read the specification alongside the drawings, because a QCS testing, materials approval or workmanship requirement can carry real cost that a drawing-only measure would miss.",
          "Civil scope - roads, drainage, utilities and earthworks - is itemised in CESMM style where the documents call for it, while building bills follow POMI conventions or the client template. Either way, the structure matches the submission your team has to return.",
        ],
        table: {
          head: ["Item", "Qatar approach"],
          rows: [
            ["Currency", "Qatari riyals (QAR), rates editable for your market pricing"],
            ["Units", "Metric - m, m2, m3, nr and tonnes"],
            ["Measurement", "POMI for buildings, CESMM conventions for civil works"],
            ["Specification", "QCS requirements read with the drawings; Ashghal formats followed where issued"],
            ["Tax note", "Taxes and duties treated as your tender documents direct, shown separately"],
            ["Deliverable", "Measured BOQ in Excel with marked drawings and query list"],
          ],
        },
      },
      {
        heading: "Humidity, corrosion and coastal preliminaries",
        paragraphs: [
          "Coastal humidity and saline conditions shape specification choices in Qatar, from concrete cover and coatings to MEP materials and external metalwork protection. When the specification demands enhanced protection, the bill should carry it as identifiable items rather than assuming a standard rate covers it.",
          "Preliminaries deserve the same honesty: dewatering where groundwater is high, dust and heat management, temporary cooling and welfare, and logistics on constrained urban plots. Priced openly, those allowances can be judged; buried in rates, they simply become arguments later.",
        ],
      },
      {
        heading: "Civil quantities that stand up to remeasurement",
        paragraphs: [
          "Infrastructure bills are often remeasured, so item descriptions and measurement rules matter as much as the quantities themselves. Earthworks, pavement layers, pipe runs, manholes and reinstatement are measured in units that match how the work will be valued, with excavation support, bedding and backfill treated as the documents direct.",
          "Where drawings and specification conflict - a pipe class, a pavement build-up, a testing regime - we log the conflict as a tender query and state the assumption priced. Your team decides how to qualify the submission; we make sure the decision is visible.",
        ],
      },
      {
        heading: "What to send for a Qatar bill of quantities",
        paragraphs: [
          "The specification matters as much as the drawings on Qatar work, particularly where QCS sections govern materials and testing. Send both, plus the issued bill, and tell us the submission deadline so measuring sequence can be planned around it.",
        ],
        bullets: [
          "Drawings, specification sections and the issued BOQ format",
          "Measurement standard named in the tender documents",
          "Addenda and tender query answers issued to date",
          "Site location and any known ground or groundwater information",
          "Packages to include, and scopes measured by your own team",
          "Quantities only, or a priced bill using rates you approve",
        ],
      },
      {
        heading: "Remote measurement, transparent assumptions",
        paragraphs: [
          "Remote delivery suits bill preparation because the evidence is documentary: drawings, schedules and specification text. Marked drawings show what was measured, and the assumptions schedule records every judgement call, so your reviewers spend their time on risk and price rather than remeasuring.",
          "We do not set your margin or invent local rates. If pricing is required, it uses figures you supply or approve, with unpriced items flagged plainly instead of carrying a silent guess into the tender total.",
        ],
      },
    ],
    faqs: [
      { q: "Are you based in Qatar?", a: "No. We are a remote service with no Qatar office or registration to claim. Bills are measured from your documents and delivered digitally, agreed in writing before work starts." },
      { q: "Do you work to QCS requirements?", a: "We read the QCS sections referenced in your specification alongside the drawings, so testing, materials and workmanship requirements that affect cost are reflected or queried in the bill." },
      { q: "Can you measure civil and infrastructure scope?", a: "Yes. Roads, drainage, utilities and earthworks can be itemised in CESMM style where your documents call for it, in units suited to remeasurement." },
      { q: "How are taxes treated in the bill?", a: "As your tender documents direct. We show any tax or duty lines separately rather than embedding them in measured rates, so totals reconcile with the submission format." },
      { q: "Can you price the bill too?", a: "Yes, from rates you provide or approve. We do not invent Qatar market rates, and items without an agreed rate are flagged for your team." },
    ],
    related: [
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "How measured bills are built and checked" },
      { label: "Earthwork and sitework estimating", href: "/trades/earthwork-sitework-estimating/", note: "Civil quantities for groundworks packages" },
      { label: "Samples", href: "/samples/", note: "See our Excel deliverable format" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send documents for a written scope and fee" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Qatar", href: "/qa/" },
    ],
  },
  {
    slug: "/nz/",
    title: "Construction Estimating New Zealand | Linden",
    description:
      "Construction estimating New Zealand for builders and QS teams - ANZSMM bills in NZD, GST shown separately, timber, seismic and freight allowances visible.",
    eyebrow: "New Zealand",
    h1: "Construction Estimating in New Zealand",
    intro: [
      "Our construction estimating New Zealand service supports builders, developers and quantity surveying teams pricing residential, commercial and civil work from Northland to Southland. You send the drawings and specification, and we return measured quantities and priced schedules in New Zealand dollars, ready for tender or budget review.",
      "We work remotely and claim no New Zealand office or local registration. What we respect is local practice: ANZSMM measurement where a formal bill is required, GST kept separate from build cost, and freight, weather and seismic detailing treated as real cost lines rather than afterthoughts.",
    ],
    sections: [
      {
        heading: "Construction estimating New Zealand, measured to ANZSMM",
        paragraphs: [
          "Formal bills in New Zealand and Australia follow ANZSMM, the Australian and New Zealand Standard Method of Measurement. We measure to it where your tender documents require a bill, and use elemental or trade schedules where a budget estimate or builder pricing format suits the job better.",
          "Public sector tenders are commonly advertised through GETS, the Government Electronic Tenders Service. We price into the schedule issued with the tender; registration, submission and any local presence requirements remain with your team, and we never suggest otherwise.",
        ],
        table: {
          head: ["Item", "New Zealand approach"],
          rows: [
            ["Currency", "New Zealand dollars (NZD), rates editable for your pricing"],
            ["Units", "Metric - m, m2, m3, nr and tonnes"],
            ["Measurement", "ANZSMM for formal bills, elemental schedules for budgets"],
            ["Tender route", "Private tenders and GETS-advertised public work priced to the issued schedule"],
            ["Tax note", "GST excluded from build cost, shown as its own line on request"],
            ["Deliverable", "Priced schedule or BOQ in Excel with marked plans"],
          ],
        },
      },
      {
        heading: "Timber framing, seismic detailing and weathertightness",
        paragraphs: [
          "Timber framing dominates much New Zealand residential and light commercial work, and quantities turn on stud sizes, bracing, fixings and treatment levels. We measure framing by element so your timber order and labour allowance rest on counted material, not a square metre guess.",
          "Seismic detailing adds steel, hold-downs, diaphragm fixings and bracing that drawings sometimes show only in details and notes. We read those details into the measure, and weathertightness items - flashings, cavity battens, membranes and cladding junctions - get their own lines where the specification demands them.",
        ],
      },
      {
        heading: "Freight, distance and island logistics",
        paragraphs: [
          "Materials pricing in New Zealand carries distance with it. Inter-island freight, rural delivery, ferry-dependent sites and long lead items all belong in the estimate as visible allowances, because a rate that works in Auckland may not survive delivery to a remote site.",
          "Preliminaries get the same treatment: site access, temporary works in exposed weather, scaffolding and edge protection, and programme allowances for wet seasons. Shown openly, your team can test each allowance against the actual site instead of trusting a blended rate.",
        ],
      },
      {
        heading: "What to send for a New Zealand estimate",
        paragraphs: [
          "Consent drawings, specification and any schedule issued for pricing give us everything needed for a measured estimate. For early budgets, concept plans and a brief are enough to start, provided we state the assumptions the numbers rest on.",
        ],
        bullets: [
          "Architectural and structural drawings, plus specification",
          "Issued pricing schedule or bill format, if one exists",
          "Site location, so freight and access allowances are realistic",
          "Seismic, bracing and foundation details from the structural set",
          "Trades to include, and packages you will price yourselves",
          "Whether GST, contingencies and provisional sums need separate lines",
        ],
      },
      {
        heading: "Support for QS teams without the overhead",
        paragraphs: [
          "Quantity surveying practices and builder estimating teams use remote support when tender deadlines collide. We measure overflow packages to your template, keep assumptions in writing, and return files your team can review quickly - without implying any chartered or registered status on our side.",
          "The commercial decisions stay yours: rates, margin, risk and tender strategy. Our job is a checkable quantity base, marked plans and a clear list of exclusions, so your submission rests on numbers you can defend.",
        ],
      },
    ],
    faqs: [
      { q: "Are you based in New Zealand?", a: "No. We are a remote estimating service and claim no New Zealand office or registration. Work is measured from your documents and delivered digitally, agreed in writing first." },
      { q: "Do you measure to ANZSMM?", a: "Yes, where a formal bill of quantities is required. For budgets and builder pricing we can use elemental or trade schedules instead, matched to how you will use the numbers." },
      { q: "Can you help with a GETS tender?", a: "We can measure and price into the schedule issued with the tender. Registration and submission through GETS, and any local requirements, stay with your team." },
      { q: "How is GST handled?", a: "Build cost excludes GST, with GST shown as a separate summary line when you ask for it, matching how most New Zealand tender summaries are presented." },
      { q: "Do you allow for freight and remote sites?", a: "Yes, as visible allowances based on the site location you give us, including inter-island freight where relevant, rather than burying distance inside material rates." },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities with marked plans" },
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "Formal bills measured to your standard" },
      { label: "Framing and lumber estimating", href: "/trades/framing-lumber-estimating/", note: "Timber quantities by size and element" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a written scope and fee" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "New Zealand", href: "/nz/" },
    ],
  },
  {
    slug: "/kw/",
    title: "Quantity Surveying Kuwait | Linden Estimating",
    description:
      "Quantity surveying Kuwait support for contractors - measured BOQs in KWD, POMI and CESMM conventions, heat and import logistics in preliminaries, remote.",
    eyebrow: "Kuwait",
    h1: "Quantity Surveying Support in Kuwait",
    intro: [
      "Our quantity surveying Kuwait support helps contractors and consultants measure and price building, industrial and infrastructure tenders without adding permanent headcount. You send the tender drawings and specification, and we return a measured bill of quantities in Kuwaiti dinars, structured for your pricing team to rate and submit.",
      "We provide remote quantity surveying support, not a Kuwaiti practice: no local office, licence or chartered status is claimed. The work is measurement, bill preparation and tender pricing assistance, delivered digitally with assumptions stated in writing.",
    ],
    sections: [
      {
        heading: "Quantity surveying Kuwait, bills measured to your documents",
        paragraphs: [
          "Kuwait tender bills for building work commonly follow POMI-style measurement, with CESMM conventions where scope is civil or infrastructure. We follow the standard and template named in your tender documents first, because reconciling with the issued form of tender matters more than any house style.",
          "Industrial and oil-adjacent work brings its own discipline: pipework, steelwork, equipment foundations and services are measured in units that match procurement and valuation, and specification requirements for materials and testing are read alongside the drawings, not after pricing.",
        ],
        table: {
          head: ["Item", "Kuwait approach"],
          rows: [
            ["Currency", "Kuwaiti dinars (KWD), rates left editable for your pricing"],
            ["Units", "Metric - m, m2, m3, nr and tonnes"],
            ["Measurement", "POMI conventions for buildings, CESMM for civil scope"],
            ["Tender route", "Priced into the bill or schedule issued with your tender"],
            ["Tax note", "Duties and taxes treated as your documents direct, shown separately"],
            ["Deliverable", "Measured BOQ in Excel, marked drawings, assumptions log"],
          ],
        },
      },
      {
        heading: "Extreme heat and dust in the preliminaries",
        paragraphs: [
          "Kuwait summers are among the harshest working environments in the Gulf. Cooling, shade, water, adjusted hours and welfare provision are programme costs, and the bill should carry them in preliminaries where adjudicators can see and test the allowance.",
          "Dust affects more than comfort: protection of finishes, cleaning regimes, equipment maintenance and temporary enclosures all carry cost on exposed sites. Separating those items keeps measured rates clean and gives your team a defensible basis if preliminaries are negotiated.",
        ],
      },
      {
        heading: "Imported materials and lead-time allowances",
        paragraphs: [
          "Much specialist material for Kuwait projects is imported, so freight, customs handling, storage and lead-time risk sit behind many supply rates. We structure supply items so those elements can be shown or allowed for explicitly, using figures you provide rather than rates we invent.",
          "Where a specification names proprietary systems or approved manufacturers, we flag the items and list alternatives only if your documents permit them. A tender query raised early is cheaper than a substitution argument after award.",
        ],
      },
      {
        heading: "What to send for Kuwait quantity surveying support",
        paragraphs: [
          "Send the tender issue as complete as you have it, including the bill template and specification. If only part of the set is available, we will confirm what can be measured now and what depends on outstanding information or addenda.",
        ],
        bullets: [
          "Drawings and specification for the packages in scope",
          "Issued BOQ template or pricing schedule, if supplied",
          "Measurement standard named in the tender documents",
          "Site location and any logistics or access constraints",
          "Addenda and tender query answers to date",
          "Quantities only, or pricing from rates you approve",
        ],
      },
      {
        heading: "Overflow support for busy tender teams",
        paragraphs: [
          "Tender deadlines rarely queue politely. Remote measuring support lets your in-house team keep control of strategy and submission while overflow packages are measured to your template, with marked drawings so checking stays fast.",
          "Every file returns editable, with assumptions, exclusions and provisional items listed separately. Margin, risk and final price remain your decisions; our contribution is a quantity base you can audit before the deadline, not after it.",
        ],
      },
    ],
    faqs: [
      { q: "Are you a Kuwaiti quantity surveying practice?", a: "No. We provide remote quantity surveying support - measurement, BOQ preparation and tender pricing assistance - and claim no Kuwait office, licence or chartered status." },
      { q: "Which measurement standard do you use?", a: "The one named in your tender documents, commonly POMI conventions for building work and CESMM for civil scope. Issued bill templates take precedence." },
      { q: "Can you measure industrial or services scope?", a: "Yes. Steelwork, pipework, equipment foundations and MEP packages can be measured in procurement-friendly units, with specification requirements flagged as queries where they affect cost." },
      { q: "Do you provide Kuwait market rates?", a: "No. Pricing uses rates you supply or approve. Items without an agreed rate are flagged rather than guessed, so your tender total never rests on invented figures." },
      { q: "How are duties and taxes shown?", a: "As your tender documents direct, as separate lines rather than embedded in measured rates, so the submission reconciles with the issued format." },
    ],
    related: [
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "Measured bills built for tender pricing" },
      { label: "Tender pricing services", href: "/services/tender-pricing/", note: "Pricing bills and schedules of rates" },
      { label: "Steel and metals estimating", href: "/trades/steel-metals-estimating/", note: "Structural steel quantities by member" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send the tender set for a written fee" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Kuwait", href: "/kw/" },
    ],
  },
  {
    slug: "/om/",
    title: "Quantity Surveying Oman | Linden Estimating",
    description:
      "Quantity surveying Oman support for contractors - BOQs in OMR, POMI and CESMM conventions, dispersed-site logistics and VAT shown separately, remote.",
    eyebrow: "Oman",
    h1: "Quantity Surveying Support in Oman",
    intro: [
      "Our quantity surveying Oman support helps contractors and consultants measure building, infrastructure and industrial tenders from Muscat to dispersed regional sites. You send the drawings and specification, and we return a measured bill of quantities in Omani rials that your team can price and defend at submission.",
      "We work remotely and claim no Omani office, licence or chartered status. What we offer is careful measurement, preliminaries that reflect real distance and terrain, and a written record of every assumption behind the quantities.",
    ],
    sections: [
      {
        heading: "Quantity surveying Oman, measured to the tender standard",
        paragraphs: [
          "Building bills in Oman commonly follow POMI conventions, while roads, utilities and civil works lean on CESMM-style itemisation. We measure to the standard and bill format named in your documents, including client templates, so section totals reconcile with the form of tender.",
          "Low-rise and dispersed development brings a different quantity profile from Gulf tower work: more external works, boundary walls, services runs and landscaping per square metre of building. We structure those elements visibly instead of letting them hide inside building rates.",
        ],
        table: {
          head: ["Item", "Oman approach"],
          rows: [
            ["Currency", "Omani rials (OMR), rates editable for your pricing"],
            ["Units", "Metric - m, m2, m3, nr and tonnes"],
            ["Measurement", "POMI conventions for buildings, CESMM for civil works"],
            ["Tender route", "Priced into the bill or schedule issued with the tender"],
            ["Tax note", "VAT excluded from measured rates, shown separately on request"],
            ["Deliverable", "Measured BOQ in Excel with marked drawings and query list"],
          ],
        },
      },
      {
        heading: "Terrain, wadis and dispersed-site logistics",
        paragraphs: [
          "Oman sites can sit far from supply centres, across terrain that shapes access, earthworks and drainage design. Wadi crossings, flood protection, rock excavation and long services runs are quantity risks that drawings only partly describe, so we flag them and state the basis measured.",
          "Logistics allowances - transport distances, temporary roads, water and power for remote compounds, worker accommodation - belong in preliminaries as testable lines. A tender priced from Muscat rates without those allowances is a tender waiting to lose money quietly.",
        ],
      },
      {
        heading: "External works and infrastructure quantities",
        paragraphs: [
          "Roads, drainage, water and power distribution often carry as much value as the buildings they serve. We measure earthworks, pavement build-ups, pipework, chambers and reinstatement in remeasurement-friendly units, with bedding, surround and testing treated as your specification directs.",
          "Where ground information is thin, we say so in the assumptions schedule and separate measured work from provisional allowances. Your team can then decide how much risk to price, qualify or query before submission.",
        ],
      },
      {
        heading: "What to send for Oman quantity surveying support",
        paragraphs: [
          "Drawings, specification and the issued bill format are the core of any commission. Site location matters more than usual in Oman, because distance and terrain drive preliminaries, so include it even if the tender documents seem to assume local knowledge.",
        ],
        bullets: [
          "Drawings and specification for buildings and external works",
          "Issued BOQ template or pricing schedule, if supplied",
          "Site location, access route and nearest supply centre",
          "Ground, wadi or flood information included in the tender set",
          "Addenda and tender query answers to date",
          "Quantities only, or a priced bill from your approved rates",
        ],
      },
      {
        heading: "A checkable bill, wherever the site sits",
        paragraphs: [
          "Marked drawings show what was measured, and the assumptions log records every judgement call, from rock percentages to provisional service lengths. Reviewers can challenge the basis quickly instead of remeasuring the whole bill under deadline pressure.",
          "Pricing and margin stay with your team. We can rate the bill from figures you approve, but we do not invent Omani market rates, and unpriced items are flagged plainly rather than absorbed into a total nobody can explain.",
        ],
      },
    ],
    faqs: [
      { q: "Are you based in Oman?", a: "No. We provide remote quantity surveying support and claim no Omani office, licence or chartered status. Measurement is delivered digitally from your documents." },
      { q: "Which standards do you measure to?", a: "The standard named in your tender documents - commonly POMI conventions for buildings and CESMM for civil and infrastructure scope. Issued templates come first." },
      { q: "Can you measure roads and utilities?", a: "Yes. Earthworks, pavements, drainage, water and power distribution are measured in units suited to remeasurement, with ground assumptions stated in writing." },
      { q: "How is VAT handled?", a: "Excluded from measured rates and shown as a separate summary line when requested, so tender totals reconcile with your submission format." },
      { q: "Do you allow for remote-site logistics?", a: "Yes, as visible preliminaries allowances based on the site location and access you describe, rather than burying distance inside material rates." },
    ],
    related: [
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "How our measured bills are structured" },
      { label: "Earthwork and sitework estimating", href: "/trades/earthwork-sitework-estimating/", note: "Groundworks and infrastructure quantities" },
      { label: "Samples", href: "/samples/", note: "See the Excel deliverable format" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send documents for a written scope and fee" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Oman", href: "/om/" },
    ],
  },
  {
    slug: "/trust/confidentiality-nda/",
    title: "NDA Estimating Services | Linden Estimating",
    description:
      "NDA estimating services with confidentiality agreed before drawings are shared - controlled access, clear retention and deletion on request, no invented badges.",
    eyebrow: "Confidentiality",
    h1: "NDA Estimating Services, Agreed Before Drawings Move",
    intro: [
      "Our NDA estimating services start with confidentiality, not with your drawings. If a project is sensitive - an unannounced development, a competitive tender, a client who forbids wider circulation - we agree a non-disclosure agreement first, and only then do documents change hands.",
      "We will not dress this up with certifications we do not hold. There is no ISO or SOC badge claimed on this page, because inventing one would defeat the purpose. What follows is the actual process: how documents are received, who sees them, how long they are kept and how they are deleted.",
    ],
    sections: [
      {
        heading: "NDA estimating services, step by step",
        paragraphs: [
          "The sequence is deliberate. You tell us a project needs confidentiality cover, we agree the NDA wording - yours or a plain mutual draft - and both sides sign before any drawing, specification or pricing information is shared. Scope and fee discussions that need document detail wait until the agreement is in place.",
          "Once signed, documents move through the channel agreed in the NDA, and the estimating work proceeds exactly as any other commission: measured quantities, marked plans and assumptions in writing. Confidentiality changes how information is handled, not how carefully it is measured.",
        ],
        table: {
          head: ["Stage", "What happens"],
          rows: [
            ["Before sharing", "NDA agreed and signed; no drawings requested or received"],
            ["Document transfer", "Files shared only through the channel named in the agreement"],
            ["During the work", "Access limited to the people measuring your project"],
            ["Delivery", "Estimate, marked plans and assumptions returned to you only"],
            ["After delivery", "Documents retained only as agreed, then deleted on request"],
            ["If you decline", "Nothing was shared, so nothing needs to be returned or deleted"],
          ],
        },
      },
      {
        heading: "Access control without the theatre",
        paragraphs: [
          "Access control here means practical limits, honestly described. Your documents are opened by the estimator or estimators assigned to your project, not circulated for general interest, not used as samples, and not shown to other clients as proof of work.",
          "We do not publish project names, client names or drawings in marketing without written permission. Sample deliverables on this site are illustrative formats, and your project will never become one of them unless you explicitly agree in writing.",
        ],
      },
      {
        heading: "Retention and deletion on request",
        paragraphs: [
          "Estimating files are kept while a project is live and for a reasonable period afterwards, because addenda, queries and re-pricing often follow delivery. If your NDA sets a shorter retention period, that period governs, and we confirm deletion in writing when it is done.",
          "You can also ask for deletion at any point after delivery, without giving a reason. Tell us the project reference and we will delete the working documents and confirm completion. Financial records we are legally required to keep, such as invoices, are the only exception, and they contain no drawings.",
        ],
      },
      {
        heading: "What an NDA should cover before you send drawings",
        paragraphs: [
          "A useful estimating NDA is short and specific. It names the parties, defines the confidential information, limits use to preparing your estimate, restricts who may access it, and states retention and deletion terms. Vague promises protect nobody; plain terms protect both sides.",
        ],
        bullets: [
          "Parties and project reference, without needing the full design disclosed",
          "Definition of confidential information: drawings, specifications, pricing",
          "Use limited to preparing the estimate you commissioned",
          "Access limited to named roles working on your project",
          "Retention period and deletion on request, confirmed in writing",
          "No marketing use of your project name, images or documents",
        ],
      },
      {
        heading: "Confidential takeoff for competitive tenders",
        paragraphs: [
          "Competitive tendering is where confidentiality earns its keep. Your bid strategy, supplier pricing and even the fact that you are bidding can be commercially sensitive, particularly on negotiated or invited work where the bidder list itself is information.",
          "A confidential takeoff service under NDA lets you add measuring capacity without widening the circle of knowledge. Quantities come back to your team alone, and the existence of the commission stays between us.",
        ],
      },
    ],
    faqs: [
      { q: "Will you sign our NDA rather than yours?", a: "Yes, provided the terms are workable. Send your draft before sharing documents and we will review it promptly. If a clause needs discussion, we raise it before signing, not after." },
      { q: "Do you hold ISO or SOC certification?", a: "No, and we do not claim to. Our confidentiality protection is contractual and procedural: an NDA signed before sharing, limited access, agreed retention and deletion on request." },
      { q: "Who sees my drawings?", a: "Only the people assigned to measure your project. Documents are not circulated, used as samples or shown to other clients, and project names are not used in marketing without written permission." },
      { q: "How long do you keep project documents?", a: "While the project is live and for a reasonable period after delivery, or for the shorter period your NDA specifies. Deletion is confirmed in writing when completed." },
      { q: "Can I request deletion after delivery?", a: "Yes, at any time and without giving a reason. We delete the working documents and confirm in writing. Invoices and legally required financial records are retained, but they contain no drawings." },
    ],
    related: [
      { label: "Get a quote", href: "/get-a-quote/", note: "Start with the NDA, then share documents" },
      { label: "Outsourced estimating", href: "/services/outsourced-estimating/", note: "A standing remote estimating arrangement" },
      { label: "Privacy policy", href: "/privacy-policy/", note: "How website and enquiry data is handled" },
      { label: "Bid estimating support", href: "/services/bid-estimating-support/", note: "Overflow measuring for competitive tenders" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Confidentiality and NDA", href: "/trust/confidentiality-nda/" },
    ],
  },
  {
    slug: "/tools/bid-deadline-planner/",
    title: "Bid Deadline Planner | Linden Estimating",
    description:
      "Free bid deadline planner - work backwards from your submission date to send-drawings, quote, measuring and review milestones. Planning aid, not a promise.",
    eyebrow: "Free tool",
    h1: "Bid Deadline Planner for Estimating Teams",
    intro: [
      "This bid deadline planner works backwards from your submission date and shows when drawings need to move, when a quote should be confirmed, how long measuring is likely to occupy and how much review buffer to protect. Enter the deadline, trades, drawing sheets and complexity, and the milestone timeline updates instantly.",
      "It is a planning aid built on stated assumptions, not a turnaround guarantee from us or anyone else. Real measuring time depends on document quality, addenda and how complete the set is, so treat the dates as a framework for an honest conversation, then confirm actual timing in writing.",
    ],
    sections: [
      {
        heading: "How the bid deadline planner calculates milestones",
        paragraphs: [
          "The planner starts at your submission deadline and walks backwards in working days, Monday to Friday. It reserves a review buffer immediately before submission, places the measuring window before that, then sets quote confirmation and a send-drawings-by date ahead of measuring, so each step has an owner and a date.",
          "Measuring length is estimated from complexity, trade count and drawing volume using the assumptions listed with the tool. A single-trade takeoff from a small set is a different animal from a multi-trade tender bill, and the planner says so numerically instead of pretending every job takes the same time.",
        ],
        table: {
          head: ["Milestone", "What it protects"],
          rows: [
            ["Send drawings by", "Time for document review before anyone commits to a fee"],
            ["Quote confirmation", "Scope, format and delivery date agreed in writing"],
            ["Measuring window", "Takeoff or BOQ preparation, trade by trade"],
            ["Review buffer", "Your check of quantities, rates, margin and qualifications"],
            ["Submission", "The deadline itself, with no measuring still outstanding"],
          ],
        },
      },
      {
        heading: "Why the review buffer is not optional",
        paragraphs: [
          "Estimates delivered at the deadline are estimates nobody checked. The review buffer is where quantities get sense-checked, supplier quotes get chased, exclusions get written and margin gets decided by people who are not exhausted.",
          "When the planner shows your send-by date has already passed, the honest options are to trim scope, split trades between your team and outside help, or accept a thinner review with eyes open. Compressing measuring until quality breaks is the one option that reliably costs more than it saves.",
        ],
      },
      {
        heading: "Planning assumptions, stated plainly",
        paragraphs: [
          "Every number in the tool rests on assumptions you can inspect: working days exclude weekends, complexity bands carry base measuring days, and extra trades and sheets add time in fixed steps. If your team works Saturdays or your documents are unusually clean, adjust your reading of the result accordingly.",
          "What the planner cannot know is document quality. Missing sections, contradictory details and late addenda all consume measuring time, which is why the output is labelled a planning estimate and why we confirm real delivery dates only after seeing the actual set.",
        ],
      },
      {
        heading: "Using the planner with an estimating enquiry",
        paragraphs: [
          "Copy the milestone summary and include it with your enquiry. It tells us your deadline, trade count, sheet volume and complexity in one block, so the fixed quote and delivery date we reply with are grounded in the same timeline you are planning around.",
        ],
        bullets: [
          "Submission deadline, including time of day and time zone",
          "Trades in scope, and any your team will measure itself",
          "Drawing sheet count, plus specification sections involved",
          "Complexity: single trade, standard tender, or multi-package bill",
          "Addenda expected, and the date clarification questions close",
          "Review time your team genuinely needs before submission",
        ],
      },
      {
        heading: "When the timeline says send drawings today",
        paragraphs: [
          "A red timeline is useful information, not a sales trick. It means the full scope cannot be measured and reviewed comfortably in the time available, by us or by any careful estimator, and pretending otherwise helps nobody.",
          "Send what you have anyway and say which trades matter most. A partial, well-measured scope delivered with review time intact beats a complete-looking estimate assembled in panic, and we will confirm in writing exactly what can be covered.",
        ],
      },
    ],
    faqs: [
      { q: "Is the planner a turnaround guarantee?", a: "No. It is a planning aid using stated assumptions about complexity, trades and sheet count. Actual delivery dates are confirmed in writing after we see your documents." },
      { q: "How are measuring days estimated?", a: "From a base allowance for the complexity band, plus extra time for additional trades and drawing sheets. The assumptions are listed with the tool so you can judge them." },
      { q: "Does it count weekends?", a: "No. Milestones step backwards in working days, Monday to Friday. If your team works weekends, treat the buffer as extra contingency rather than planned time." },
      { q: "What if my send-by date has passed?", a: "Trim scope, split trades, or send the set immediately and state priorities. We will confirm honestly what can be measured and reviewed in the time left." },
      { q: "Is my information sent anywhere?", a: "No. The planner runs in your browser. Nothing is uploaded until you choose to copy the summary and send it with an enquiry." },
    ],
    related: [
      { label: "Estimating fee calculator", href: "/tools/estimating-fee-calculator/", note: "Scope band and what drives the fee" },
      { label: "Bid estimating support", href: "/services/bid-estimating-support/", note: "Overflow measuring when deadlines stack up" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a fixed fee and delivery date" },
      { label: "Pricing", href: "/pricing/", note: "How estimating fees are confirmed in writing" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Tools", href: "/tools/estimating-fee-calculator/" },
      { label: "Bid deadline planner", href: "/tools/bid-deadline-planner/" },
    ],
  },
  {
    slug: "/services/consultant-company/",
    title: "Construction Estimating Consultants | Linden",
    description:
      "Construction estimating consultants for contractors and developers - independent estimates, bid reviews and cost advice measured from your documents, remote.",
    eyebrow: "Estimating consultants",
    h1: "Construction Estimating Consultants for Hire",
    intro: [
      "As construction estimating consultants, we give contractors, subcontractors and developers an independent estimating resource without a permanent hire. Commissions range from a full tender estimate to a second pair of eyes on a bid your team has already built, always measured from your documents and explained in writing.",
      "Consultant here means practical help, not a report that gathers dust. You get quantities, pricing structure, assumptions and risk notes your team can act on, delivered remotely across the US, UK, Ireland, Canada, Australia and our Tier 2 Gulf and New Zealand markets.",
    ],
    sections: [
      {
        heading: "What construction estimating consultants actually do",
        paragraphs: [
          "The work divides into three kinds. Production estimating builds the takeoff or bill your team prices. Review work checks an existing estimate for missing scope, double counting and rates that do not match the specification. Advisory work helps decide scope splits, bid strategy inputs and where contingency honestly belongs.",
          "An estimating consultant earns their fee by finding the expensive omission before submission, not by agreeing with the spreadsheet. Expect direct notes on what looks light, what looks duplicated and which assumptions need a tender query rather than a hopeful rate.",
        ],
        table: {
          head: ["Engagement", "What you receive"],
          rows: [
            ["Tender estimate", "Measured quantities, priced structure and marked plans"],
            ["Independent bid review", "Scope gaps, overlaps and rate concerns listed by value"],
            ["Budget and feasibility", "Elemental cost plan with stage and assumptions stated"],
            ["Scope split advice", "Trade packages defined so quotes compare like for like"],
            ["Overflow capacity", "Packages measured to your template during bid peaks"],
            ["Post-tender support", "Revised quantities for addenda, alternates and negotiations"],
          ],
        },
      },
      {
        heading: "Independent review before you commit",
        paragraphs: [
          "A construction estimating consultant reviewing your bid reads it the way the project will: sequence, access, temporary works, preliminaries and the interfaces between trades. That is where underpriced scope hides, in items every package assumed another package included.",
          "Reviews return as a prioritised list, largest exposure first, with the drawing or specification reference behind each point. Your team decides what to adjust, qualify or query, and the decision trail stays in writing for adjudication.",
        ],
      },
      {
        heading: "Cost estimating firms versus a single consultant",
        paragraphs: [
          "Large cost estimating companies suit framework appointments and multi-year programmes. A focused consultant suits a defined problem: one tender, one review, one budget that needs independent numbers before a board decision.",
          "We are honest about fit. If a commission needs local site attendance, formal valuation sign-off or regulated professional certification, we will say so and point you to the right kind of firm instead of stretching our scope to win the work.",
        ],
      },
      {
        heading: "What to send for a consultant engagement",
        paragraphs: [
          "Tell us the decision the estimate must support and the date it is needed by. A tender submission, a budget approval and a bid review each need different depth, and scoping to the decision keeps fees proportionate to the value at stake.",
        ],
        bullets: [
          "Drawings, specification and any estimate already prepared",
          "The decision required: bid, budget, review or negotiation",
          "Deadline, submission format and packages in scope",
          "Rates, supplier quotes or pricing basis you want used",
          "Project location, currency and measurement conventions",
          "Confidentiality requirements, if an NDA should come first",
        ],
      },
      {
        heading: "Fees agreed before work starts",
        paragraphs: [
          "Consultant engagements are quoted as a fixed fee for a defined scope, confirmed in writing after we see the documents. If the scope grows - extra packages, a second review round, post-tender revisions - the additional fee is agreed before the extra work begins.",
          "That structure keeps incentives clean. We are paid to measure carefully and report honestly, not to inflate hours or to tell you the number you hoped to hear. The final price, margin and bid decision remain yours.",
        ],
      },
    ],
    faqs: [
      { q: "What does an estimating consultant do that software cannot?", a: "Software measures what it is pointed at. A consultant reads the specification, spots missing scope and interfaces, questions assumptions and prioritises risk by value - judgement, not just geometry." },
      { q: "Can you review an estimate our team already built?", a: "Yes. Send the estimate with the drawings and specification, and we return a prioritised list of gaps, overlaps and concerns with document references for each point." },
      { q: "Which countries do you cover?", a: "Our core markets are the US, UK, Ireland, Canada and Australia, with remote support also for UAE, Saudi Arabia, Qatar, Kuwait, Oman and New Zealand tenders, in local currency and conventions." },
      { q: "Do you attend site or sign off valuations?", a: "No. We are a remote estimating consultancy. Work needing site attendance, formal valuation or regulated certification needs a local firm, and we will say so rather than overreach." },
      { q: "How are fees charged?", a: "A fixed fee for a defined scope, confirmed in writing after reviewing your documents. Extra scope is quoted and agreed before work starts, so there are no hourly surprises." },
    ],
    related: [
      { label: "Construction estimating services", href: "/services/construction-estimating/", note: "Full project estimates from drawings" },
      { label: "Bid leveling services", href: "/services/bid-leveling-scope-gap/", note: "Normalising subcontractor quotes before award" },
      { label: "Confidentiality and NDA", href: "/trust/confidentiality-nda/", note: "NDA agreed before drawings are shared" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Describe the decision and deadline you face" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/construction-estimating/" },
      { label: "Estimating consultants", href: "/services/consultant-company/" },
    ],
  },
];
