import type { PageContent } from "./types";

// Phase 2/3 batch D: country service pages, audience pages, guide and tool page.
// No prices, turnaround claims, accuracy percentages, reviews or credentials are stated.
export const p23dPages: PageContent[] = [
  {
    slug: "/uk/bill-of-quantities/",
    title: "Bill of Quantities Service UK | Linden Estimating",
    description:
      "Bill of quantities service UK for builders - metric BOQs measured to NRM2 in GBP, VAT excluded, with marked drawings for tender pricing.",
    eyebrow: "United Kingdom - Bill of Quantities",
    h1: "Bill of Quantities Service UK",
    intro: [
      "Our bill of quantities service UK builders and subcontractors use at tender stage measures your drawings into a structured, metric BOQ in pounds sterling, set out in line with NRM2 principles. You receive an editable Excel bill with marked drawings, so your team can price, adjust rates and see exactly where every quantity came from before the tender is returned.",
      "We work remotely and claim no UK office. Preliminaries, provisional sums and prime cost sums are kept separate from measured work, and VAT stays outside the build cost unless you ask for it as its own line. Scope, exclusions and the return date are agreed in writing before measuring starts.",
    ],
    sections: [
      {
        heading: "Bill of quantities service UK, measured to NRM2",
        paragraphs: [
          "A UK bill has to read the way a quantity surveyor, a main contractor and a subcontractor all expect. We measure in metres, square metres, cubic metres, numbers and tonnes, with work sections running in a recognisable order from groundworks and substructure through frame, envelope, finishes and services. Descriptions state what is included in the item, so labour, materials and plant can be priced without guessing at the build up.",
          "Where your documents follow a JCT form or a similar contract, preliminaries sit in their own section and attendance items are allowed distinctly. Anything the drawings do not resolve becomes a tender query or a written assumption rather than a silent allowance buried in a rate. That discipline matters again after contract award, when the same bill is used to value variations.",
        ],
      },
      {
        heading: "What you receive in the UK BOQ pack",
        paragraphs: [
          "Delivery is a working workbook, not a locked summary. Price it with your own labour and merchant rates, split labour and materials where that helps negotiation, and total sections into the form of tender without retyping. Marked drawings highlight the areas, lengths and counts behind the main quantities.",
        ],
        table: {
          head: ["Deliverable", "UK format and standard"],
          rows: [
            ["Measured bill of quantities", "Metric units to NRM2 principles, priced in GBP in Excel"],
            ["Preliminaries section", "Separate from measured work, with attendance items distinct"],
            ["Marked drawings", "Areas, runs and counts highlighted against each bill section"],
            ["Sums schedule", "Provisional sums, prime cost sums and dayworks identified"],
            ["Assumptions and queries", "Drawing gaps and tender queries listed, VAT excluded and stated"],
          ],
        },
        callout: "Already issued a bill by the client or main contractor? Send it in its original spreadsheet format and we will check and price into that document instead of creating a parallel one.",
      },
      {
        heading: "Who this suits across the UK",
        paragraphs: [
          "Main contractors and regional builders use this service when several tender deadlines land together on housing, fit out, education, healthcare or industrial work. Subcontractors in groundworks, brickwork, carpentry, dry lining and roofing use it for a single measured package they can price and negotiate from with confidence.",
          "Developers and self builders also ask for a measured bill when a returned tender looks out of line, or when they need a like for like basis for comparing contractor prices. Rates differ between London, the Midlands, the North, Scotland and Wales, so we build pricing from your local labour and merchant information and flag where a fresh quote is still needed.",
        ],
      },
      {
        heading: "From tender pack to priced bill",
        paragraphs: [
          "Send the tender pack and return date first. We check the drawing register against the sheets received, confirm what can be measured properly and agree the scope in writing. If the design is still early, we will say so and suggest an elemental cost plan rather than dress up a guess as a detailed bill.",
          "Conflicts between drawings and specification are logged as we measure and returned with the bill, ready to raise as formal tender queries. If revised drawings or addenda arrive later, affected items are updated and the changes highlighted, so your final figure always rests on the latest information.",
        ],
      },
      {
        heading: "What to send for a UK bill of quantities",
        paragraphs: [
          "The fuller the pack, the fewer assumptions we have to make for you. A specification or schedule of works settles finishes, ironmongery and below ground build ups that drawings alone cannot answer.",
        ],
        bullets: [
          "Architectural, structural and services drawings with a drawing register",
          "Specification, schedule of works and preliminaries document",
          "Issued BOQ, pricing schedule or form of tender, if one exists",
          "Tender return date and contract form, for example JCT",
          "Site location, access notes and ground investigation information",
          "Your labour rates, gang sizes or merchant quotations",
        ],
      },
    ],
    faqs: [
      { q: "Do you measure to NRM2?", a: "Where a formal bill is required, we measure in line with NRM2 principles, in metric units with preliminaries and sums kept separate. For early stage design we suggest an elemental approach instead and explain its limits." },
      { q: "Is VAT included in the bill total?", a: "No. Build costs exclude VAT, which is the usual UK tender presentation and keeps tenders comparable. We can show VAT as a separate line if a domestic client needs a gross figure." },
      { q: "Can you price a bill that was issued to us?", a: "Yes. Send the issued bill with the drawings and we price into it, noting any items that do not match the tender information so you can raise a query before submission." },
      { q: "Are you based in the United Kingdom?", a: "No. We are a remote estimating service for UK builders and subcontractors and claim no UK office or professional membership. Everything is delivered digitally, with scope agreed in writing first." },
      { q: "What happens if addenda arrive during the tender?", a: "Forward them and we update the affected bill items, highlight what changed and return a revised workbook so your tender total reflects the latest drawings." },
    ],
    related: [
      { label: "Estimating services UK", href: "/uk/", note: "Our UK hub - GBP, metric measurement and NRM2" },
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "How our BOQ preparation works worldwide" },
      { label: "Quantity takeoff service UK", href: "/uk/quantity-takeoff/", note: "Metric takeoffs when you price the work yourself" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send your tender pack for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United Kingdom", href: "/uk/" },
      { label: "Bill of Quantities", href: "/uk/bill-of-quantities/" },
    ],
  },
  {
    slug: "/ie/bill-of-quantities/",
    title: "Bill of Quantities Ireland | Linden Estimating",
    description:
      "Bill of quantities Ireland for tender work - metric BOQs in euro measured under ARM4 and ARM5, ready for private and eTenders projects.",
    eyebrow: "Ireland - Bill of Quantities",
    h1: "Bill of Quantities Ireland",
    intro: [
      "Our bill of quantities Ireland service measures your drawings and specification into a structured, metric bill in euro, prepared in line with the Agreed Rules of Measurement. You receive an editable Excel BOQ with marked drawings, ready for your quantity surveyor to price, check and carry into the form of tender.",
      "We are not based in Ireland and do not pretend otherwise. We work digitally with main contractors, subcontractors and developers who need measuring capacity at tender stage, whether the job is a private negotiation or a public project advertised on eTenders. Scope and timing are agreed in writing before we start.",
    ],
    sections: [
      {
        heading: "Bill of quantities Ireland, measured under ARM4 and ARM5",
        paragraphs: [
          "Irish bills follow the Agreed Rules of Measurement, with ARM5 the current edition on many projects and ARM4 still specified on others. Tell us which edition your documents call for and we measure to it, describing items so labour, materials and plant can be priced properly. Quantities are metric throughout - metres, square metres, cubic metres, numbers and tonnes.",
          "That care pays off twice. At tender stage a clear bill lets every subcontractor price the same scope, and after award the bill becomes the document everyone returns to when variations are valued. A correct unit, a clear description and a quantity tied to a marked drawing make those conversations far easier than a lump sum nobody can unpick.",
        ],
      },
      {
        heading: "What you receive in the Irish BOQ pack",
        paragraphs: [
          "Delivery is a workbook your team can interrogate, not a flat file to retype. Sections total into a tender summary, preliminaries stay apart from measured work, and marked drawings show how the main quantities were taken off.",
        ],
        table: {
          head: ["Deliverable", "Ireland format and standard"],
          rows: [
            ["Measured bill of quantities", "Metric units under ARM4 or ARM5 as specified, in euro"],
            ["Preliminaries section", "Separate section for site setup, supervision and attendance"],
            ["Marked drawings", "Areas, lengths and counts highlighted for checking"],
            ["Sums and dayworks", "Provisional sums and daywork items identified, not buried"],
            ["Clarifications schedule", "Assumptions, exclusions and items to query, VAT treatment stated"],
          ],
        },
        callout: "Send the issued bill in its original spreadsheet format where you have it. Pricing into the client document avoids transcription errors when the tender goes back.",
      },
      {
        heading: "Private work and eTenders public projects",
        paragraphs: [
          "Much Irish work flows through public procurement, advertised on eTenders with a bill of quantities, specification, drawings and a strict return deadline. Those packs reward careful measuring and early queries. We price an issued bill, check it against the drawings and highlight quantities that look light, heavy or missing, together with clarifications worth raising through the formal query process.",
          "On private housing, commercial and industrial work the same discipline applies, even when the bill is shorter. We do not submit tenders or advise on procurement compliance - that stays with your team. Our job is the measured, priced and checked file your submission is built around.",
        ],
      },
      {
        heading: "Who this suits in Ireland",
        paragraphs: [
          "Main contractors use us when tender deadlines collide across housing, schools, healthcare, commercial and civil work. Specialist subcontractors in groundworks, concrete frame, dry lining, roofing and services use us for a measured package they can price and negotiate from. Developers and housing bodies ask for a bill when they need a dependable basis for budget approval.",
          "Labour and material prices vary between Dublin, Cork, Galway, Limerick and rural counties, and island or remote work adds its own costs. We build rates from your information, flag where a local supplier quote is needed and never present another county rate as if it were yours.",
        ],
      },
      {
        heading: "What to send for an Irish bill of quantities",
        paragraphs: [
          "Send the tender pack and return date, and we confirm scope and timing in writing. If the information is thin we say so at the outset and agree whether to measure on stated assumptions or wait for better drawings.",
        ],
        bullets: [
          "Drawings in PDF with a register, plus the specification",
          "Issued bill of quantities or pricing document, if one exists",
          "The ARM edition specified, ARM4 or ARM5, where stated",
          "Return date, and whether the tender is private or through eTenders",
          "Site location, access notes and ground information",
          "Addenda and tender query answers as they are issued",
        ],
      },
    ],
    faqs: [
      { q: "Do you measure under ARM5 or ARM4?", a: "Both. We measure in line with the Agreed Rules of Measurement edition your documents specify, ARM5 on many current projects and ARM4 where it is still called for. Tell us the edition when you send the pack." },
      { q: "Can you help with an eTenders tender?", a: "Yes, on the estimating side. We price and check the bill against the drawings and list clarifications to raise. Tender submission and procurement compliance remain with your team." },
      { q: "What currency and units do you use?", a: "Euro, with metric units throughout. The VAT treatment is stated in the workbook and can be shown separately if your presentation requires it." },
      { q: "Are you based in Ireland?", a: "No. We are a remote service for Irish contractors and subcontractors and claim no Irish office. Files are digital and scope is agreed in writing before work begins." },
      { q: "What if addenda arrive mid tender?", a: "Forward them as they land and we update the affected items, highlight the changes and return a revised bill reflecting the latest information." },
    ],
    related: [
      { label: "Estimating services Ireland", href: "/ie/", note: "Our Ireland hub - ARM measurement and eTenders" },
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "How our BOQ preparation works worldwide" },
      { label: "Tender pricing Ireland", href: "/ie/tender-pricing/", note: "Pricing an issued bill for tender return" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send your tender pack for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Ireland", href: "/ie/" },
      { label: "Bill of Quantities", href: "/ie/bill-of-quantities/" },
    ],
  },
  {
    slug: "/guides/estimating-accuracy-checking/",
    title: "How Accurate Are Outsourced Takeoffs? | Linden",
    description:
      "How accurate are outsourced takeoffs - an honest guide to checking method, marked plans, scale checks and assumptions, with no percentage claims.",
    eyebrow: "Guide - Accuracy and Checking",
    h1: "How Accurate Are Outsourced Takeoffs?",
    intro: [
      "How accurate are outsourced takeoffs depends less on where the estimator sits and more on the checking method behind the numbers. A takeoff you can audit - marked plans, a drawing register, stated assumptions and quantities that trace back to a sheet - is worth far more than any percentage promise, which is why we do not make one.",
      "This guide explains how accuracy is actually built and verified in remote estimating: scale and version control, independent spot checks, ratio sense checks and a queries list. Use it to judge any provider, including us, and to check a takeoff before it becomes a bid.",
    ],
    sections: [
      {
        heading: "How accurate are outsourced takeoffs, honestly?",
        paragraphs: [
          "No honest estimator can guarantee a takeoff will match the finished building exactly. Drawings change, details are unresolved at tender stage, waste and laps depend on method, and site conditions differ from paper. Anyone quoting a single accuracy percentage without defining what it covers - measured quantities, priced total, or final account - is selling comfort, not information.",
          "What can be controlled is process. Quantities measured from the correct drawing revision, at a verified scale, with every area and count marked on the plan, and with gaps written down as assumptions, give you a bid basis you can defend. The sections below describe that process and how to test it on any file you receive.",
        ],
      },
      {
        heading: "The checking pack that should arrive with a takeoff",
        paragraphs: [
          "Accuracy you cannot inspect is just a claim. A properly checked takeoff arrives with its evidence, so your team can sample the big items in minutes rather than remeasure the whole job. These five items are the minimum we work to and the standard to hold any provider to.",
        ],
        table: {
          head: ["Check item", "What it proves"],
          rows: [
            ["Marked plans", "Every area, length and count highlighted on the sheet it came from"],
            ["Drawing register", "Sheet numbers and revisions measured, so superseded drawings are visible"],
            ["Scale verification", "A known dimension checked on each sheet before measuring begins"],
            ["Assumptions log", "Build ups, laps, waste and exclusions stated instead of hidden in quantities"],
            ["Queries list", "Conflicts and missing details raised for the design team or your bid review"],
          ],
        },
        callout: "Ask for the marked plans before you ask about price. If a provider cannot show where a quantity came from, you have no way to check it before bid day.",
      },
      {
        heading: "How we check a takeoff before it is issued",
        paragraphs: [
          "First, the drawing set is logged against its register and each sheet is scale checked against a printed dimension, because a PDF printed to fit can quietly distort every measurement taken from it. Measuring then follows a consistent order - structure, envelope, interiors, services - so nothing depends on memory and duplicates stand out.",
          "Before issue, the largest quantities are remeasured independently and totals are sense checked against simple ratios, such as floor area against wall area or concrete volume against formwork area. A ratio that looks wrong usually means a missed level, a double counted room or a detail read incorrectly, and it is far cheaper to find that in checking than in a variation argument.",
        ],
      },
      {
        heading: "Where takeoff errors usually come from",
        paragraphs: [
          "In our experience the costly errors are rarely arithmetic. They are scope errors: a specification clause that adds a membrane nobody measured, an addendum that changed a finish, a detail that applies to every window rather than one, or an exclusion the client assumed was included. Version control and a written assumptions log attack exactly those risks.",
          "The other common source is the boundary between trades. If drywall, insulation and vapour control are split between packages, someone has to own each layer in writing. A takeoff that states its boundaries lets you price the gaps deliberately instead of discovering them on site, whichever country the project is in.",
        ],
      },
      {
        heading: "What to send so checking can work",
        paragraphs: [
          "Good checking starts with a complete, current set. Send the latest revision of every sheet, and tell us about addenda as they arrive rather than at the end, so the register stays truthful.",
        ],
        bullets: [
          "Full drawing set in PDF with sheet index and revision dates",
          "Specifications for the scopes being measured",
          "Addenda, clarifications and pre bid meeting notes",
          "Your scope boundary - what to include and what others price",
          "Unit and standard required, for example CSI, NRM2, ARM or ASMM",
          "Any previous takeoff you want independently checked, with its marked plans",
        ],
      },
    ],
    faqs: [
      { q: "Why do you not quote an accuracy percentage?", a: "Because a single percentage hides what it covers. Measured quantities, a priced total and a final account are different things, and drawings, waste and site conditions all move the result. We show our checking method and marked plans instead, so you can verify the work yourself." },
      { q: "How can I check a takeoff quickly?", a: "Pick the five largest quantities, find each one highlighted on the marked plans, and remeasure one or two against a printed dimension. Then read the assumptions log and queries list. That sample tells you more than remeasuring small items ever will." },
      { q: "Can you check a takeoff prepared by someone else?", a: "Yes. Send the takeoff, its marked plans if they exist and the drawing set it was measured from. We remeasure the major items, compare scope boundaries and report differences with reasons, not just different numbers." },
      { q: "What is the most common cause of a wrong quantity?", a: "Measuring from a superseded drawing or an incorrectly scaled PDF, followed by scope gaps between trades. A drawing register, a scale check on every sheet and written boundaries prevent most of both." },
      { q: "Does outsourcing reduce accuracy compared with in house?", a: "Not by itself. A remote estimator working to a documented checking method, with marked plans you can audit, is easier to verify than an in house takeoff with no audit trail. Judge the evidence that arrives with the numbers." },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities with marked plans" },
      { label: "Sample estimates", href: "/samples/", note: "See the checking pack format we deliver" },
      { label: "Takeoff vs estimate vs BOQ", href: "/guides/takeoff-vs-estimate-vs-boq/", note: "Which document you actually need" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Guides", href: "/blog/" },
      { label: "Estimating Accuracy and Checking", href: "/guides/estimating-accuracy-checking/" },
    ],
  },
  {
    slug: "/for/architects/",
    title: "Estimating for Architects | Linden Estimating",
    description:
      "Estimating for architects - design stage cost checks, elemental cost plans and option comparisons that help keep a scheme inside the client budget.",
    eyebrow: "For Architects",
    h1: "Estimating for Architects",
    intro: [
      "Estimating for architects means cost advice that arrives while the design can still change - an elemental cost check at concept stage, a measured update as drawings develop, and honest option comparisons before planning or tender. We work from your drawings and return figures your client can act on, in the currency and units of the project country.",
      "We are a remote estimating service, not a design practice and not a substitute for your appointed quantity surveyor where one is engaged. We give practices extra measuring capacity for feasibility studies, budget checks and tender stage bills, with assumptions written down so the design team can see what the number rests on.",
    ],
    sections: [
      {
        heading: "Estimating for architects at each design stage",
        paragraphs: [
          "Early on, when the scheme is massing, areas and a material palette, a detailed bill would be false precision. We build an elemental cost plan instead - substructure, frame, envelope, finishes and services as separate elements - so you and the client can see which decisions drive the budget and where a saving actually comes from.",
          "As the design firms up, the estimate firms up with it. Developed drawings support a measured takeoff, and tender drawings support a bill of quantities to the local standard, whether that is NRM2 in the UK, ARM in Ireland, CSI divisions in the United States or ASMM and ANZSMM principles in Australia. Each stage states its exclusions, so a concept figure is never mistaken for a tender price.",
        ],
      },
      {
        heading: "What an architect receives from us",
        paragraphs: [
          "Deliverables are written for a design meeting, not just a spreadsheet. Element totals, the assumptions behind them and the options worth testing are set out plainly, with the detailed workbook behind them for anyone who wants to interrogate a rate.",
        ],
        table: {
          head: ["Deliverable", "How it helps the design team"],
          rows: [
            ["Elemental cost plan", "Budget split by element at concept and developed design stages"],
            ["Option comparison", "Facade, structure or finish alternatives priced on the same basis"],
            ["Measured takeoff", "Quantities from developed drawings with marked plans"],
            ["Assumptions schedule", "Build ups, exclusions and allowances stated for client discussion"],
            ["Tender stage BOQ", "Bill to the local standard when drawings are ready to price"],
          ],
        },
        callout: "Comparing two facade or structural options? Send both sets and we price them on identical assumptions, so the difference you present is the design, not the measuring.",
      },
      {
        heading: "Keeping a scheme inside the client budget",
        paragraphs: [
          "Most budget shocks are scope shocks: an area that grew, a specification that upgraded, a below ground condition nobody allowed for. A cost check at each design milestone catches those movements while they are still lines on a drawing. We highlight what changed since the last check and what it did to the total, rather than issuing a new number with no explanation.",
          "When a scheme is over budget, the elemental split shows where value engineering will actually help. Cutting finishes rarely rescues a frame and envelope problem, and the figures make that conversation with a client calmer and more honest. We suggest where to look; design decisions stay with you and your client.",
        ],
      },
      {
        heading: "Working alongside your team and consultants",
        paragraphs: [
          "We fit around the consultants already appointed. If a quantity surveyor leads on cost, we can provide measuring capacity behind them. If structural or services designs are still developing, we allow for those elements on stated assumptions and update them as information arrives, flagging the items with the widest uncertainty.",
          "Everything is digital and remote, which suits practices working across the United States, United Kingdom, Ireland, Canada and Australia. Currency, tax treatment and measurement standard follow the project, and VAT, GST or sales tax is shown separately where that is the local presentation.",
        ],
      },
      {
        heading: "What to send for a design stage cost check",
        paragraphs: [
          "Send what the design stage honestly supports - concept plans and areas early on, full drawings later. We will tell you which level of estimate the information can carry before we start.",
        ],
        bullets: [
          "Plans, sections and elevations at the current design stage",
          "Area schedule and a note of the client budget, if set",
          "Material palette, specification notes or performance requirements",
          "Structural and services information available so far",
          "Site location, ground information and known constraints",
          "Options you want compared, and the decision date",
        ],
      },
    ],
    faqs: [
      { q: "Can you cost a concept design with no detailed drawings?", a: "Yes, as an elemental cost plan based on areas, massing and the material palette. We state the assumptions and exclusions clearly so the figure is used as a budget check, not mistaken for a tender price." },
      { q: "Do you replace our quantity surveyor?", a: "No. Where a quantity surveyor is appointed we work as measuring support behind them. Where none is appointed, we provide cost checks and bills, and we are open that we are a remote estimating service, not a chartered practice." },
      { q: "Can you compare design options?", a: "Yes. Send the alternatives and we price them on identical assumptions and areas, so the client sees the true cost difference between, for example, two facade or structural approaches." },
      { q: "Which countries and standards do you cover?", a: "Our priority markets are the United States, United Kingdom, Ireland, Canada and Australia. We measure to CSI, NRM2, ARM or ASMM and ANZSMM principles as the project requires, in local currency and units." },
      { q: "What if the design changes after a cost check?", a: "Send the revised drawings and we update the affected elements, showing what moved and why. That change summary is often the most useful page in the client meeting." },
    ],
    related: [
      { label: "Cost estimating services", href: "/services/cost-estimating/", note: "Elemental cost plans and tender estimates" },
      { label: "Estimating for subcontractors", href: "/for/subcontractors/", note: "Package estimating for trade contractors" },
      { label: "Sample estimates", href: "/samples/", note: "See the format of our cost plan deliverables" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "For", href: "/for/subcontractors/" },
      { label: "Architects", href: "/for/architects/" },
    ],
  },
  {
    slug: "/for/suppliers-merchants/",
    title: "Takeoff Services for Suppliers | Linden Estimating",
    description:
      "Takeoff services for suppliers and merchants - material lists measured from drawings, in pack sizes and units your customers can order against.",
    eyebrow: "For Suppliers and Merchants",
    h1: "Takeoff Services for Suppliers",
    intro: [
      "Takeoff services for suppliers and merchants turn a customer drawing set into a material list they can order against - quantities measured from the plans, grouped by product, and expressed in the pack sizes, lengths and units you actually sell. It helps your customer price the job and helps your branch quote the right materials first time.",
      "We work remotely for builders merchants, distributors and manufacturers whose customers ask for a take off with the quote. Send the drawings and your product range, and we return a measured list with marked plans, stated waste allowances and assumptions, so your team can price it without tying up counter staff for hours.",
    ],
    sections: [
      {
        heading: "Takeoff services for suppliers, measured for ordering",
        paragraphs: [
          "A contractor takeoff and a supplier material list are not the same document. Your customer needs boards, bricks, blocks, insulation, membranes, fixings and lengths they can buy, with pack rounding and cutting waste shown as separate lines rather than hidden inside a quantity. We measure the building, then convert it into your selling units.",
          "Where a customer is comparing your quote with a competitor, a clear list tied to marked plans builds trust. They can see what was allowed for laps, offcuts and breakage, and adjust the order with you instead of discovering a shortfall mid job and blaming the merchant.",
        ],
      },
      {
        heading: "What a supplier receives from us",
        paragraphs: [
          "The list arrives as an editable spreadsheet your branch can price, discount and turn into an order. Products are grouped the way your catalogue is grouped, and anything the drawings leave unclear is listed as a question for the customer rather than guessed.",
        ],
        table: {
          head: ["Deliverable", "Supplier format"],
          rows: [
            ["Material list", "Quantities in your pack sizes, lengths and selling units"],
            ["Marked plans", "Areas and runs highlighted so the customer can verify the measure"],
            ["Waste schedule", "Cutting, laps and breakage allowances shown as separate lines"],
            ["Alternatives note", "Equivalent products flagged where your range offers a choice"],
            ["Assumptions list", "Build ups and exclusions stated, queries for the customer listed"],
          ],
        },
        callout: "Send your catalogue or price list structure and we will build the list in your product groups, so branch staff price it without re-sorting every line.",
      },
      {
        heading: "Who uses supplier takeoffs",
        paragraphs: [
          "Builders merchants use us when a self builder or small contractor walks in with house plans and needs a full material schedule for a quote. Timber, insulation, drywall, roofing and cladding distributors use us for package lists that support a system sale, where the accessories and fixings matter as much as the headline product.",
          "Manufacturers also ask for takeoffs that show their system measured properly against a drawing, including trims, membranes and ancillaries competitors leave out. We measure what the drawings and specification call for and state our allowances openly - we do not inflate quantities to sell more product, because a list the customer cannot trust helps nobody.",
        ],
      },
      {
        heading: "Units, currencies and local practice",
        paragraphs: [
          "Lists follow the project country. United States work is measured in imperial units and priced by your team in US dollars, United Kingdom and Ireland work is metric with VAT treatment stated, Canada may need metric and imperial side by side, and Australia is metric with GST shown separately where required.",
          "Pack sizes, board dimensions and standard lengths differ by market and by supplier, which is exactly why we ask for your range before measuring. A list in units you do not sell creates work at the counter; a list in your units goes straight to quotation.",
        ],
      },
      {
        heading: "What to send for a material takeoff",
        paragraphs: [
          "The customer drawing set is the starting point, and your product information is what makes the list orderable. Both together produce a quote your customer can rely on.",
        ],
        bullets: [
          "Customer drawings in PDF - plans, elevations, sections and details",
          "Specification or schedule of materials, if the customer has one",
          "Your product range, pack sizes and standard lengths",
          "Scopes to include, for example structure only or full fit out",
          "Waste and breakage allowances you want shown",
          "Project location and the date the quote is needed",
        ],
      },
    ],
    faqs: [
      { q: "Can you work in our pack sizes and product codes?", a: "Yes. Send your catalogue structure, pack sizes and standard lengths and we build the material list in your selling units, grouped the way your branch prices it." },
      { q: "Do you include waste allowances?", a: "Yes, shown as separate lines for cutting, laps and breakage, so the customer can see the measured quantity and the allowance distinctly and adjust the order with you." },
      { q: "Will you inflate quantities to help us sell more?", a: "No. We measure what the drawings and specification require and state allowances openly. A trustworthy list wins repeat business; an inflated one loses the customer." },
      { q: "Can you measure one product package only?", a: "Yes - timber frame, insulation, drywall, roofing, cladding or another single system, including the fixings and ancillaries that complete it." },
      { q: "What if the customer drawings are incomplete?", a: "We list what is missing and measure what can be measured on stated assumptions, so your quote can be qualified honestly instead of guessed." },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "How our measured takeoffs work" },
      { label: "Trades we cover", href: "/trades/", note: "Package takeoffs by trade" },
      { label: "Sample estimates", href: "/samples/", note: "See the format of our material lists" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "For", href: "/for/subcontractors/" },
      { label: "Suppliers and Merchants", href: "/for/suppliers-merchants/" },
    ],
  },
  {
    slug: "/us/quantity-takeoff/",
    title: "Quantity Takeoff Services USA | Linden Estimating",
    description:
      "Quantity takeoff services USA for contractors - imperial takeoffs by CSI division in SF, LF and CY, with marked plans ready for bid pricing in USD.",
    eyebrow: "United States - Quantity Takeoff",
    h1: "Quantity Takeoff Services USA",
    intro: [
      "Our quantity takeoff services USA contractors use on bid day measure your drawings in imperial units and organize quantities by CSI division or trade package, ready for your team to price in US dollars. You receive an Excel takeoff with marked plans showing every area, length and count, so an internal check takes minutes instead of a remeasure.",
      "We are a remote service and claim no office in your state. General contractors use us when bid deadlines stack up, and subcontractors use us for a single package where a missed quantity comes straight out of margin. Scope, exclusions and the bid date are agreed in writing before we start.",
    ],
    sections: [
      {
        heading: "Quantity takeoff services USA, organized to CSI",
        paragraphs: [
          "American bid sets speak CSI, and our takeoffs speak it back. Quantities are organized by division where that matches your bid form, with assemblies broken out by trade so concrete, framing, drywall, roofing or finishes can go straight to the person pricing that package. Units stay imperial - square feet, linear feet, cubic yards, each and tons - because that is how your suppliers quote and your crews build.",
          "Alternates, allowances and unit price items are labeled as such, never folded into base quantities. Anything the drawings leave unclear is listed as a question or a stated assumption, giving you a clean basis for bid review, scope calls and pre bid RFIs.",
        ],
      },
      {
        heading: "What you receive in the US takeoff pack",
        paragraphs: [
          "The takeoff arrives as a working file your estimators can sort, filter and price, not a locked summary. Marked plans highlight the measured areas and runs, and a material list can be broken out for any scope you send to suppliers for quotes.",
        ],
        table: {
          head: ["Deliverable", "United States format"],
          rows: [
            ["Quantity takeoff", "Imperial units - SF, LF, CY, each and tons, in Excel"],
            ["CSI organization", "Quantities by CSI division, trade package, or both"],
            ["Marked plans", "Areas, lengths and counts highlighted sheet by sheet"],
            ["Material list", "Supplier-ready quantities for scopes you specify"],
            ["Assumptions log", "Alternates, allowances, exclusions and RFI items listed"],
          ],
        },
        callout: "Share your bid form layout and we will match the takeoff structure to it, so nobody retypes quantities the night before the bid.",
      },
      {
        heading: "Who this suits in the US market",
        paragraphs: [
          "General contractors use us for overflow capacity on tenant improvements, ground up commercial, multi-family and light industrial bids. Subcontractors in concrete, masonry, framing, drywall, roofing and site work use us for a defensible package quantity before committing to a number.",
          "Remote delivery fits any state, but labor conditions, winter working and sales tax treatment vary by location. The takeoff itself is measured quantities; pricing stays with your local rates, and sales tax is excluded from any priced summary unless you ask us to show it separately.",
        ],
      },
      {
        heading: "How a US takeoff runs to bid day",
        paragraphs: [
          "Send the bid set, specifications, addenda and bid date. We log the sheets against the index, check scale on each drawing, and confirm the scope we can cover in writing before measuring. If a discipline is missing, you hear about it then, not halfway through the takeoff.",
          "Conflicts and under detailed items are logged as we measure and returned with the file. If an addendum lands after delivery, send it over and we issue a revised takeoff showing what changed, so your bid total can be updated with confidence.",
        ],
      },
      {
        heading: "What to send for a US quantity takeoff",
        paragraphs: [
          "A complete bid set makes a better takeoff, but we can start with what you have and tell you what is missing. A sheet index matters more than it sounds - it is how we prove nothing was skipped.",
        ],
        bullets: [
          "Architectural, structural and trade drawings in PDF with sheet index",
          "Specifications, addenda and pre bid notes",
          "Bid date, bid form, alternates and unit price items",
          "Scopes to include, and scopes you will take off separately",
          "Project location, for labor and tax discussion if pricing is wanted",
          "Your takeoff template, if your team prices from a standard format",
        ],
      },
    ],
    faqs: [
      { q: "Are you based in the United States?", a: "No. We are a remote takeoff service for US contractors and claim no local office. Work is delivered digitally, with scope and timing agreed in writing before we begin." },
      { q: "Which units and currency do you use?", a: "Imperial units throughout - square feet, linear feet, cubic yards, each and tons. Any priced summary is in US dollars, with sales tax excluded unless shown separately on request." },
      { q: "Can you organize the takeoff by CSI division?", a: "Yes, by CSI division, by trade package, or both, matched to your bid form and subcontractor scopes so quantities lift straight into pricing." },
      { q: "Do you provide marked plans?", a: "Yes. Marked plans show the areas, lengths and counts measured on each sheet, so your team can audit the takeoff quickly before bid day." },
      { q: "Can you take off one trade package only?", a: "Yes. Tell us where your scope starts and stops, for example concrete or drywall, and we measure to that boundary with the interfaces stated." },
    ],
    related: [
      { label: "Construction estimating services USA", href: "/us/", note: "Our USA hub - CSI, USD and imperial units" },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "How our takeoff service works worldwide" },
      { label: "Sample estimates", href: "/samples/", note: "See the format of our Excel takeoffs" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send your bid set for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United States", href: "/us/" },
      { label: "Quantity Takeoff", href: "/us/quantity-takeoff/" },
    ],
  },
  {
    slug: "/uk/quantity-takeoff/",
    title: "Quantity Takeoff Service UK | Linden Estimating",
    description:
      "Quantity takeoff service UK for builders and subcontractors - metric takeoffs in m, m2 and m3 measured to NRM2 principles, priced in GBP ex VAT.",
    eyebrow: "United Kingdom - Quantity Takeoff",
    h1: "Quantity Takeoff Service UK",
    intro: [
      "Our quantity takeoff service UK builders and subcontractors use when they price the work themselves measures your drawings in metric units, in line with NRM2 principles, and returns an Excel takeoff with marked drawings. You apply your own labour and merchant rates to quantities you can audit back to the sheet they came from.",
      "We work remotely and claim no UK office. A takeoff suits a subcontractor pricing one package, a builder checking a bill they were issued, or a contractor who wants measured quantities without a fully priced estimate. VAT stays outside any priced summary unless shown as its own line, and scope is agreed in writing first.",
    ],
    sections: [
      {
        heading: "Quantity takeoff service UK, measured in metric",
        paragraphs: [
          "UK work is measured in metres, square metres, cubic metres, numbers and tonnes, and our takeoffs follow NRM2 principles where a formal structure is wanted. Groundworks, substructure, frame, envelope, finishes and services stay distinct, so a groundworks subcontractor is not unpicking brickwork quantities to find their own scope.",
          "Descriptions state the build up behind each item - wall construction, floor finish, roof covering - so your rate covers the right work. Provisional items and anything the drawings leave unresolved are listed as assumptions or tender queries, not quietly measured as if the design were complete.",
        ],
      },
      {
        heading: "What you receive in the UK takeoff pack",
        paragraphs: [
          "Delivery is an editable workbook grouped by work section or trade package, ready for your rates. Marked drawings show the measured areas and lengths, and a material schedule can be broken out for merchant quotations.",
        ],
        table: {
          head: ["Deliverable", "United Kingdom format"],
          rows: [
            ["Quantity takeoff", "Metric units - m, m2, m3, nr and tonnes, in Excel"],
            ["Measurement basis", "NRM2 principles, sections in tender order"],
            ["Marked drawings", "Areas, runs and counts highlighted for checking"],
            ["Material schedule", "Quantities grouped for merchant and supplier quotes"],
            ["Assumptions log", "Exclusions, provisional items and queries, VAT excluded"],
          ],
        },
        callout: "Pricing from your own rate library or spreadsheet template? Send it with the drawings and we will build the takeoff inside your format.",
      },
      {
        heading: "Takeoff, priced estimate or full bill?",
        paragraphs: [
          "Choose a takeoff when your team holds the rates and needs measured quantities fast - a subcontract package, a single trade, or a check measure against an issued bill. Choose a priced estimate or bill of quantities when you want labour, materials and plant built up and totalled into a tender summary in pounds sterling.",
          "Many UK clients start with a takeoff on one tender to test the checking pack, then move to priced bills once the format suits their team. Either way the marked drawings and assumptions log are the same, so moving between the two does not mean learning a new system.",
        ],
      },
      {
        heading: "Who this suits across the UK",
        paragraphs: [
          "Subcontractors in groundworks, brickwork, carpentry, dry lining, roofing and plastering use us for a package measure before committing to a price. Main contractors and regional builders use us for overflow measuring on housing, fit out, education and industrial tenders when the in house team is at capacity.",
          "Rates are yours to apply, which keeps local knowledge where it belongs - London labour, Scottish merchant prices and Welsh site conditions differ too much for a remote service to price blind. We flag the items where a fresh merchant quote will move the total most.",
        ],
      },
      {
        heading: "What to send for a UK quantity takeoff",
        paragraphs: [
          "Send the drawings and the date you need the file. We confirm scope in writing, log the sheets against the register and scale check each drawing before measuring begins.",
        ],
        bullets: [
          "Architectural, structural and services drawings with a register",
          "Specification or schedule of works for finishes and build ups",
          "Package boundary - what to measure and what others cover",
          "Tender return date and contract form, if known",
          "Site location and ground information for below ground work",
          "Your spreadsheet template or rate library format, if you use one",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between a takeoff and a bill of quantities?", a: "A takeoff is measured quantities grouped for pricing. A bill of quantities is the formal tender document measured to NRM2 with preliminaries, sums and a tender summary. We provide both, and the takeoff can be structured so it grows into a bill." },
      { q: "Do you measure to NRM2?", a: "Where a formal structure is wanted, yes, in line with NRM2 principles and in metric units. For a single trade package we can group quantities by that trade instead, with boundaries stated." },
      { q: "Is VAT included?", a: "A takeoff is quantities, so no tax arises. Any priced summary we prepare excludes VAT, shown separately on request, which is the usual UK tender presentation." },
      { q: "Are you based in the United Kingdom?", a: "No. We are a remote service for UK builders and subcontractors and claim no UK office. Everything is digital, with scope and timing agreed in writing before we start." },
      { q: "Can you check a bill we were issued?", a: "Yes. Send the issued bill with the drawings and we remeasure the major items, compare quantities and report differences with the marked drawings as evidence." },
    ],
    related: [
      { label: "Estimating services UK", href: "/uk/", note: "Our UK hub - GBP, metric and NRM2" },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "How our takeoff service works worldwide" },
      { label: "Bill of quantities service UK", href: "/uk/bill-of-quantities/", note: "Formal NRM2 bills ready for tender" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send your drawings for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "United Kingdom", href: "/uk/" },
      { label: "Quantity Takeoff", href: "/uk/quantity-takeoff/" },
    ],
  },
  {
    slug: "/ie/tender-pricing/",
    title: "Tender Pricing Ireland | Linden Estimating",
    description:
      "Tender pricing Ireland for contractors - issued BOQs priced in euro under ARM rules for private and eTenders public works, with queries listed.",
    eyebrow: "Ireland - Tender Pricing",
    h1: "Tender Pricing Ireland",
    intro: [
      "Our tender pricing Ireland service prices your issued bill of quantities in euro, checks it against the drawings and specification, and returns a workbook your team can review and carry into the form of tender. It is built for the way Irish work is actually won - private tenders and public works advertised on eTenders, both with firm return deadlines.",
      "We are a remote estimating service and claim no Irish office. We do not submit tenders or advise on procurement compliance. What we provide is the priced, checked file, the assumptions behind it and the clarifications worth raising, agreed in scope and timing in writing before pricing starts.",
    ],
    sections: [
      {
        heading: "Tender pricing Ireland, from issued bill to return",
        paragraphs: [
          "Most Irish tenders arrive with a bill measured under the Agreed Rules of Measurement, ARM5 on many current projects and ARM4 where still specified. We price into that bill in its original format, building rates from labour, materials and plant, with preliminaries priced as their own section rather than spread invisibly across measured items.",
          "Pricing alone is not enough. As we price, we check quantities against the drawings and flag items that look light, heavy, duplicated or missing. On a public works tender that check is what protects you from winning a job on a quantity error and spending the contract arguing about it.",
        ],
      },
      {
        heading: "What you receive for tender return",
        paragraphs: [
          "Delivery is an editable workbook that totals into your tender summary, with rate build ups visible for internal review. Marked drawings and a queries schedule sit behind the priced bill, so the final sign off meeting can focus on risk and margin rather than arithmetic.",
        ],
        table: {
          head: ["Deliverable", "Ireland tender format"],
          rows: [
            ["Priced bill of quantities", "Issued ARM bill priced in euro, in its original format"],
            ["Rate build ups", "Labour, materials and plant shown for review and adjustment"],
            ["Preliminaries pricing", "Site setup, supervision and attendance as a separate section"],
            ["Bill check notes", "Quantities that differ from drawings highlighted with reasons"],
            ["Clarifications schedule", "Queries to raise, assumptions made, VAT treatment stated"],
          ],
        },
        callout: "Send the bill in its original spreadsheet format. Pricing into the client document, rather than a copy, removes a whole class of transcription errors at return.",
      },
      {
        heading: "eTenders and public works pricing",
        paragraphs: [
          "Public projects advertised on eTenders follow public works conventions - a bill of quantities, specification, drawings, a formal query process and a strict deadline. The query window closes before the return date, so checking the bill early matters. We list clarifications in time for your team to raise them through the proper channel.",
          "Provisional sums, dayworks and prime cost items are identified and treated as the documents direct, not absorbed into rates. When addenda or query answers change the scope, we update the affected items and highlight the movement in the total, so the figure you sign is the figure the latest documents support.",
        ],
      },
      {
        heading: "Who this suits in Ireland",
        paragraphs: [
          "Main contractors use us when several tender returns collide across housing, schools, healthcare, commercial and civil work. Subcontractors in groundworks, concrete frame, dry lining, roofing and services use us to price a measured package from an issued bill or from drawings alone.",
          "Labour and material costs differ between Dublin and the regions, and your own supply chain deals matter. We build rates from your labour costs, gang sizes and supplier quotations, and flag where a fresh quote is needed rather than filling the gap with a generic rate.",
        ],
      },
      {
        heading: "What to send for Irish tender pricing",
        paragraphs: [
          "Send the full tender pack as issued, including the return date and query deadline. We confirm scope and timing in writing, and tell you at the outset if the pack is incomplete.",
        ],
        bullets: [
          "Issued bill of quantities in its original spreadsheet format",
          "Drawings with register, specification and preliminaries document",
          "Return date, query deadline and whether public or private",
          "Addenda and tender query answers as they are issued",
          "Site location, access notes and ground information",
          "Your labour rates, gang make up and supplier quotations",
        ],
      },
    ],
    faqs: [
      { q: "Can you price a bill issued through eTenders?", a: "Yes. We price the issued bill in euro, check it against the drawings and list clarifications for the formal query process. Submission through eTenders and procurement compliance stay with your team." },
      { q: "Which measurement rules do you work to?", a: "The Agreed Rules of Measurement edition your documents specify - ARM5 on many current Irish projects, ARM4 where it is still called for. Quantities and units are metric throughout." },
      { q: "What if the issued bill does not match the drawings?", a: "We highlight the differences item by item with reasons, so you can raise a tender query, qualify your submission or price the risk deliberately instead of discovering it after award." },
      { q: "Are you based in Ireland?", a: "No. We are a remote service for Irish contractors and subcontractors and claim no Irish office. Everything is digital, with scope agreed in writing before pricing begins." },
      { q: "How is VAT treated in the priced bill?", a: "The VAT treatment is stated in the workbook and totals are presented as your tender documents require, with VAT shown separately where that is the required presentation." },
    ],
    related: [
      { label: "Estimating services Ireland", href: "/ie/", note: "Our Ireland hub - ARM, euro and eTenders" },
      { label: "Bill of quantities Ireland", href: "/ie/bill-of-quantities/", note: "Measured ARM bills from your drawings" },
      { label: "Cost estimating services", href: "/services/cost-estimating/", note: "Budget and tender stage cost estimates" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send your tender pack for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Ireland", href: "/ie/" },
      { label: "Tender Pricing", href: "/ie/tender-pricing/" },
    ],
  },
  {
    slug: "/au/quantity-surveying-boq/",
    title: "Quantity Surveying Services Australia | Linden",
    description:
      "Quantity surveying services Australia - metric BOQs in AUD measured to ASMM and ANZSMM principles, GST excluded, with marked plans for builders.",
    eyebrow: "Australia - Quantity Surveying and BOQ",
    h1: "Quantity Surveying Services Australia",
    intro: [
      "Our quantity surveying services Australia builders and developers use at tender and budget stage measure your plans into a metric bill of quantities in Australian dollars, set out in line with ASMM and ANZSMM principles. You receive an editable Excel BOQ with marked plans, preliminaries and provisional sums kept separate, and GST outside the build cost unless shown as its own line.",
      "We are a remote estimating service. We claim no Australian office and no professional membership, and we say so plainly. What we offer is careful measuring capacity - a priced BOQ for tender, a trade takeoff for a subcontractor, or a budget check before you sign - with scope and timing agreed in writing first.",
    ],
    sections: [
      {
        heading: "Quantity surveying services Australia, measured to ASMM and ANZSMM",
        paragraphs: [
          "Australian bills are traditionally measured in line with the Australian Standard Method of Measurement, with the Australia and New Zealand Standard Method of Measurement used on many projects. We follow ASMM and ANZSMM principles where a formal BOQ is required, with trade sections in the order local builders and quantity surveyors expect and quantities in metres, square metres, cubic metres, numbers and tonnes.",
          "At feasibility stage, published cost guides can sanity check elemental rates, and we can reference a benchmark where it helps. A guide rate never replaces measuring your design. The estimate is built from your plans, with any benchmark clearly labelled as a cross check rather than the basis of the figure.",
        ],
      },
      {
        heading: "What you receive in the Australian BOQ pack",
        paragraphs: [
          "Delivery is a workbook you can reprice as quotes arrive, not a locked PDF. Sections total into a tender or contract summary, and marked plans let anyone trace a quantity back to the drawing it came from.",
        ],
        table: {
          head: ["Deliverable", "Australia format and standard"],
          rows: [
            ["Bill of quantities", "Metric units to ASMM and ANZSMM principles, priced in AUD"],
            ["Preliminaries and sums", "Preliminaries, provisional sums and prime cost items separate"],
            ["Marked plans", "Areas, lengths and counts highlighted for checking"],
            ["Trade packages", "Quantities grouped for subcontractor and supplier quotes"],
            ["Assumptions schedule", "Exclusions and plan conflicts listed, GST excluded and stated"],
          ],
        },
        callout: "Price from your own rate library or template? Send it with the plans and we will build the BOQ inside your format, so your team reprices without reformatting.",
      },
      {
        heading: "Residential and commercial measuring",
        paragraphs: [
          "Residential margins are tight and variations become client arguments, so the measure has to be right. We measure custom homes, duplexes, townhouses and renovations from architectural and engineering plans, breaking work into trade packages - slab and footings, frame, brickwork, roofing, plasterboard, joinery, tiling and painting - with areas and lengths behind each item.",
          "Commercial builders and fit out contractors use the same service at larger scale, where several submissions land in one fortnight and the in house estimator is the bottleneck. Provisional sums and prime cost items stay separate throughout, as Australian residential and commercial contracts expect.",
        ],
      },
      {
        heading: "Who this suits across Australia",
        paragraphs: [
          "Builders use us for overflow capacity, subcontractors in concreting, carpentry, bricklaying, roofing, plastering and tiling use us for a measured package before committing to a price, and developers and owner builders ask for a check measure before signing a contract or committing to a budget.",
          "Rates differ sharply between Sydney, Melbourne, Brisbane, Perth, Adelaide and regional areas, and remote work adds freight and labour issues. We build pricing from your local information, flag where a supplier quote is needed and never present another state rate as if it were yours.",
        ],
      },
      {
        heading: "What to send for an Australian BOQ",
        paragraphs: [
          "Send plans, specification and the date you need the file. On concept documentation we suggest an elemental estimate with stated limits rather than dress a guess as a measured bill, and plan conflicts are logged and returned with the BOQ.",
        ],
        bullets: [
          "Architectural plans, elevations, sections and details",
          "Structural engineering plans and footing details",
          "Specification, finishes schedule and tender conditions",
          "Soil report and site information for footings and drainage",
          "Location, deadline and contract type",
          "Your labour rates, supplier quotes or rate library",
        ],
      },
    ],
    faqs: [
      { q: "Are you a registered quantity surveying practice?", a: "No, and we do not claim to be. We are a remote estimating service providing measured BOQs and takeoffs to ASMM and ANZSMM principles. Where your project requires a registered quantity surveyor, engage one and we can provide measuring support behind them." },
      { q: "Which measurement standard do you follow?", a: "For a formal bill of quantities, ASMM and ANZSMM principles, in metric units with trade sections in the order Australian builders expect. Tell us if your documents specify a particular edition or format." },
      { q: "Is GST included in the BOQ total?", a: "No. Build costs exclude GST, which suits tender comparison. GST can be shown as a separate line for client presentation where that is required." },
      { q: "Do you measure residential projects?", a: "Yes - custom homes, duplexes, townhouses and renovations, measured into trade packages with provisional sums and prime cost items separated and marked plans included." },
      { q: "Are you based in Australia?", a: "No. We work remotely for Australian builders, subcontractors and developers and claim no Australian office. Files are digital and scope is agreed in writing before we begin." },
    ],
    related: [
      { label: "Estimating services Australia", href: "/au/", note: "Our Australia hub - AUD, metric and GST treatment" },
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "How our BOQ preparation works worldwide" },
      { label: "Cost estimating services", href: "/services/cost-estimating/", note: "Feasibility and tender stage cost estimates" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send your plans for a written scope" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Australia", href: "/au/" },
      { label: "Quantity Surveying and BOQ", href: "/au/quantity-surveying-boq/" },
    ],
  },
  {
    slug: "/tools/estimating-fee-calculator/",
    title: "Estimating Fee Calculator | Linden Estimating",
    description:
      "Estimating fee calculator - an honest scope band estimator that shows what drives an estimating fee. It is not a price and invents no fees.",
    eyebrow: "Tool - Estimating Fee Calculator",
    h1: "Estimating Fee Calculator",
    intro: [
      "Our estimating fee calculator is a scope band estimator, not a price. It asks about your drawing set - how many sheets, which disciplines, how many trades and what level of detail you need - and places the job in a scope band, so you can see what drives an estimating fee before you ask for a written quote.",
      "It deliberately shows no invented fee. An honest estimating fee depends on the actual drawings, and a calculator that printed a dollar, pound or euro figure without seeing them would be guessing. Use the band to plan, then send the drawings and we confirm the real fee in writing before any work starts.",
    ],
    sections: [
      {
        heading: "Estimating fee calculator - what the scope band means",
        paragraphs: [
          "The calculator sorts a job into a scope band based on measuring effort. A small band means a contained package - one trade, a short drawing set, quantities only. A larger band means several disciplines, many trades, a priced bill with rate build ups, or design information that needs heavy assumptions and checking. The band describes the work, not the money.",
          "That distinction is the point of the tool. Two projects with the same floor area can sit in different bands because one arrives as a clean, coordinated set and the other as partial drawings with conflicts to resolve. Seeing which inputs move your band tells you what information to gather before requesting a quote, whichever estimating provider you use.",
        ],
      },
      {
        heading: "What the calculator asks, and what you get back",
        paragraphs: [
          "Every input exists because it changes measuring time. Nothing is asked for decoration, and the output explains itself rather than hiding behind a single number. These are the inputs and outputs the tool works with.",
        ],
        table: {
          head: ["Calculator item", "Why it matters"],
          rows: [
            ["Drawing sheets and disciplines", "More sheets and consultants mean more measuring and coordination checks"],
            ["Trades or packages in scope", "Each package boundary adds measuring, interfaces and checking"],
            ["Deliverable level", "Quantities only, a priced estimate and a formal BOQ are different efforts"],
            ["Design completeness", "Partial or conflicting information adds assumptions, queries and rework"],
            ["Scope band result", "A band with reasons, plus the information that would firm it up"],
          ],
        },
        callout: "The band is a planning guide. The fee itself is only confirmed after we see the drawings, in a written quote you can accept or decline before work begins.",
      },
      {
        heading: "What moves a job into a larger scope band",
        paragraphs: [
          "Sheet count is the obvious driver, but rarely the biggest. A priced bill with labour, material and plant build ups takes longer than quantities alone. A formal bill to NRM2, ARM or ASMM and ANZSMM principles takes longer than a trade takeoff. Several alternates, unit price items or option comparisons each add a measuring pass of their own.",
          "Information quality matters just as much. Coordinated drawings with a specification measure cleanly. Missing sections, unresolved details and conflicting revisions add assumption writing, query lists and rechecking. A tight deadline can also affect what is possible, which is why the calculator asks about timing - not to promise a turnaround, but so the quote conversation starts from reality.",
        ],
      },
      {
        heading: "What this calculator will not do",
        paragraphs: [
          "It will not print a fee, a rate per sheet or a percentage of construction cost, because none of those would be honest without the drawings. It will not estimate your construction cost either - that is a cost estimating service measured from the design, not a web form. And it will not ask for payment or commit you to anything.",
          "Treat any online calculator that outputs an exact estimating fee from a few dropdowns with suspicion. Either the figure is padded to cover the worst case, or it will change once the drawings arrive. A scope band, followed by a written quote on the real set, is the straightforward route - here and anywhere else.",
        ],
      },
      {
        heading: "What to send to turn a band into a quote",
        paragraphs: [
          "Once the calculator has placed your job in a band, the drawing set is what turns that band into a confirmed fee. Send the same information the calculator asked about, in document form.",
        ],
        bullets: [
          "Drawing set in PDF with sheet index, even if still developing",
          "Specification or schedule of works, where one exists",
          "Deliverable wanted - takeoff, priced estimate or formal BOQ",
          "Trades or packages in scope, and exclusions",
          "Project country, currency and measurement standard required",
          "Bid or decision date the file is needed for",
        ],
      },
    ],
    faqs: [
      { q: "Why does the calculator not show a fee?", a: "Because a fee invented without seeing the drawings would be a guess, and guesses change. The calculator shows a scope band and what drives it. The actual fee is confirmed in a written quote after we review your drawing set." },
      { q: "What is a scope band?", a: "A description of measuring effort - how many sheets and disciplines, how many trades, what deliverable level and how complete the design information is. It helps you plan and compare, without pretending to be a price." },
      { q: "Can I use the band to budget?", a: "Yes, as a planning guide. A larger band means more estimating effort and therefore a larger fee than a smaller band, all else equal. For a budget figure you can rely on, send the drawings for a written quote." },
      { q: "Does the calculator estimate construction cost?", a: "No. It bands the estimating work itself. Construction cost comes from measuring and pricing the design, which is our cost estimating service, not a form." },
      { q: "What happens after I use the calculator?", a: "Nothing automatically. If you want a firm fee, send the drawings through the quote page with the deliverable and date you need. We reply with a written scope and fee, and work only starts if you accept it." },
    ],
    related: [
      { label: "Pricing", href: "/pricing/", note: "How our estimating fees are worked out" },
      { label: "Estimating scope planner", href: "/tools/scope-planner/", note: "Plan scope and deliverables before you enquire" },
      { label: "Estimating tools", href: "/tools/", note: "All of our free estimating tools" },
      { label: "Get a quote", href: "/get-a-quote/", note: "Send drawings for a written scope and fee" },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Tools", href: "/tools/" },
      { label: "Estimating Fee Calculator", href: "/tools/estimating-fee-calculator/" },
    ],
  },
];
