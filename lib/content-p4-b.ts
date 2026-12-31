import type { PageContent } from "./types";

export const p4bPages: PageContent[] = [
  {
    slug: "/projects/multifamily-estimating/",
    title: "Multifamily Estimating Services | Linden Estimating",
    description: "Multifamily estimating services for apartment and condo projects. Unit-by-unit takeoff, common areas and sitework measured from your drawings.",
    eyebrow: "Project types",
    h1: "Multifamily estimating services built unit by unit",
    intro: [
      "Our multifamily estimating services measure apartment, condominium and mixed-use residential projects the way they are actually built: unit types repeated floor by floor, common areas separated, and the shell, amenities and sitework kept distinct so you can see where the money sits before you commit to a bid or a budget.",
      "Send the architectural, structural and services drawings with the unit mix schedule. We return measured quantities and a priced summary you can adjust, whether you are a general contractor bidding the job, a developer testing feasibility, or a subcontractor pricing one trade across hundreds of units.",
    ],
    sections: [
      {
        heading: "What our multifamily estimating services deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Unit takeoff", "Kitchens, baths, flooring, doors and finishes counted per unit type, then multiplied by the unit schedule"],
            ["Common areas", "Corridors, lobbies, stairs, amenity and leasing spaces measured separately from the units"],
            ["Shell and structure", "Foundations, framing or concrete, envelope and roofing by building and phase"],
            ["MEP quantities", "Plumbing fixtures, HVAC equipment and electrical devices by unit and by common system"],
            ["Assumptions log", "Unit mix, alternates, allowances and exclusions stated so reviewers can audit the count"],
          ],
        },
      },
      {
        heading: "Apartment estimating that respects the unit mix",
        paragraphs: [
          "Repetition is where multifamily numbers go wrong. One miscounted bathroom fixture or door type repeats across every stack, so we measure a typical unit of each type in full, verify the count against the unit schedule, and only then apply the multiplier. Variations such as accessible units, corner units and penthouse layouts are measured as their own types, not averaged away.",
          "Floor-to-floor differences get the same treatment. Ground-floor retail or parking levels, podium decks and roof terraces rarely match the typical residential floor, and the estimate keeps them apart so a design change on one level does not quietly distort the rest.",
        ],
      },
      {
        heading: "Where multifamily budgets usually leak",
        paragraphs: [
          "Amenity spaces, corridors and back-of-house areas are easy to under-measure because they do not appear in the unit count, yet they carry real finishes, lighting and services. Balconies, windows and exterior doors multiply just like unit finishes and deserve the same careful count, including hardware and flashing where the details show them.",
          "Sitework is another quiet leak: grading, utilities, paving, landscaping and stormwater measures often sit in a separate civil set that gets priced late. We flag what the civil drawings include and what is missing, so allowances are deliberate rather than accidental.",
        ],
      },
      {
        heading: "Phasing, alternates and value options",
        paragraphs: [
          "Large multifamily jobs are often priced with alternates: a second building phase, upgraded finishes, or a parking structure variant. We structure quantities so each alternate can be added or removed without rebuilding the estimate, and unit rates stay visible for the options your client is most likely to test.",
          "If you are value-engineering, the unit-type structure shows exactly what a finish change saves per unit and across the whole project. That makes options conversations with owners and lenders concrete instead of speculative.",
        ],
      },
      {
        heading: "What to send for a multifamily estimate",
        paragraphs: [
          "A unit mix schedule alongside the drawings saves more time than anything else. Add the specifications, finish schedules, and any alternates or allowances the bid form requires, and tell us which trades you want priced and which you will handle in house.",
        ],
        bullets: [
          "Architectural, structural, MEP and civil drawing sets",
          "Unit mix schedule and finish or appliance schedules",
          "Bid form, alternates and allowance requirements",
          "Project location, so units and terminology match the market",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you price one trade across all units?",
        a: "Yes. Drywall, flooring, plumbing, electrical and other trades can be measured across every unit type and common area, so a subcontractor bid rests on a full count rather than a per-unit guess.",
      },
      {
        q: "How do you handle repeated unit types?",
        a: "We measure each unit type once in detail, check it against the schedule, then multiply. Accessible, corner and top-floor variants are treated as separate types where their layouts differ.",
      },
      {
        q: "Do you include sitework and parking?",
        a: "If the civil drawings are in the set, yes. Grading, utilities, paving and landscaping can be measured or listed as allowances where the documents are incomplete, with the basis stated.",
      },
      {
        q: "Can the estimate support a feasibility budget?",
        a: "Yes. Early multifamily budgets can be built from schematic plans with clear allowances, then tightened as drawings develop. We label what is measured and what is assumed at each stage.",
      },
      {
        q: "What format do we receive?",
        a: "An editable spreadsheet with quantities by unit type, common area and trade, plus marked-up plans and an assumptions log. Your team can adjust rates, margin and alternates directly.",
      },
    ],
    related: [
      { label: "Residential estimating", href: "/projects/residential-estimating/", note: "Single-family and low-rise residential takeoff." },
      { label: "Estimating for developers", href: "/for/developers/", note: "Budgets and bid review from the owner side." },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities when you price in house." },
      { label: "Drywall estimating", href: "/trades/drywall-estimating/", note: "Board and stud quantities across every unit." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects/residential-estimating/" },
      { label: "Multifamily estimating", href: "/projects/multifamily-estimating/" },
    ],
  },
  {
    slug: "/projects/healthcare-estimating/",
    title: "Healthcare Construction Estimating | Linden",
    description: "Healthcare construction estimating for hospitals, clinics and medical offices. Clinical, MEP and fit-out quantities measured from your drawings.",
    eyebrow: "Project types",
    h1: "Healthcare construction estimating for clinical spaces",
    intro: [
      "Our healthcare construction estimating covers hospitals, clinics, medical offices and care facilities, where the expensive scope hides in services, medical gas, shielding, casework and infection-control phasing rather than in the shell. We measure from your drawings and specifications and separate clinical areas from support and public spaces so the estimate reads the way the project will be built.",
      "Whether you are bidding a ground-up facility, a department renovation inside a working hospital, or a medical office fit-out, send the drawings and we return quantities, a priced summary and an assumptions log your team can review before the deadline.",
    ],
    sections: [
      {
        heading: "What our healthcare construction estimating deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Clinical area takeoff", "Exam, procedure, imaging and patient rooms measured by department and room type"],
            ["Medical systems", "Medical gas outlets, plumbing fixtures and HVAC quantities from the services drawings"],
            ["Shielding and specialties", "Lead shielding, imaging support steel and specialty items where details show them"],
            ["Casework and equipment", "Millwork, counters and owner versus contractor equipment split clearly"],
            ["Phasing allowances", "Temporary partitions, infection-control measures and night or weekend work flagged"],
          ],
        },
      },
      {
        heading: "Medical office estimating without the guesswork",
        paragraphs: [
          "Medical office and clinic fit-outs look simple until the services are counted. Exam rooms repeat, but each carries plumbing, power, data, lighting and casework, and small differences between room types matter. We measure by room type, verify counts against the room schedule, and keep waiting, reception and staff areas separate from clinical space.",
          "Equipment responsibility is the other classic dispute. We list what the drawings show as owner-supplied, contractor-installed or fully by the contractor, so exclusions are agreed before the bid rather than argued after it.",
        ],
      },
      {
        heading: "Renovations inside working facilities",
        paragraphs: [
          "Work inside an operating hospital or clinic carries scope that never appears on a floor plan: dust control, temporary walls, protected corridors, shutdown coordination and out-of-hours working. We surface those items as explicit lines or allowances based on your phasing notes, instead of burying them in a contingency nobody can explain.",
          "Existing conditions are treated honestly. Where drawings show demolition, patching or tie-ins to live systems, quantities reflect that work; where conditions are unknown, the assumptions log says so and suggests what to verify on a site walk.",
        ],
      },
      {
        heading: "Services-heavy scope, measured properly",
        paragraphs: [
          "Healthcare buildings are services buildings. Air handling, exhaust, plumbing, medical gas, emergency power and low-voltage systems can outweigh the architectural finishes, so MEP quantities are measured from the services drawings and equipment schedules, not scaled from floor area.",
          "Coordination gaps get flagged too. If a fixture appears on the architectural plan but not the plumbing schedule, or an outlet count differs between drawings, you get a clarification list while there is still time to ask.",
        ],
      },
      {
        heading: "What to send for a healthcare estimate",
        paragraphs: [
          "Room schedules and equipment lists are gold on healthcare work. Send them with the architectural and services sets, plus any phasing, infection-control or working-hours requirements the facility imposes.",
        ],
        bullets: [
          "Architectural, structural and MEP drawings with schedules",
          "Room data sheets, equipment lists and responsibility matrix",
          "Phasing, shutdown and infection-control requirements",
          "Bid form, alternates and allowance structure",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you estimate renovations in occupied hospitals?",
        a: "Yes. Phasing, temporary protection and out-of-hours constraints are shown as explicit items or allowances from your notes, so the price reflects working around a live facility.",
      },
      {
        q: "Can you separate owner-supplied equipment?",
        a: "Yes. Equipment is split by responsibility as the documents state it, and anything ambiguous is flagged for clarification instead of being silently included or excluded.",
      },
      {
        q: "Do you measure medical gas and shielding?",
        a: "Where the drawings and specifications show them, yes. Outlets, piping runs and shielding areas are measured from the documents provided, with assumptions noted where details are incomplete.",
      },
      {
        q: "Is a medical office fit-out too small?",
        a: "No. Clinic and medical office fit-outs are a regular part of this work, measured room by room so repeated exam rooms are counted consistently.",
      },
      {
        q: "What if the services drawings are incomplete?",
        a: "We measure what is documented, list the gaps, and agree allowances with you for the rest. The assumptions log keeps measured scope and allowances clearly apart.",
      },
    ],
    related: [
      { label: "Commercial estimating", href: "/projects/commercial-estimating/", note: "Office, retail and mixed-use commercial work." },
      { label: "MEP estimating", href: "/trades/mep-estimating/", note: "Mechanical, electrical and plumbing quantities." },
      { label: "Bid estimating support", href: "/services/bid-estimating-support/", note: "Overflow help against a bid deadline." },
      { label: "Hospitality estimating", href: "/projects/hospitality-estimating/", note: "Hotels and guest-room fit-out measured by key." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects/commercial-estimating/" },
      { label: "Healthcare estimating", href: "/projects/healthcare-estimating/" },
    ],
  },
  {
    slug: "/projects/education-estimating/",
    title: "Education Construction Estimating | Linden",
    description: "Education construction estimating for schools and campuses. Classroom, lab and public-bid quantities measured from your drawings and bid forms.",
    eyebrow: "Project types",
    h1: "Education construction estimating for schools and campuses",
    intro: [
      "Our education construction estimating supports school districts, universities, contractors and subcontractors pricing classrooms, labs, gymnasiums, cafeterias and campus buildings. We measure from the drawings and bid documents, structure quantities to match the bid form, and flag the alternates and unit prices public owners usually require.",
      "School work runs on fixed calendars and formal procurement. Send the document set and deadline, and we return an editable estimate with assumptions stated plainly, whether it is a new elementary school, a summer renovation window, or a single trade package across a campus.",
    ],
    sections: [
      {
        heading: "What our education construction estimating deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Teaching space takeoff", "Classrooms, labs and lecture spaces measured by room type with casework and services"],
            ["Assembly and support areas", "Gymnasiums, cafeterias, libraries and administration measured separately"],
            ["Site and play areas", "Grading, paving, fields, fencing and landscaping from the civil drawings"],
            ["Bid form structure", "Base bid, alternates and unit prices aligned to the owner bid form"],
            ["Summer-window phasing", "Demolition, abatement allowances and phased areas flagged for tight schedules"],
          ],
        },
      },
      {
        heading: "School estimating that matches the bid form",
        paragraphs: [
          "Public education bids are unforgiving about format. Alternates, unit prices, allowances and bid breakdowns must line up with the form or the bid risks rejection. We build the estimate around that structure from the start, so quantities roll into the right lines instead of being re-keyed the night before submission.",
          "Classroom repetition helps and hurts. Typical rooms repeat across wings, but science labs, art rooms, special education spaces and early-childhood rooms carry different casework, plumbing and power. We measure by room type and verify counts against the room schedule before multiplying.",
        ],
      },
      {
        heading: "Renovations on a school calendar",
        paragraphs: [
          "Much education work happens in a summer window or in phases around an occupied campus. Demolition quantities, temporary protection, phased handover areas and work that must happen out of hours all belong in the estimate as visible items, not as hope. We build those lines from your phasing notes and the demolition drawings.",
          "Existing conditions get honest treatment. Ceiling, flooring and wall quantities in renovation areas are measured from what the drawings show to be removed and replaced, with unknowns listed for the pre-bid walk rather than padded silently.",
        ],
      },
      {
        heading: "Campus and higher-education scope",
        paragraphs: [
          "University and college projects mix teaching space with research labs, student housing, dining and athletics, each with its own cost drivers. We keep building types and departments separate so a lab-heavy floor does not distort the classroom floors, and options can be priced per building or per phase.",
          "Site scope on campuses is rarely trivial: utilities, roadways, plazas, fields and landscaping often sit in a civil set priced last. We measure or allowance that scope explicitly so it is not discovered after the building number is set.",
        ],
      },
      {
        heading: "What to send for an education estimate",
        paragraphs: [
          "The bid form and alternates list matter as much as the drawings. Send both, plus any phasing or summer-window constraints, and tell us which trades you want covered.",
        ],
        bullets: [
          "Drawings, specifications and all addenda issued",
          "Bid form with alternates, unit prices and allowances",
          "Room schedule and casework or equipment lists",
          "Phasing, occupied-campus and schedule constraints",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you support public school bids?",
        a: "Yes. Estimates are structured to the owner bid form, including alternates and unit prices, and document gaps are flagged early enough to raise questions before the deadline.",
      },
      {
        q: "Can you price a summer renovation package?",
        a: "Yes. Demolition and replacement quantities are measured by area, with phasing and out-of-hours items shown separately so the tight window is priced deliberately.",
      },
      {
        q: "Do you measure labs and specialty rooms?",
        a: "Yes. Science, art, career-tech and special education rooms are measured as their own types, including casework, plumbing, power and specialty equipment shown on the drawings.",
      },
      {
        q: "Can you help with one trade across a campus?",
        a: "Yes. A single trade can be measured across every building in the set, which suits subcontractors bidding district-wide packages.",
      },
      {
        q: "What if addenda arrive late?",
        a: "Send them as soon as they land. We update the affected quantities and highlight what changed, so your team sees the delta instead of a silently revised total.",
      },
    ],
    related: [
      { label: "Public bid estimating", href: "/services/public-bid-estimating/", note: "Formal tender support for public owners." },
      { label: "Commercial estimating", href: "/projects/commercial-estimating/", note: "Commercial buildings measured trade by trade." },
      { label: "Bid leveling and scope gaps", href: "/services/bid-leveling-scope-gap/", note: "Compare subcontractor quotes on equal scope." },
      { label: "Healthcare estimating", href: "/projects/healthcare-estimating/", note: "Clinical spaces with services-heavy scope." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects/commercial-estimating/" },
      { label: "Education estimating", href: "/projects/education-estimating/" },
    ],
  },
  {
    slug: "/projects/hospitality-estimating/",
    title: "Hospitality Construction Estimating | Linden",
    description: "Hospitality construction estimating for hotels and resorts. Guest rooms by key, public areas and back-of-house measured from your drawings.",
    eyebrow: "Project types",
    h1: "Hospitality construction estimating, measured by the key",
    intro: [
      "Our hospitality construction estimating prices hotels, resorts and serviced apartments the way owners and brands think about them: cost per key for guest rooms, with public areas, food and beverage, meeting space and back-of-house measured separately. We work from your drawings, finish schedules and brand standards documents to build quantities you can defend in a budget meeting.",
      "New build, conversion or renovation, the pattern is the same. Repeated rooms reward careful counting, and one missed fixture multiplies across every key. Send the set and we return an editable estimate with assumptions and alternates clearly laid out.",
    ],
    sections: [
      {
        heading: "What our hospitality construction estimating deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Guest room takeoff", "Bathrooms, finishes, doors, casework and FF&E interfaces counted per room type and key"],
            ["Public areas", "Lobby, corridors, meeting and ballroom spaces measured as distinct areas"],
            ["Food and beverage", "Kitchens, bars and restaurant fit-out scope from drawings and equipment lists"],
            ["Back of house", "Laundry, housekeeping, engineering and staff areas kept separate from guest space"],
            ["Renovation phasing", "Floor-by-floor or wing-by-wing quantities for hotels staying open during work"],
          ],
        },
      },
      {
        heading: "Hotel estimating starts with the room matrix",
        paragraphs: [
          "A hotel estimate stands or falls on the room matrix. King, double-queen, suite and accessible rooms each carry different bathroom counts, casework and finishes, so we measure each type in full and multiply by the key count, checking the total against the schedule. Connecting rooms and top-floor variants are treated as their own types where they differ.",
          "Corridors, elevator lobbies and service cores repeat floor by floor too, and are measured per typical floor rather than guessed as a percentage. That structure makes brand-standard changes easy to price: change the bathroom finish once and see the effect across every key.",
        ],
      },
      {
        heading: "Public areas and amenities carry the budget risk",
        paragraphs: [
          "Lobbies, ballrooms, restaurants, spas, pools and fitness areas are one-off spaces with high finish levels, and they are where hospitality budgets drift. We measure these areas individually from the interior drawings, including millwork, stone, specialty lighting and kitchen equipment interfaces shown in the documents.",
          "Owner-supplied versus contractor-supplied scope is split explicitly. FF&E, kitchen equipment and laundry equipment often sit outside the construction contract, and the estimate states the boundary so nothing is double-counted or missed between packages.",
        ],
      },
      {
        heading: "Renovations while the hotel stays open",
        paragraphs: [
          "Property improvement plans and phased renovations price differently from new build. Work proceeds floor by floor or wing by wing, with protection, temporary services and out-of-hours items that belong in the number. We structure quantities by phase so each release of rooms can be priced and scheduled on its own.",
          "Existing conditions are measured from the demolition and survey drawings provided, with unknowns flagged. Bathroom counts, riser locations and structural surprises drive renovation cost, and the assumptions log tells your team what to verify before committing.",
        ],
      },
      {
        heading: "What to send for a hospitality estimate",
        paragraphs: [
          "The room matrix and finish schedules do more for accuracy than any other document. Send them with the drawings, brand standards excerpts and equipment lists, and note which areas stay open during the work.",
        ],
        bullets: [
          "Architectural, interior and MEP drawing sets",
          "Room matrix, finish schedules and FF&E responsibility list",
          "Brand standards or property improvement plan scope",
          "Phasing plan for renovations in an operating hotel",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you report cost per key?",
        a: "Quantities are structured by room type and key count, so your team can derive per-key figures for rooms and keep public areas separate, which is how owners usually review the budget.",
      },
      {
        q: "Can you price a property improvement plan?",
        a: "Yes. PIP scope is measured room by room and area by area from the documents, with phasing by floor or wing where the hotel remains open.",
      },
      {
        q: "How is FF&E handled?",
        a: "FF&E and equipment are split by responsibility as the documents state. Interfaces such as power, plumbing and blocking for owner-supplied items are included where shown.",
      },
      {
        q: "Do you cover resorts and amenities?",
        a: "Yes. Pools, spas, restaurants, meeting space and back-of-house areas are measured as distinct areas alongside the guest rooms.",
      },
      {
        q: "Can alternates be priced separately?",
        a: "Yes. Finish upgrades, amenity options and phase variants are structured as alternates that can be added or removed without rebuilding the estimate.",
      },
    ],
    related: [
      { label: "Commercial estimating", href: "/projects/commercial-estimating/", note: "Office and retail measured trade by trade." },
      { label: "Multifamily estimating", href: "/projects/multifamily-estimating/", note: "Repeated units measured like repeated keys." },
      { label: "Estimating for developers", href: "/for/developers/", note: "Owner-side budgets and bid review." },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities when you price in house." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Projects", href: "/projects/commercial-estimating/" },
      { label: "Hospitality estimating", href: "/projects/hospitality-estimating/" },
    ],
  },
  {
    slug: "/for/developers/",
    title: "Estimating for Developers | Linden Estimating",
    description: "Estimating for developers: preconstruction budgets, independent owner estimates and bid review. Measured quantities and clear assumptions, in writing.",
    eyebrow: "Who we help",
    h1: "Estimating for developers, from feasibility to bid day",
    intro: [
      "Our estimating for developers gives owners an independent set of numbers before they commit capital: preconstruction budgets from early drawings, cost checks as design develops, and a structured review of contractor bids when pricing comes in. You get measured quantities, stated assumptions and options priced clearly enough to take into a lender or investment meeting.",
      "We work remotely for developers across the United States, United Kingdom, Canada, Australia and Ireland, on residential, mixed-use, commercial and hospitality schemes. Scope and format are agreed in writing first, so you know what the deliverable will and will not cover.",
    ],
    sections: [
      {
        heading: "What estimating for developers deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Feasibility budget", "Early cost plan from concept or schematic drawings with allowances labelled"],
            ["Design-stage cost check", "Updated quantities at each design milestone with movement explained"],
            ["Independent owner estimate", "A neutral measured estimate to compare against contractor pricing"],
            ["Bid review pack", "Bid leveling, scope gaps, exclusions and alternates compared like for like"],
            ["Options pricing", "Value options and alternates priced so decisions carry real numbers"],
          ],
        },
      },
      {
        heading: "Preconstruction estimating for developers who need a straight answer",
        paragraphs: [
          "Early budgets fail when allowances hide inside a single lump sum. We build preconstruction estimates element by element - substructure, frame, envelope, services, finishes, external works - with measured items separated from allowances, so you can see which parts of the number are solid and which will move as design firms up.",
          "As drawings develop, the estimate is updated rather than replaced. Movement between stages is explained line by line: what changed because the design changed, what changed because quantities firmed up, and what is still an allowance waiting on a decision.",
        ],
      },
      {
        heading: "An independent estimate before you sign",
        paragraphs: [
          "An independent estimate for owners is not about catching a contractor out. It is about negotiating from knowledge: knowing which packages look light, which exclusions will return as change orders, and where an alternate is priced oddly compared with the base scope it replaces.",
          "We measure from the same documents the bidders priced, then compare. Differences are reported as scope, quantity or rate issues, so your conversation with the preferred bidder is specific instead of a general request for a discount.",
        ],
      },
      {
        heading: "Owner bid review without the spreadsheet fog",
        paragraphs: [
          "Bid day produces numbers that look comparable and often are not. Our owner bid review levels the bids onto common scope: exclusions normalised, allowances aligned, alternates separated and unit prices compared. The result is a short, readable pack showing who is actually cheapest on the same scope and where each bid carries risk.",
          "That pack also protects the project after award. Scope gaps found during review become clarifications before contract, not disputes during construction when leverage has shifted.",
        ],
      },
      {
        heading: "What to send for a developer estimate",
        paragraphs: [
          "Tell us the decision the number has to support - land purchase, lender submission, design sign-off or bid award - and send the drawings at whatever stage they have reached. Early and incomplete is fine, as long as we label it honestly.",
        ],
        bullets: [
          "Drawings at current stage, plus specifications if available",
          "Site information, surveys and any planning conditions",
          "Contractor bids and breakdowns for review work",
          "The decision date, so the format fits the meeting",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you estimate from concept drawings?",
        a: "Yes. Feasibility budgets are built from concept or schematic information with allowances clearly labelled, then tightened at each design stage as quantities become measurable.",
      },
      {
        q: "Do you review contractor bids for owners?",
        a: "Yes. Bids are leveled onto common scope with exclusions, allowances and alternates compared, and gaps reported before you award.",
      },
      {
        q: "Will you attend lender or investor meetings?",
        a: "The deliverable is a written pack designed to be presented by your team. Assumptions and allowances are stated so questions in the room can be answered from the document.",
      },
      {
        q: "Can you price value-engineering options?",
        a: "Yes. Options are priced against the base estimate so savings and knock-on effects are visible before you instruct a design change.",
      },
      {
        q: "Do you work for developers outside the US?",
        a: "Yes. Work is structured for the project market, including units, currency basis and terminology for the UK, Ireland, Canada and Australia as well as the US.",
      },
    ],
    related: [
      { label: "Preliminary budget estimates", href: "/services/preliminary-budget-estimates/", note: "Early budgets from incomplete drawings." },
      { label: "Bid leveling and scope gaps", href: "/services/bid-leveling-scope-gap/", note: "Compare bids on equal scope." },
      { label: "Multifamily estimating", href: "/projects/multifamily-estimating/", note: "Apartment schemes measured unit by unit." },
      { label: "For architects", href: "/for/architects/", note: "Cost checks during design development." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/preliminary-budget-estimates/" },
      { label: "For developers", href: "/for/developers/" },
    ],
  },
  {
    slug: "/for/restoration-contractors/",
    title: "Restoration Estimating Services | Linden",
    description: "Restoration estimating services for fire, water and storm damage contractors. Room-by-room scopes, quantities and priced summaries from your documents.",
    eyebrow: "Who we help",
    h1: "Restoration estimating services for damage repair work",
    intro: [
      "Our restoration estimating services help restoration contractors price fire, water, storm and impact damage repairs room by room, so the scope you submit matches the damage you documented. We build quantities from your sketches, photos, moisture readings and scope notes, and return an editable estimate with inclusions and exclusions stated plainly.",
      "Restoration work rarely comes with a tidy drawing set. That is fine. Send what the job actually produced - field notes, room measurements, photos and any adjuster scope you are responding to - and we structure it into a priced pack your team can review, adjust and send.",
    ],
    sections: [
      {
        heading: "What our restoration estimating services deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Room-by-room scope", "Demolition, drying, repair and finishes listed per room and area"],
            ["Measured quantities", "Flooring, drywall, paint, trim and fixtures counted from your measurements"],
            ["Priced summary", "Line items with units and quantities in an editable spreadsheet"],
            ["Supplement support", "Missed or additional items documented against the original scope"],
            ["Assumptions log", "Hidden-damage allowances and exclusions stated before work starts"],
          ],
        },
      },
      {
        heading: "Restoration estimating from field documents, not drawings",
        paragraphs: [
          "Most restoration estimates start as a walkthrough, not a plan set. Room dimensions, ceiling heights, affected materials and photos are the real source documents, so we build the takeoff from those and keep every quantity traceable to a room. If a wall is half affected, the quantity says so instead of rounding to a whole room.",
          "Mitigation and rebuild scope are kept apart. Drying, demolition and containment belong to one phase; drywall, flooring, paint and fixtures to another. Separating them keeps invoices, supplements and client conversations clean.",
        ],
      },
      {
        heading: "Supplements and scope disagreements",
        paragraphs: [
          "Additional damage found after tear-out is normal in restoration. We document supplement items against the original scope with quantities and photos referenced, so the additional work reads as a measured continuation rather than a new argument. Items an adjuster scope omitted can be listed the same way, with the basis stated.",
          "We do not invent damage or inflate quantities to win a negotiation. The pack shows what your documents support, which is what makes it useful when the other side pushes back.",
        ],
      },
      {
        heading: "Overflow help when storm season hits",
        paragraphs: [
          "Restoration volume arrives in waves. When a storm or freeze event fills the board, estimating becomes the bottleneck while crews wait on approvals. Overflow support lets your team keep scoping jobs in the field while the paperwork is built in parallel, with format and pricing basis agreed up front.",
          "For Xactimate-based workflows, see our dedicated page on that route. The same room-by-room discipline applies whichever format your clients and carriers expect.",
        ],
      },
      {
        heading: "What to send for a restoration estimate",
        paragraphs: [
          "Good field notes beat perfect drawings. Room measurements, photos and a clear note of what is damaged, what is being dried and what is being replaced give us everything needed to measure.",
        ],
        bullets: [
          "Room sketches or measurements with ceiling heights",
          "Photos of affected areas and materials",
          "Moisture readings, drying logs and mitigation scope",
          "Adjuster or client scope you are responding to, if any",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you estimate without drawings?",
        a: "Yes. Most restoration work is measured from room dimensions, photos and scope notes. Quantities stay traceable to each room so the estimate can be checked against the property.",
      },
      {
        q: "Do you help with supplements?",
        a: "Yes. Additional or omitted items are documented against the original scope with quantities, so supplements read as measured additions rather than disputes.",
      },
      {
        q: "Can you match our pricing format?",
        a: "Send your template or pricing basis and the estimate is structured to it, in an editable spreadsheet your team can adjust before sending.",
      },
      {
        q: "Do you work in Xactimate for restoration contractors?",
        a: "That route has its own page covering deliverable formats and checking. The underlying room-by-room scope discipline is the same either way.",
      },
      {
        q: "What about hidden damage?",
        a: "Unknowns are listed as allowances or exclusions in the assumptions log, with notes on what to verify once tear-out exposes the structure.",
      },
    ],
    related: [
      { label: "Xactimate estimating services", href: "/software/xactimate-estimating/", note: "The software-format route for restoration scopes." },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities for repair and rebuild work." },
      { label: "For subcontractors", href: "/for/subcontractors/", note: "Overflow estimating without another hire." },
      { label: "Material takeoff", href: "/services/material-takeoff/", note: "Material lists for rebuild packages." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/quantity-takeoff/" },
      { label: "For restoration contractors", href: "/for/restoration-contractors/" },
    ],
  },
  {
    slug: "/services/quantity-surveying-support/",
    title: "Quantity Surveying Support Services | Linden",
    description: "Quantity surveying support services: remote measurement, bills of quantities and cost-plan support for QS teams. Measured work, clearly documented.",
    eyebrow: "Services",
    h1: "Quantity surveying support services for busy QS teams",
    intro: [
      "Our quantity surveying support services provide remote measurement and documentation help to quantity surveying practices, contractors and developers whose workload has outgrown their team. We measure bills of quantities, build cost-plan quantities and check tender documents from your drawings, working to the measurement rules and templates you specify.",
      "To be clear about what this is: it is estimating and measurement support, delivered remotely under your direction. It does not replace your own professional judgement, sign-off or client relationship, and we make no claim to chartered or registered status. Your team reviews, approves and issues; we do the measuring legwork.",
    ],
    sections: [
      {
        heading: "What our quantity surveying support services deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Measured bills", "Quantities measured to your stated rules, in your bill template"],
            ["Cost-plan quantities", "Elemental quantities for early cost plans and option appraisals"],
            ["Tender document checks", "Drawing and bill consistency checks with queries listed"],
            ["Re-measurement support", "Variation and final-account measurement from revised drawings"],
            ["Takeoff overflow", "Trade packages measured to free your team for client work"],
          ],
        },
      },
      {
        heading: "Remote quantity surveying support, on your templates",
        paragraphs: [
          "Support only helps if the output drops into your workflow. We work in your bill format, your description style and your measurement conventions, whether that is NRM2 in the UK, ARM in Ireland, ASMM or ANZSMM in Australia, or a contractor house style elsewhere. Tell us the rules once and the measuring follows them.",
          "Descriptions are written to be priced without argument: material, size, location and fixing stated where the drawings support it, and queries raised where they do not. A bill that generates tender queries costs more than it saves.",
        ],
      },
      {
        heading: "Where support earns its keep",
        paragraphs: [
          "Peak tender periods, a large bill landing on a small team, re-measurement piling up behind live projects - those are the moments remote support pays. Packages can be split by trade or building so your team keeps the judgement-heavy sections and we take the measurable volume.",
          "Cost-plan work benefits too. Elemental quantities for options and feasibility studies are measured consistently across options, so comparisons reflect design differences rather than measuring differences.",
        ],
      },
      {
        heading: "Checking, queries and document discipline",
        paragraphs: [
          "Measurement is also a document check. Conflicts between drawings, missing details, schedules that disagree with plans - these surface while measuring, and we return them as a query list with the bill instead of silently assuming an answer.",
          "Revisions are handled the same way. When drawings change, affected quantities are updated and the movement highlighted, so your team can report the cost effect without re-measuring the whole job.",
        ],
      },
      {
        heading: "What to send to start support work",
        paragraphs: [
          "Your template and measurement rules matter more than anything else. Send those with the drawings and tell us the deadline and the sections you want covered.",
        ],
        bullets: [
          "Drawings, specifications and schedules for the package",
          "Your bill template, description style and measurement rules",
          "Deadline and the sections or trades to cover",
          "Any house conventions for allowances and provisional sums",
        ],
      },
    ],
    faqs: [
      {
        q: "Are you chartered quantity surveyors?",
        a: "No claim of chartered or registered status is made. This is remote measurement and estimating support delivered under your direction; your team retains professional responsibility, review and sign-off.",
      },
      {
        q: "Which measurement rules do you work to?",
        a: "The rules you specify for the job, such as NRM2, ARM, ASMM or ANZSMM, or your own house template and conventions. The basis is agreed before measuring starts.",
      },
      {
        q: "Can you work inside our bill template?",
        a: "Yes. Output is delivered in your format and description style so it drops into your tender documents without rework.",
      },
      {
        q: "Do you handle re-measurement and variations?",
        a: "Yes. Variation and final-account measurement from revised drawings is a regular support task, with movement from the original quantities highlighted.",
      },
      {
        q: "How is confidential client work handled?",
        a: "Documents are used only for your job and the deliverable goes back to you. Scope, format and timing are agreed in writing before work starts.",
      },
    ],
    related: [
      { label: "Bill of quantities services", href: "/services/bill-of-quantities/", note: "Measured bills structured for tender pricing." },
      { label: "UK bill of quantities", href: "/uk/bill-of-quantities/", note: "NRM2 bills for UK tender teams." },
      { label: "Australia QS and BOQ", href: "/au/quantity-surveying-boq/", note: "ASMM and ANZSMM measurement support." },
      { label: "Tender pricing services", href: "/services/tender-pricing/", note: "Pricing measured items against the drawings." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/bill-of-quantities/" },
      { label: "Quantity surveying support", href: "/services/quantity-surveying-support/" },
    ],
  },
  {
    slug: "/services/bim-quantity-takeoff/",
    title: "BIM Quantity Takeoff Services | Linden",
    description: "BIM quantity takeoff services from your building model. Model quantities checked against drawings, gaps flagged, editable takeoff delivered.",
    eyebrow: "Services",
    h1: "BIM quantity takeoff services, checked against the drawings",
    intro: [
      "Our BIM quantity takeoff services extract and organise quantities from your building model, then check them against the drawings and schedules before anything reaches your estimate. A model is only as good as its modelling discipline, so the checking step is where the value sits: duplicates, missing elements and placeholder objects are found before they become priced errors.",
      "Send the model in the format your team already uses, plus the drawing set it was issued with. We return an editable takeoff structured by element and trade, with a short report on what the model did not contain and what was measured from drawings instead.",
    ],
    sections: [
      {
        heading: "What our BIM quantity takeoff services deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Model quantity extract", "Element quantities organised by type, level and trade in a spreadsheet"],
            ["Drawing cross-check", "Model counts compared with plans, sections and schedules"],
            ["Gap report", "Missing, duplicated or placeholder elements listed with locations"],
            ["Drawing-measured items", "Scope absent from the model measured from drawings and labelled"],
            ["BIM cost estimating basis", "Quantities structured so rates can be applied element by element"],
          ],
        },
      },
      {
        heading: "Revit takeoff services and other model sources",
        paragraphs: [
          "Most models we receive come from Revit-based workflows, and Revit takeoff services follow the same discipline whatever the source: agree which element categories are in scope, extract quantities by type and level, and reconcile against schedules before pricing. If your model lives in another authoring tool, send an export your team trusts and the same checking applies.",
          "Classification matters. Quantities mapped to your cost structure - CSI divisions, NRM elements or your house codes - drop straight into estimating, while unmapped dumps of element data just move the sorting work onto your desk.",
        ],
      },
      {
        heading: "What models usually get wrong",
        paragraphs: [
          "Models understate scope in predictable places: connections, fixings, reinforcement laps, waste, temporary works and anything modelled as a generic placeholder. They overstate where elements overlap, where design options were left in the file, or where a family was placed twice. Our gap report lists these findings with locations so your modelling team can fix the source, not just the spreadsheet.",
          "Finishes are a common trap. A wall modelled to a level may carry no finish layers, and floors may stop at structural slab. Where finishes are not modelled, we measure them from room data and drawings and label the source, rather than reporting a confident zero.",
        ],
      },
      {
        heading: "BIM cost estimating that survives design change",
        paragraphs: [
          "When the model updates, quantities should update with a trail. We re-extract and report movement by element, so cost change between design stages is explained rather than discovered. That makes BIM cost estimating a running control tool instead of a one-off snapshot.",
          "For early-stage models, quantities are labelled by reliability: measured from modelled elements, derived from areas, or allowance. Your budget then shows its own confidence level, which is what decision-makers actually need.",
        ],
      },
      {
        heading: "What to send for a model takeoff",
        paragraphs: [
          "The model plus its issued drawings is the right pair. Add the schedules, the cost structure you want quantities mapped to, and a note of which trades or elements are in scope.",
        ],
        bullets: [
          "Building model in your usual export format",
          "Issued drawings and schedules matching the model version",
          "Cost structure or classification to map quantities to",
          "Scope note: elements, trades and levels to include",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you just export quantities from the model?",
        a: "No. Extraction is followed by a drawing and schedule cross-check, and gaps, duplicates and placeholders are reported. Unchecked model output is how confident errors reach estimates.",
      },
      {
        q: "Which model formats can you work from?",
        a: "Send the export your team already relies on, commonly from Revit-based workflows. The checking method is the same: extract, reconcile, report gaps, measure missing scope from drawings.",
      },
      {
        q: "What about scope that is not modelled?",
        a: "It is measured from drawings and room data and labelled as such, so modelled and drawing-measured quantities are never silently mixed.",
      },
      {
        q: "Can quantities map to our cost codes?",
        a: "Yes. Provide your classification or cost structure and quantities are organised to it by element, level and trade.",
      },
      {
        q: "How are model revisions handled?",
        a: "Re-extraction with a movement report by element, so cost change between versions is explained line by line.",
      },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Drawing-based takeoff when there is no model." },
      { label: "AI takeoff checking", href: "/software/ai-takeoff-checking/", note: "Human checking of automated takeoff output." },
      { label: "Cost estimating services", href: "/services/cost-estimating/", note: "Rates applied to measured quantities." },
      { label: "For architects", href: "/for/architects/", note: "Cost checks as the design develops." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/quantity-takeoff/" },
      { label: "BIM quantity takeoff", href: "/services/bim-quantity-takeoff/" },
    ],
  },
  {
    slug: "/software/bluebeam-takeoff-services/",
    title: "Bluebeam Takeoff Services | Linden Estimating",
    description: "Bluebeam takeoff services: marked-up drawing PDFs and editable quantity spreadsheets, checked sheet by sheet. Independent estimating support.",
    eyebrow: "Software workflows",
    h1: "Bluebeam takeoff services with an audit trail",
    intro: [
      "Our Bluebeam takeoff services are for teams whose estimating workflow is built around marked-up PDF drawings. We measure areas, lengths and counts on your drawing set, mark up each sheet to show exactly what was measured, and return the marked PDFs alongside an editable quantity spreadsheet your estimators can check line by line.",
      "The value is the audit trail. Every quantity traces to a visible markup on a named sheet, so a reviewer can open the drawing, see the measurement, and agree or challenge it in minutes instead of re-measuring from scratch.",
    ],
    sections: [
      {
        heading: "What our Bluebeam takeoff services deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Marked-up drawing PDFs", "Each sheet marked to show measured areas, lengths and counts"],
            ["Quantity spreadsheet", "Editable takeoff by trade, area and sheet reference"],
            ["Markup summary", "Measurement list exported and reconciled to the spreadsheet totals"],
            ["Assumptions log", "Inclusions, exclusions and drawing gaps stated in plain language"],
            ["Clarification list", "Conflicts and missing details flagged before your deadline"],
          ],
        },
      },
      {
        heading: "Scale checks and schedule reconciliation",
        paragraphs: [
          "Measuring follows a set sequence: calibrate each sheet against a stated dimension, measure trade by trade, then reconcile the markup summary against the spreadsheet so totals agree in both places. A second pass checks counts against schedules and typical details, because a door count that disagrees with the door schedule is a finding, not a rounding issue.",
          "Colour and labelling conventions are agreed with you at the start - one colour per trade or per measurement type, labels that carry the item name - so your team reads the markups without a legend hunt. If you already have a house convention, we follow yours.",
        ],
      },
      {
        heading: "Bluebeam estimating services for bid overflow",
        paragraphs: [
          "When bid invitations stack up, the markup-based workflow suits overflow well: your team sends the drawing set and scope split, we measure the agreed trades, and the marked sheets come back ready for your estimator to price and review. Nothing about your process has to change to absorb the extra capacity.",
          "Revisions are handled by re-marking the affected sheets and highlighting quantity movement, so an addendum does not force a full re-measure or leave stale markups in the set.",
        ],
      },
      {
        heading: "Scope boundaries and trademark note",
        paragraphs: [
          "This is measuring and markup work delivered as files: marked PDFs, a spreadsheet and written assumptions. It is not software training, implementation or support, and it does not include advice on the software itself. A note on names: Bluebeam is a trademark of its owner. We use the name only to describe the workflow and file formats you have asked us to work to. Linden Estimating is not a partner, reseller or endorsee of the software vendor, and nothing on this page implies endorsement, sponsorship, certification or a licence granted by the vendor. Any native-file deliverable and the licensing arrangements for it are agreed with you in writing before work starts.",
        ],
      },
      {
        heading: "What to send for a markup takeoff",
        paragraphs: [
          "A complete drawing set with sheet list, the trades to cover, and your markup colour convention if you have one. Tell us the deadline and whether quantities should be grouped by trade, area or bid-form section.",
        ],
        bullets: [
          "Drawing PDFs with specifications and addenda",
          "Trades and areas in scope, and exclusions",
          "Markup colours and labelling convention, if any",
          "Spreadsheet grouping: trade, area or bid form",
        ],
      },
    ],
    faqs: [
      {
        q: "What files do we receive?",
        a: "Marked-up drawing PDFs showing every measurement, an editable quantity spreadsheet reconciled to those markups, an assumptions log and a clarification list.",
      },
      {
        q: "Can you follow our markup colours?",
        a: "Yes. Send your convention and markups follow it. If you do not have one, we agree a simple trade-by-trade scheme before measuring.",
      },
      {
        q: "How are quantities checked?",
        a: "Sheet calibration is verified, markup totals are reconciled to the spreadsheet, and counts are compared with schedules. Disagreements are flagged, not averaged away.",
      },
      {
        q: "Are you affiliated with the software vendor?",
        a: "No. The name is used only to describe the workflow you asked for. There is no partnership, endorsement, sponsorship, certification or vendor licence implication.",
      },
      {
        q: "Can you handle addenda and revisions?",
        a: "Yes. Affected sheets are re-marked and quantity movement is highlighted so your team sees what changed.",
      },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Takeoff in whatever format your team prices from." },
      { label: "PlanSwift takeoff services", href: "/software/planswift-takeoff-services/", note: "The same discipline in a different workflow." },
      { label: "STACK takeoff services", href: "/software/stack-takeoff-services/", note: "Shared takeoff lists, checked the same way." },
      { label: "Bid estimating support", href: "/services/bid-estimating-support/", note: "Overflow help against a bid deadline." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/quantity-takeoff/" },
      { label: "Bluebeam takeoff services", href: "/software/bluebeam-takeoff-services/" },
    ],
  },
  {
    slug: "/software/planswift-takeoff-services/",
    title: "PlanSwift Takeoff Services | Linden Estimating",
    description: "PlanSwift takeoff services: measured areas, lengths and counts returned as marked plans and an editable spreadsheet, checked against schedules.",
    eyebrow: "Software workflows",
    h1: "PlanSwift takeoff services, measured and reconciled",
    intro: [
      "Our PlanSwift takeoff services suit contractors whose estimating starts from on-screen measurement of plans: areas for flooring and roofing, lengths for walls, pipe and trim, and counts for fixtures, doors and devices. We measure your drawing set and return marked plans with an editable quantity spreadsheet grouped the way your team prices.",
      "Grouped quantities are only useful if the grouping is right. Items are organised by trade, area or assembly as agreed, with waste and rounding shown as separate visible lines rather than hidden inside the measured quantity.",
    ],
    sections: [
      {
        heading: "What our PlanSwift takeoff services deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Marked plans", "Measured areas, lengths and counts shown on the drawing sheets"],
            ["Quantity spreadsheet", "Editable takeoff grouped by trade, area or assembly"],
            ["Assembly breakdowns", "Component quantities listed where an assembly was used"],
            ["Waste and rounding lines", "Allowances shown separately from net measured quantities"],
            ["Assumptions log", "Scale checks, exclusions and drawing gaps documented"],
          ],
        },
      },
      {
        heading: "Room-by-room checks before delivery",
        paragraphs: [
          "Each sheet is scale-checked against a known dimension before measuring, because a mis-scaled plan quietly corrupts every area on it. Measurements are then built item by item, and totals are reconciled between the marked plans and the spreadsheet before delivery.",
          "Counts get a schedule check: doors against the door schedule, fixtures against the plumbing schedule, devices against the electrical drawings. Where the plan and schedule disagree, you get a flagged query with both numbers, not a silent choice.",
        ],
      },
      {
        heading: "PlanSwift estimating services for trade contractors",
        paragraphs: [
          "Trade contractors feel takeoff errors twice - once in the bid and once in material orders. Flooring areas by room and material, drywall by wall type, roofing by plane and pitch: quantities structured at that level serve both pricing and ordering, and the marked plans show a supplier or foreman exactly what was counted.",
          "Overflow works the same way. Send the set and the scope split during a busy bid week, and measured quantities come back in your grouping, ready to price.",
        ],
      },
      {
        heading: "What we deliver, and what we do not",
        paragraphs: [
          "Deliverables are files: marked plans, an editable spreadsheet and written assumptions. This is not software training, setup or support. A note on names: PlanSwift is a trademark of its owner. We use the name only to describe the workflow and file formats you have asked us to work to. Linden Estimating is not a partner, reseller or endorsee of the software vendor, and nothing on this page implies endorsement, sponsorship, certification or a licence granted by the vendor. Any native-file deliverable and the licensing arrangements for it are agreed with you in writing before work starts.",
        ],
      },
      {
        heading: "What to send for a plan takeoff",
        paragraphs: [
          "Drawing set with specifications, the items or trades to measure, and how you want quantities grouped. Note any waste percentages or rounding rules your team applies so they appear as agreed lines.",
        ],
        bullets: [
          "Plans and specifications, plus addenda",
          "Items, trades and areas in scope",
          "Grouping preference: trade, area or assembly",
          "Waste, rounding and unit conventions you use",
        ],
      },
    ],
    faqs: [
      {
        q: "What files do we receive?",
        a: "Marked plans showing the measurements, an editable spreadsheet grouped as agreed, assembly breakdowns where used, and an assumptions log.",
      },
      {
        q: "Is waste included in quantities?",
        a: "Net measured quantities are reported first, with waste and rounding as separate visible lines using percentages you approve. Nothing is buried.",
      },
      {
        q: "How do you check scale?",
        a: "Every sheet is verified against a stated dimension before measuring, and the check is noted in the assumptions log.",
      },
      {
        q: "Are you affiliated with the software vendor?",
        a: "No. The name describes the workflow you asked for only. No partnership, endorsement, sponsorship, certification or vendor licence is implied.",
      },
      {
        q: "Can quantities be grouped by assembly?",
        a: "Yes, with component quantities listed underneath, so pricing and material ordering both work from the same takeoff.",
      },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities in your preferred format." },
      { label: "Bluebeam takeoff services", href: "/software/bluebeam-takeoff-services/", note: "Markup-based takeoff with an audit trail." },
      { label: "Material takeoff", href: "/services/material-takeoff/", note: "Material lists built from measured quantities." },
      { label: "For subcontractors", href: "/for/subcontractors/", note: "Overflow takeoff for trade contractors." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/quantity-takeoff/" },
      { label: "PlanSwift takeoff services", href: "/software/planswift-takeoff-services/" },
    ],
  },
  {
    slug: "/software/xactimate-estimating/",
    title: "Xactimate Estimating Services | Linden",
    description: "Xactimate estimating services for restoration scopes: room-by-room line items and summaries built from your field documents and checked before delivery.",
    eyebrow: "Software workflows",
    h1: "Xactimate estimating services for restoration scopes",
    intro: [
      "Our Xactimate estimating services build room-by-room restoration scopes in the format carriers and clients expect, from the field documents your team already collects: room measurements, photos, moisture readings and scope notes. You receive a structured line-item estimate and summary your team can review, adjust and submit.",
      "Restoration estimating lives on detail. Demolition, drying, repair and finishes are separated by room and phase, quantities trace to measurements, and anything the documents do not support is flagged rather than padded. That discipline is what makes a scope defensible when it is reviewed.",
    ],
    sections: [
      {
        heading: "What our Xactimate estimating services deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Line-item estimate", "Room-by-room items with quantities, units and pricing basis as agreed"],
            ["Estimate summary", "Totals by room, phase and category for quick review"],
            ["Scope notes", "Damage basis, inclusions and exclusions written per area"],
            ["Supplement pack", "Additional items documented against the original scope"],
            ["Photo reference list", "Estimate areas tied back to your field photos and notes"],
          ],
        },
      },
      {
        heading: "Reconciling lists, plans and spreadsheet",
        paragraphs: [
          "Rooms are built one at a time from measurements, then cross-checked: wall areas against room dimensions and ceiling height, flooring against room area, paint against the surfaces actually affected. Category totals are reviewed for items that appear twice or phases that overlap, a common source of scope disputes.",
          "Where an existing carrier or client scope is being answered, line items are compared against it and differences listed with reasons - quantity, missing item or phase - so negotiation starts from specifics.",
        ],
      },
      {
        heading: "Xactimate takeoff services and USA restoration work",
        paragraphs: [
          "For Xactimate estimating USA contractors handle daily - water, fire and storm losses across houses and commercial units - the same room-by-room method applies at any scale, from a single bathroom leak to a multi-unit fire. Overflow support during storm surges keeps scopes moving while your team stays in the field.",
          "Pricing basis is agreed with you before work starts, including how depreciation, tax and overhead lines should be presented for the client or carrier receiving the estimate. We structure the file; commercial decisions stay yours.",
        ],
      },
      {
        heading: "Deliverable boundaries and trademark note",
        paragraphs: [
          "Deliverables are estimate files and summaries built from your documents. This is not software training, certification or carrier representation, and we do not negotiate claims on your behalf. A note on names: Xactimate is a trademark of its owner. We use the name only to describe the workflow and file formats you have asked us to work to. Linden Estimating is not a partner, reseller or endorsee of the software vendor, and nothing on this page implies endorsement, sponsorship, certification or a licence granted by the vendor. Any native-file deliverable and the licensing arrangements for it are agreed with you in writing before work starts.",
        ],
      },
      {
        heading: "What to send for a restoration scope",
        paragraphs: [
          "Room measurements and photos do the heavy lifting. Add moisture or drying records, the scope you are answering if there is one, and your preferred presentation for tax and overhead lines.",
        ],
        bullets: [
          "Room sketches or measurements with ceiling heights",
          "Photos, moisture readings and mitigation records",
          "Existing carrier or client scope, if responding to one",
          "Pricing and presentation basis to follow",
        ],
      },
    ],
    faqs: [
      {
        q: "What files do we receive?",
        a: "A structured line-item estimate, a summary by room and phase, scope notes and, where needed, a supplement pack. Exact file format is agreed in writing before work starts.",
      },
      {
        q: "Can you work from field notes without drawings?",
        a: "Yes. Room measurements, photos and scope notes are the normal source documents for restoration estimating.",
      },
      {
        q: "Do you negotiate with carriers?",
        a: "No. We build and document the estimate from your evidence. Negotiation and representation remain with your team.",
      },
      {
        q: "Are you affiliated with the software vendor?",
        a: "No. The name is used only to describe the format you requested. No partnership, endorsement, sponsorship, certification or vendor licence is implied.",
      },
      {
        q: "Can you help during storm surges?",
        a: "Yes. Overflow scope-writing support is structured so your field team keeps documenting losses while estimates are built in parallel.",
      },
    ],
    related: [
      { label: "Restoration estimating services", href: "/for/restoration-contractors/", note: "Room-by-room scopes for damage repair." },
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Measured quantities for rebuild work." },
      { label: "For subcontractors", href: "/for/subcontractors/", note: "Overflow estimating support." },
      { label: "Material takeoff", href: "/services/material-takeoff/", note: "Rebuild material lists from quantities." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "For restoration contractors", href: "/for/restoration-contractors/" },
      { label: "Xactimate estimating", href: "/software/xactimate-estimating/" },
    ],
  },
  {
    slug: "/software/stack-takeoff-services/",
    title: "STACK Takeoff Services | Linden Estimating",
    description: "STACK takeoff services: measured quantities and marked plans returned in editable formats, checked against drawings and schedules before delivery.",
    eyebrow: "Software workflows",
    h1: "STACK takeoff services with quantities you can audit",
    intro: [
      "Our STACK takeoff services are for teams who organise takeoff as shared measurement lists against drawing sets. We measure areas, lengths and counts from your plans, organise quantities by trade and area, and return marked plans plus an editable spreadsheet that reconciles to them, so anyone on your team can audit a number back to the sheet it came from.",
      "Shared lists only help if the structure is clean. Item names, units and groupings follow your conventions, agreed before measuring starts, so quantities land in your estimating process without a renaming exercise.",
    ],
    sections: [
      {
        heading: "What our STACK takeoff services deliver",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Marked plans", "Measurements shown on sheets, labelled by item"],
            ["Quantity spreadsheet", "Editable takeoff by trade, area and item with units"],
            ["Item list export", "Measurement list reconciled to spreadsheet totals"],
            ["Assumptions log", "Scale checks, inclusions, exclusions and gaps"],
            ["Revision update", "Changed quantities highlighted when drawings are reissued"],
          ],
        },
      },
      {
        heading: "Sampling, re-measuring and classifying errors",
        paragraphs: [
          "Sheets are scale-checked first, then measured item by item under your naming and unit conventions. Before delivery, list totals are reconciled to the spreadsheet and counts are compared with schedules - doors, fixtures, equipment - with disagreements flagged as queries.",
          "That reconciliation step is the difference between a takeoff and a pile of measurements. If the marked plan, the list and the spreadsheet all agree, your estimator prices with confidence; if they do not, we find it before you do.",
        ],
      },
      {
        heading: "STACK estimating services, and a note on On Screen Takeoff",
        paragraphs: [
          "Teams arrive at this workflow from different tools, and requests for On Screen Takeoff services usually mean the same underlying need: measured quantities from plans, organised for pricing. Whatever the label, the deliverable discipline is identical - marked plans, reconciled quantities, written assumptions - and the file formats are agreed with you in writing at the start.",
          "Overflow bid weeks are the typical trigger. Your team keeps pricing and client contact; the measuring volume moves to us and returns in your structure.",
        ],
      },
      {
        heading: "Honest scope and trademark note",
        paragraphs: [
          "Deliverables are files: marked plans, editable quantities and written assumptions. This is not software training, implementation or support. A note on names: STACK is a trademark of its owner. We use the name only to describe the workflow and file formats you have asked us to work to. Linden Estimating is not a partner, reseller or endorsee of the software vendor, and nothing on this page implies endorsement, sponsorship, certification or a licence granted by the vendor. Any native-file deliverable and the licensing arrangements for it are agreed with you in writing before work starts.",
        ],
      },
      {
        heading: "What to send for a shared-list takeoff",
        paragraphs: [
          "Drawing set, scope split, and your item naming and grouping conventions. If quantities feed a bid form, send the form so grouping matches it from the outset.",
        ],
        bullets: [
          "Plans, specifications and addenda",
          "Trades, items and areas in scope",
          "Naming, unit and grouping conventions",
          "Bid form structure, if quantities must match it",
        ],
      },
    ],
    faqs: [
      {
        q: "What files do we receive?",
        a: "Marked plans, an editable quantity spreadsheet, a reconciled item list and an assumptions log. Any native-file deliverable is agreed in writing first.",
      },
      {
        q: "Can you follow our item naming?",
        a: "Yes. Conventions are agreed before measuring so quantities drop into your process without renaming.",
      },
      {
        q: "How are quantities checked?",
        a: "Scale verification per sheet, list-to-spreadsheet reconciliation, and schedule comparisons for counted items.",
      },
      {
        q: "Are you affiliated with the software vendor?",
        a: "No. Names are used only to describe requested workflows. No partnership, endorsement, sponsorship, certification or vendor licence is implied.",
      },
      {
        q: "What happens when drawings are revised?",
        a: "Affected items are re-measured and quantity movement is highlighted against the previous issue.",
      },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Takeoff structured for your pricing process." },
      { label: "Bluebeam takeoff services", href: "/software/bluebeam-takeoff-services/", note: "Markup audit trail on PDF drawings." },
      { label: "PlanSwift takeoff services", href: "/software/planswift-takeoff-services/", note: "Areas, lengths and counts from plans." },
      { label: "Outsourced estimating", href: "/services/outsourced-estimating/", note: "A standing remote estimating arrangement." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/quantity-takeoff/" },
      { label: "STACK takeoff services", href: "/software/stack-takeoff-services/" },
    ],
  },
  {
    slug: "/software/ai-takeoff-checking/",
    title: "Togal AI Takeoff Checking | Linden Estimating",
    description: "Togal AI takeoff checking: human review of automated takeoff output against drawings, with errors, gaps and duplicates reported before you price.",
    eyebrow: "Software workflows",
    h1: "Togal AI takeoff checking by a human estimator",
    intro: [
      "Our Togal AI takeoff checking service puts a human estimator between automated takeoff output and your bid. You send the drawing set and the quantities your automated workflow produced; we check them sheet by sheet against the drawings, schedules and details, and return a corrected, editable takeoff with a report of what was wrong and where.",
      "Automated measurement is fast, and speed is valuable. It is also confident about rooms it misread, walls it double-counted and scope it never saw. Checking is how you keep the speed without pricing the mistakes.",
    ],
    sections: [
      {
        heading: "What Togal AI takeoff checking delivers",
        table: {
          head: ["Deliverable", "What you receive"],
          rows: [
            ["Checked takeoff", "Corrected quantities in an editable spreadsheet by trade and area"],
            ["Error report", "Overcounts, undercounts and duplicates listed with sheet references"],
            ["Gap list", "Scope present on drawings but missing from the automated output"],
            ["Marked check plans", "Sheets marked to show corrections and verified measurements"],
            ["Assumptions log", "What was verified, what was sampled and what remains uncertain"],
          ],
        },
      },
      {
        heading: "How the checking method works",
        paragraphs: [
          "Checking starts with the high-value, high-risk items: floor and wall areas, ceiling types, door and fixture counts, and anything multiplied across typical rooms or floors. Quantities are re-measured on sample sheets, compared with schedules, and tested for internal consistency - flooring against room areas, paint against wall areas, counts against room types.",
          "Findings are classified, not just listed. A systematic error, such as a misread scale or a repeated room counted once too often, matters more than a single missed item, and the report separates the two so you know whether the output needs correction or a rerun.",
        ],
      },
      {
        heading: "Togal.AI takeoff services, honestly scoped",
        paragraphs: [
          "Requests for Togal.AI takeoff services usually mean one of two things: produce quantities using an automated workflow, or verify quantities one already produced. This page covers the verification side, which is where an independent human check adds the most value. If you need quantities produced from drawings in the first place, our standard takeoff service covers that with the same checking discipline built in.",
          "Either way, no output is priced on trust. Every deliverable states what was fully verified, what was sampled, and what the drawings did not allow anyone to confirm.",
        ],
      },
      {
        heading: "What this service is and is not",
        paragraphs: [
          "Deliverables are a checked spreadsheet, an error and gap report, and marked check plans. This is not software training or support, and we make no claim about what any automated tool can or cannot do - we report what its output got right and wrong on your drawings. A note on names: Togal AI is a trademark of its owner. We use the name only to describe the workflow and file formats you have asked us to work to. Linden Estimating is not a partner, reseller or endorsee of the software vendor, and nothing on this page implies endorsement, sponsorship, certification or a licence granted by the vendor. Any native-file deliverable and the licensing arrangements for it are agreed with you in writing before work starts.",
        ],
      },
      {
        heading: "What to send for a takeoff check",
        paragraphs: [
          "The drawing set the output was produced from, the output itself in spreadsheet or list form, and a note of the trades and deadline. If markups were generated, send those too - they speed up verification.",
        ],
        bullets: [
          "Drawing set matching the automated output version",
          "Automated quantities as a spreadsheet or item list",
          "Generated markups, if available",
          "Trades to verify and the pricing deadline",
        ],
      },
    ],
    faqs: [
      {
        q: "What do we receive?",
        a: "A corrected editable takeoff, an error report with sheet references, a gap list, marked check plans and an assumptions log stating what was verified.",
      },
      {
        q: "Do you check every quantity?",
        a: "High-value and multiplied items are fully verified; lower-risk items are sampled, and the report states which is which. Full verification of everything is available if the bid justifies it.",
      },
      {
        q: "Can you check output from other automated tools?",
        a: "Yes. The method - re-measure samples, compare schedules, test consistency - applies to automated output generally, whatever produced it.",
      },
      {
        q: "Are you affiliated with the software vendor?",
        a: "No. The name describes the output you asked us to check. No partnership, endorsement, sponsorship, certification or vendor licence is implied.",
      },
      {
        q: "What if the output is mostly wrong?",
        a: "The report says so plainly and separates systematic errors from isolated ones, so you can decide between correction, a rerun, or a conventional takeoff.",
      },
    ],
    related: [
      { label: "Quantity takeoff services", href: "/services/quantity-takeoff/", note: "Conventional measured takeoff from drawings." },
      { label: "BIM quantity takeoff", href: "/services/bim-quantity-takeoff/", note: "Model quantities checked against drawings." },
      { label: "Estimating accuracy checking", href: "/guides/estimating-accuracy-checking/", note: "How takeoff checking works in practice." },
      { label: "Bid estimating support", href: "/services/bid-estimating-support/", note: "Overflow help against a deadline." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/quantity-takeoff/" },
      { label: "AI takeoff checking", href: "/software/ai-takeoff-checking/" },
    ],
  },
];
