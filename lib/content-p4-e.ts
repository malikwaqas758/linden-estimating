import type { PageContent } from "./types";

export const p4ePages: PageContent[] = [
{
  "slug": "/guides/what-is-quantity-takeoff/",
  "title": "What Is a Quantity Takeoff? | Linden Estimating",
  "description": "Learn what is a quantity takeoff, what it includes, how quantities are measured from drawings and how a takeoff differs from an estimate or bill.",
  "eyebrow": "Guide",
  "h1": "What is a quantity takeoff and what should it include?",
  "intro": [
    "If you are asking what is a quantity takeoff, the short answer is this: it is the measured list of materials and work items needed to build a project, taken from the drawings and specifications. Concrete by volume, walls by area, pipe by length, doors by number - each item counted or measured, with its unit stated.",
    "A takeoff is not a price. It is the quantity half of an estimate, and it is the half everything else stands on. Get the quantities right and pricing becomes a rate exercise. Get them wrong and no rate, however sharp, rescues the bid. This guide explains what goes in, how measuring works and how to check one."
  ],
  "sections": [
    {
      "heading": "What is a quantity takeoff in plain terms?",
      "paragraphs": [
        "Think of a takeoff as translating drawings into a shopping list with measurements attached. The estimator works sheet by sheet through plans, elevations, sections, details and schedules, recording how much of each item the design requires. Items are grouped by trade or work section so a pricing team can work through them in order.",
        "A good takeoff also shows its working. Marked-up drawings, drawing references against each quantity, and a written list of assumptions let a reviewer trace any number back to the sheet it came from. Without that trail, a quantity is just an opinion with a unit after it."
      ],
      "table": {
        "head": [
          "Item type",
          "Typical unit",
          "Example"
        ],
        "rows": [
          [
            "Concrete in foundations",
            "Cubic yards or m3",
            "Strip footing concrete, by strength class"
          ],
          [
            "Wall framing and board",
            "Square feet or m2",
            "Stud wall by type, height and board layers"
          ],
          [
            "Pipework and conduit",
            "Linear feet or m",
            "Drainage run by diameter and material"
          ],
          [
            "Doors, fixtures, devices",
            "Number (each)",
            "Door sets by type from the door schedule"
          ],
          [
            "Reinforcement",
            "Tons, kg or lb",
            "Rebar by bar size and element"
          ],
          [
            "Excavation",
            "Cubic yards or m3",
            "Trench dig by depth band"
          ]
        ]
      },
      "callout": "Illustrative figures only: a takeoff might list 42 door sets, 1,850 linear feet of drainage and 96 cubic yards of footing concrete. The format matters more than the numbers - item, unit, quantity, drawing reference."
    },
    {
      "heading": "Takeoff, estimate and bill of quantities are different documents",
      "paragraphs": [
        "A takeoff answers how much. An estimate answers how much it costs, by applying labour, material and plant rates to those quantities and adding preliminaries, overhead and margin. A bill of quantities is a formal tender document that presents measured items in a standard structure so every bidder prices the same scope.",
        "Contractors often need only one of the three. A subcontractor with strong in-house rates may want quantities alone. A general contractor chasing a deadline may want the priced estimate. A tender under UK, Irish or Australian practice may require the bill format. Naming the right document at the start saves paying for work you will redo."
      ]
    },
    {
      "heading": "How quantities are measured from drawings",
      "paragraphs": [
        "Measuring follows the design in a set order so nothing is counted twice or missed: substructure first, then frame, envelope, internal divisions, finishes and services, or trade by trade where the bid is packaged that way. Dimensions come from stated figures where they exist, scaled measurement where they do not, and schedules for countable items like doors, windows and sanitaryware.",
        "Specifications matter as much as drawings. Two walls with identical dimensions can be different items if one is fire rated, acoustically lined or tiled. The estimator reads the spec alongside the plan and splits quantities wherever the build-up changes, because a single blended quantity hides the expensive half of the work."
      ],
      "bullets": [
        "Count items: doors, windows, fixtures, outlets, fittings - checked against schedules.",
        "Length items: pipe, conduit, skirting, kerbs - measured along the run, fittings noted.",
        "Area items: floors, walls, roofing, painting - net of major openings, by build-up type.",
        "Volume items: concrete, excavation, fill - length by width by depth, by element.",
        "Weight items: structural steel and rebar - calculated from section sizes and lengths."
      ]
    },
    {
      "heading": "Net quantities, waste and allowances",
      "paragraphs": [
        "Most takeoffs report net quantities: the amount actually built into the finished work. Waste, laps, cutting, bulking of excavated soil and overbreak are then allowed for in pricing, where the contractor's own methods decide the percentage. Mixing waste into the quantity itself makes the number impossible to audit or reuse.",
        "Where an allowance is included in a quantity, it should be labelled as one. The same applies to provisional items where the design is incomplete. A reviewer should be able to separate three things at a glance: what is measured, what is assumed and what is still unknown."
      ]
    },
    {
      "heading": "Common takeoff mistakes and how to fix them",
      "paragraphs": [
        "The classic errors are scope gaps between trades, double counting where two drawings show the same work, and measuring from a superseded revision. Services work is especially exposed: a duct run measured from a plan but not its supports, insulation or fire dampers is a partial quantity wearing a complete label.",
        "Fixes are procedural, not heroic. Measure to a written scope list, cross-check counts against schedules, reconcile areas against the floor plate, and record the drawing revision measured. A short assumptions log, issued with the quantities, turns most later disputes into a quick reference check."
      ],
      "table": {
        "head": [
          "Mistake",
          "What it costs",
          "Fix"
        ],
        "rows": [
          [
            "Scope gap between trades",
            "Unpriced work found on site",
            "Written scope matrix agreed before measuring"
          ],
          [
            "Double counting",
            "Inflated bid, lost tender",
            "One measuring order, marked-up sheets"
          ],
          [
            "Old drawing revision",
            "Wrong quantities throughout",
            "Revision register checked at start and issue"
          ],
          [
            "Waste buried in quantity",
            "Unauditable, unreusable numbers",
            "Net quantities, waste in the rate"
          ],
          [
            "Spec ignored",
            "Right size, wrong item",
            "Read spec with every plan"
          ]
        ]
      }
    },
    {
      "heading": "How to check a takeoff before you price it",
      "paragraphs": [
        "You do not need to re-measure everything. Spot-check the big drivers: total floor area against wall and finish quantities, concrete volumes against foundation lengths, door counts against the schedule. Sense-check ratios - board area against floor area, for instance - and investigate anything that breaks the pattern.",
        "Then read the assumptions and exclusions as carefully as the numbers. Most takeoff disputes are not arithmetic failures; they are scope misunderstandings that a clear assumptions list would have caught while there was still time to fix them."
      ],
      "callout": "A takeoff you cannot trace to a marked sheet is a takeoff you cannot defend. Ask for the markups every time."
    }
  ],
  "faqs": [
    {
      "q": "Is a quantity takeoff the same as an estimate?",
      "a": "No. A takeoff lists measured quantities with units. An estimate prices those quantities and adds labour, plant, preliminaries, overhead and margin. Many services offer both, but they are separate deliverables and should be quoted as such."
    },
    {
      "q": "Who uses quantity takeoffs?",
      "a": "General contractors pricing a whole job, subcontractors bidding a trade package, builders ordering materials, and suppliers quoting from a measured list. Anyone who needs to know how much of something a design requires, before deciding what it costs."
    },
    {
      "q": "How long does a takeoff take?",
      "a": "It depends on sheet count, trade scope and design completeness, not just project value. A single-trade package on a small building is hours of work; a full multi-trade measure on a complex building is days. A provider should confirm timing after seeing the drawings."
    },
    {
      "q": "What format should a takeoff arrive in?",
      "a": "An editable spreadsheet grouped by trade or division, with units on every line, plus marked-up drawings and an assumptions list. Locked PDFs alone make checking and repricing slow, so ask for the working file."
    },
    {
      "q": "Does a takeoff include waste and contingency?",
      "a": "Usually quantities are net, with waste allowed in pricing and contingency held separately by the contractor. If waste is included in any quantity, it should be stated clearly so the figure can still be audited."
    }
  ],
  "related": [
    {
      "label": "Quantity takeoff services",
      "href": "/services/quantity-takeoff/",
      "note": "Measured quantities with marked-up drawings."
    },
    {
      "label": "Material takeoff",
      "href": "/services/material-takeoff/",
      "note": "Order-ready material lists from your plans."
    },
    {
      "label": "Takeoff vs estimate vs BOQ",
      "href": "/guides/takeoff-vs-estimate-vs-boq/",
      "note": "Which document your stage actually needs."
    },
    {
      "label": "Get a quote",
      "href": "/get-a-quote/",
      "note": "Send drawings and your deadline for a fixed fee."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "What is a quantity takeoff",
      "href": "/guides/what-is-quantity-takeoff/"
    }
  ]
},
{
  "slug": "/guides/how-estimating-fees-are-calculated/",
  "title": "How Are Estimating Fees Calculated? | Linden",
  "description": "See how are estimating fees calculated in practice: sheet count, trades, design completeness, format and deadline, with no invented prices.",
  "eyebrow": "Guide",
  "h1": "How are estimating fees calculated, and what drives yours?",
  "intro": [
    "Contractors often ask how are estimating fees calculated, expecting a rate card. There rarely is one, because the fee follows the measuring and pricing effort in your documents: how many sheets, how many trades, how complete the design is, what format you need back and how soon.",
    "This guide explains each driver, the common ways providers charge, and how to compare two quotes fairly. It deliberately quotes no fee figures of its own. Any number published without seeing your drawings is marketing, and a fixed fee agreed after a document review protects you better than a bargain headline."
  ],
  "sections": [
    {
      "heading": "How are estimating fees calculated from your documents?",
      "paragraphs": [
        "An estimator pricing your job is really pricing hours of skilled attention. They open the set and judge the work: drawing count and density, specification length, number of trades or divisions in scope, whether pricing is included or quantities only, and whether a standard format such as CSI divisions or an NRM2 bill structure is required.",
        "Design completeness cuts both ways. A coordinated, fully detailed set measures quickly. A thin set with contradictions generates queries, assumptions and re-measure risk, so it often costs more to estimate than a bigger but cleaner project. That surprises people, but the hours are real either way."
      ],
      "table": {
        "head": [
          "Fee driver",
          "Why it moves the fee",
          "What you can do"
        ],
        "rows": [
          [
            "Sheets and density",
            "More detail to measure and cross-check",
            "Send the full current set, not extracts"
          ],
          [
            "Trades in scope",
            "Each trade is a separate measure",
            "Scope only the packages you will bid"
          ],
          [
            "Pricing included",
            "Rates, quotes and build-ups take time",
            "State whose rates to use"
          ],
          [
            "Design completeness",
            "Gaps mean queries and assumptions",
            "Flag known gaps up front"
          ],
          [
            "Output format",
            "Bills and bid forms need structuring",
            "Name the format you must submit"
          ],
          [
            "Deadline",
            "Rush work displaces other jobs",
            "Send early, even before scope is final"
          ]
        ]
      }
    },
    {
      "heading": "The common charging models, honestly compared",
      "paragraphs": [
        "Fixed fee per project is the cleanest model for bidding work: one price, agreed after document review, covering a defined deliverable. Hourly billing suits open-ended support but leaves your exposure unclear. Per-sheet pricing sounds simple and misleads, because one dense services sheet can hold more measure than ten architectural sheets.",
        "Percentage-of-project-value fees exist in some markets, mainly for cost consultancy rather than bid estimating. For takeoff and bid work, effort-based pricing tracks the actual work far better. Whichever model a provider uses, the deliverable list matters more than the label."
      ],
      "bullets": [
        "Fixed fee: predictable, needs a clear scope and revision policy.",
        "Hourly: flexible, needs a cap or regular reporting to stay controlled.",
        "Per sheet: easy to quote, weakly related to real effort.",
        "Monthly plan: steady capacity for frequent bidders, needs volume to pay.",
        "Percentage of value: rare for bid work, hard to justify against effort."
      ]
    },
    {
      "heading": "A worked example with illustrative figures",
      "paragraphs": [
        "Take two jobs, using illustrative figures only - hours, not money, so nothing here is a price. Job A is a single-trade drywall takeoff: 14 sheets, quantities only, standard format, one week to deadline. An estimator might allow roughly 6 hours including checks and markups.",
        "Job B is a full multi-trade priced estimate: 90 sheets, specifications to read, supplier quotes to chase, bid form to complete, three days to deadline. The same estimator might allow 30 hours or more. The fee difference between A and B is not greed or discounting; it is five times the skilled hours, plus deadline pressure. Any quote that prices them alike has not looked at the documents."
      ],
      "callout": "Illustrative figures only: 6 hours versus 30 hours shows why scope, not project value, sets the fee. Your quote should be built from your documents."
    },
    {
      "heading": "What a fair quote should state in writing",
      "paragraphs": [
        "Before work starts, you should hold a short written scope: trades and divisions included, pricing basis, output format, drawing revision measured, delivery date, what revisions are included and how addenda are charged. If any of those is vague, the fee comparison you are making is not between like offers.",
        "Also confirm who measures and who you contact with questions. A low fee from a provider you cannot reach during your review window is expensive in the only week that matters. Communication is part of the deliverable, even though it never appears as a line item."
      ]
    },
    {
      "heading": "Estimating fee mistakes and how to fix them",
      "paragraphs": [
        "The commonest mistake is comparing headline fees without comparing deliverables. One quote includes pricing, markups and an assumptions log; another is quantities in a locked PDF. The cheaper number is not cheaper once your team spends a day rebuilding it into a usable form.",
        "Second is sending partial documents to get a quick price, then adding trades later and arguing about the uplift. Send the real set, state the real deadline, and let the fee reflect the real job. Third is leaving no review time: the fee buys an estimate, but your margin decisions still need your hours on top."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Comparing fees, not deliverables",
            "Compare scope lists line by line first"
          ],
          [
            "Partial documents for a quick quote",
            "Send the full set and true deadline"
          ],
          [
            "No revision or addenda terms",
            "Agree both before measuring starts"
          ],
          [
            "Cheapest fee, unreachable provider",
            "Test communication during quoting"
          ],
          [
            "No time left to review",
            "Book delivery ahead of your bid date"
          ]
        ]
      }
    },
    {
      "heading": "How to get a fee you can rely on",
      "paragraphs": [
        "Send the drawing set, specifications, bid date and the format you must submit in. Say which trades you want measured, whether pricing is included and whose rates to use. A serious provider replies with a fixed fee and a delivery date, or with specific questions that show they actually opened the files.",
        "If the reply is an instant number with no questions, treat it as a warning. Estimating fees are calculated from documents; a provider who skips the documents at quote stage may skip details at measuring stage too."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Why do two providers quote different fees for the same job?",
      "a": "Usually because the deliverables differ: pricing included or not, format, markups, assumptions log, revision terms and deadline. Compare written scopes before comparing numbers, and ask each provider what is excluded."
    },
    {
      "q": "Is per-sheet pricing fair?",
      "a": "It is simple but crude. Sheet density varies enormously, so a flat per-sheet rate overcharges simple sets and undercharges complex ones, which providers then recover through exclusions. A fixed fee after document review tracks effort better."
    },
    {
      "q": "Does a bigger project always cost more to estimate?",
      "a": "Not always. A large, repetitive, well-documented building can measure faster than a small, messy renovation with existing conditions and half a specification. Effort follows complexity and completeness, not value alone."
    },
    {
      "q": "What happens to the fee if addenda arrive?",
      "a": "That should be agreed before work starts. Minor clarifications are often absorbed; scope-changing addenda are usually charged as a defined extra. Get the policy in writing with the original quote."
    },
    {
      "q": "Should the cheapest estimating fee win?",
      "a": "Rarely on its own. The fee is small beside the bid it supports, and a missed scope item costs many times the saving. Judge deliverables, communication and terms first, then price."
    }
  ],
  "related": [
    {
      "label": "Pricing",
      "href": "/pricing/",
      "note": "How our fixed estimating fees are set."
    },
    {
      "label": "Estimating fee calculator",
      "href": "/tools/estimating-fee-calculator/",
      "note": "Place your job in a scope band first."
    },
    {
      "label": "Get a quote",
      "href": "/get-a-quote/",
      "note": "Documents in, fixed fee back."
    },
    {
      "label": "How to choose an estimating service",
      "href": "/guides/how-to-choose-estimating-service/",
      "note": "Checks beyond the headline fee."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "How estimating fees are calculated",
      "href": "/guides/how-estimating-fees-are-calculated/"
    }
  ]
},
{
  "slug": "/guides/what-to-send-for-a-quote/",
  "title": "What Drawings Are Needed for a Takeoff?",
  "description": "Exactly what drawings are needed for a takeoff quote: plans, sections, schedules, specifications and site information, trade by trade.",
  "eyebrow": "Guide",
  "h1": "What drawings are needed for a takeoff quote?",
  "intro": [
    "When contractors ask what drawings are needed for a takeoff, they usually want a list they can forward to a client or architect. The core set is the same on most jobs: architectural plans, elevations, sections, details, schedules and the specification, plus structural and services drawings for the trades in scope.",
    "Sending the right set first time gets you a faster, firmer quote and a cleaner measure. This guide lists what to send by trade, what helps but is not essential, and what to do when the design is incomplete - because it often is, and a good estimator works with that openly."
  ],
  "sections": [
    {
      "heading": "What drawings are needed for a takeoff on a typical job?",
      "paragraphs": [
        "Start with the architectural set: floor plans, roof plan, elevations, sections and large-scale details. These define areas, heights, build-ups and junctions for most trades. Add door, window and finish schedules, because countable items measured from schedules are faster and more reliable than counting symbols on plans.",
        "Then add the discipline sets for your scope: structural drawings for concrete, steel and framing; mechanical, electrical and plumbing drawings for services; civil and landscape drawings for sitework. Finally the specification, which decides what each measured item actually is. Drawings show size; specifications show substance."
      ],
      "table": {
        "head": [
          "Document",
          "Why it is needed",
          "If it is missing"
        ],
        "rows": [
          [
            "Floor plans and roof plan",
            "Areas, lengths, layouts",
            "No reliable measure possible"
          ],
          [
            "Elevations and sections",
            "Heights, cladding, openings",
            "Heights assumed and flagged"
          ],
          [
            "Details",
            "Junctions, build-ups, trims",
            "Standard details assumed"
          ],
          [
            "Schedules",
            "Doors, windows, fixtures, finishes",
            "Counted from plans, slower"
          ],
          [
            "Specification",
            "Materials, ratings, quality",
            "Items described generically"
          ],
          [
            "Structural drawings",
            "Foundations, frame, rebar",
            "Structure excluded or allowed"
          ],
          [
            "Services drawings",
            "Duct, pipe, conduit, devices",
            "Services excluded or allowed"
          ],
          [
            "Site and civil drawings",
            "Earthworks, drainage, paving",
            "External works excluded"
          ]
        ]
      }
    },
    {
      "heading": "What to send by trade",
      "paragraphs": [
        "Single-trade takeoffs need less, but the right less. A drywall takeoff needs floor plans, reflected ceiling plans, wall type details and the finish schedule. Electrical needs power and lighting plans, panel schedules and the specification section. Roofing needs the roof plan, sections, details and any tapered insulation layout.",
        "The trap is sending only your trade sheets. Wall types live on architectural drawings, ceiling heights on sections, and equipment loads on mechanical schedules. A slightly wider set costs you nothing to send and saves a round of queries that eats your deadline."
      ],
      "bullets": [
        "Drywall and ceilings: plans, ceiling plans, wall types, finish schedule.",
        "Electrical: power, lighting, panel schedules, single-line diagram, spec.",
        "HVAC: duct plans, equipment schedules, sections for duct heights.",
        "Plumbing: drainage and water plans, fixture schedule, riser diagrams.",
        "Concrete: foundation plan, structural sections, rebar schedules.",
        "Sitework: grading plan, utility plan, details, geotechnical report if held."
      ]
    },
    {
      "heading": "File format, revisions and drawing registers",
      "paragraphs": [
        "PDF is the working standard for takeoff: vector PDFs measure cleanly on screen, and even scanned sets can be scaled and checked. Native CAD or BIM files help on some jobs but are rarely required, and they carry their own version risks. Send what the design team issued, not a re-export of uncertain origin.",
        "Always state the revision and date of the set, and include the drawing register if you have one. The register is how an estimator confirms nothing is missing and how both sides prove later which issue was measured. If addenda have been issued, send them with the set, not after the quote."
      ],
      "callout": "Illustrative figures only: a 60-sheet set with a register and two addenda is a firm quote in one pass. The same job sent as 38 loose sheets with no register becomes three emails and a qualified fee."
    },
    {
      "heading": "Helpful extras that improve accuracy",
      "paragraphs": [
        "Site photos, a survey, geotechnical information and notes on existing conditions all sharpen a measure, especially on renovation work where drawings describe intent rather than reality. Previous estimates or a bid form show the format your numbers must land in, which saves reformatting at the end.",
        "Your own rate library or supplier quotes, if pricing is included, are the single biggest accuracy upgrade available. An estimator pricing from your real rates produces a bid you can submit; pricing from generic data produces a number you must rebuild."
      ]
    },
    {
      "heading": "Sending mistakes and how to fix them",
      "paragraphs": [
        "The frequent failures are partial sets, mixed revisions, and specifications sent without drawings or the reverse. Each one forces assumptions that a complete set would have avoided, and each assumption is a place where your bid can quietly diverge from the design.",
        "Fixes are simple habits. Send one zip or link with the full current issue, name the revision in your email, list addenda included, and state your bid date and required output format. Five lines of covering note save more time than any software."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Partial set sent for speed",
            "Full current issue, one link or zip"
          ],
          [
            "Mixed drawing revisions",
            "Register checked, revision named"
          ],
          [
            "No specification",
            "Send spec with drawings, always"
          ],
          [
            "Addenda sent later",
            "Addenda included in the first send"
          ],
          [
            "No deadline or format stated",
            "Bid date and output format in the email"
          ],
          [
            "Huge unlabelled file dump",
            "Folder per discipline, register on top"
          ]
        ]
      }
    },
    {
      "heading": "When the design is incomplete",
      "paragraphs": [
        "Incomplete design does not stop a takeoff; it changes its status. Quantities that rest on assumptions should be labelled, provisional items separated, and the assumptions log treated as part of the deliverable. That way your bid carries visible allowances instead of hidden gaps.",
        "Tell the estimator what is missing and what you expect to arrive. A provider who knows a structural set lands next week can sequence the work and price the revision honestly, instead of discovering the gap mid-measure."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Do you need CAD files for a takeoff?",
      "a": "Usually not. Vector PDFs measure accurately on screen and match what the design team issued. CAD or BIM files can help on repetitive or model-based work, but PDF plus specification covers most bid takeoffs well."
    },
    {
      "q": "What if I only have paper drawings?",
      "a": "Scan them at a readable resolution, include a scale bar or a known dimension on each sheet, and send photos of any details that scan poorly. Flag that the set is scanned so scaling can be verified before measuring."
    },
    {
      "q": "Should I send the specification if I only want quantities?",
      "a": "Yes. The specification decides what items are - fire ratings, materials, finishes - and therefore how quantities split. Measuring drawings alone produces sizes without substance and invites pricing disputes later."
    },
    {
      "q": "What if drawings are still being designed?",
      "a": "Send what exists and say what is outstanding. Quantities can be measured with assumptions labelled and provisional items separated, then updated when the design firms up. The key is that gaps are visible, not buried."
    },
    {
      "q": "How do I send large drawing sets?",
      "a": "One cloud link or zip, organised by discipline, with the drawing register on top and the revision named in your message. Avoid splitting a set across several emails, which is how sheets get lost."
    }
  ],
  "related": [
    {
      "label": "Get a quote",
      "href": "/get-a-quote/",
      "note": "Send the set and your bid date."
    },
    {
      "label": "Quantity takeoff services",
      "href": "/services/quantity-takeoff/",
      "note": "What the measured deliverable includes."
    },
    {
      "label": "Samples",
      "href": "/samples/",
      "note": "See the format quantities arrive in."
    },
    {
      "label": "Revisions and addenda",
      "href": "/guides/revisions-and-addenda/",
      "note": "Handling changes after you send."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "What to send for a quote",
      "href": "/guides/what-to-send-for-a-quote/"
    }
  ]
},
{
  "slug": "/guides/bid-checklist/",
  "title": "Construction Bid Checklist | Linden Estimating",
  "description": "Use this construction bid checklist from invitation to submission: scope, quantities, quotes, forms, addenda and the final review.",
  "eyebrow": "Guide",
  "h1": "Construction bid checklist: from invitation to submission",
  "intro": [
    "A construction bid checklist is the difference between a bid that is merely priced and a bid that is complete, compliant and submitted on time. Most lost tenders are not lost on price alone; they are lost on a missed addendum, an unsigned form, an unpriced alternate or a scope gap nobody owned.",
    "This checklist follows a bid from invitation to submission in the order the work actually happens. Use it as a standing document, assign an owner to each stage, and run the final review even when the deadline is tight - especially then."
  ],
  "sections": [
    {
      "heading": "Construction bid checklist stage 1: qualify the opportunity",
      "paragraphs": [
        "Before measuring anything, decide whether the job deserves your estimating hours. Check location, size, client, contract type, bonding and insurance requirements, and whether your crews and subcontractors can actually staff it. A disciplined no-bid protects capacity for work you can win and build profitably.",
        "Record the hard facts in one place: bid date and time, submission method, pre-bid meeting and site visit dates, question deadline, and who the bid goes to. Every later stage hangs off those dates, and a missed question deadline cannot be recovered."
      ],
      "bullets": [
        "Bid or no-bid decision recorded, with reasons.",
        "Bid date, time, place and submission method confirmed.",
        "Pre-bid meeting, site visit and question deadlines diarised.",
        "Bonding, insurance and licence requirements checked.",
        "Estimating owner and reviewers named."
      ]
    },
    {
      "heading": "Stage 2: documents, scope and quantities",
      "paragraphs": [
        "Download the full set and log every document with its revision: drawings, specifications, addenda, geotechnical reports, bid forms. Build a scope matrix that assigns every trade and division to in-house crew, a named subcontractor, or an explicit exclusion. Unassigned scope is where margin goes to die.",
        "Measure or commission the takeoff early enough to review it. Quantities that arrive the night before submission get priced blind. Check the big drivers against the floor plate and schedules, read the assumptions log, and close out queries while the question window is still open."
      ],
      "table": {
        "head": [
          "Check",
          "Owner",
          "Done when"
        ],
        "rows": [
          [
            "Document register complete",
            "Estimator",
            "Every sheet and addendum logged"
          ],
          [
            "Scope matrix assigned",
            "Estimator / PM",
            "No trade left unowned"
          ],
          [
            "Takeoff reviewed",
            "Reviewer",
            "Big quantities spot-checked"
          ],
          [
            "Queries submitted",
            "Estimator",
            "Before the question deadline"
          ],
          [
            "Site visit notes filed",
            "PM",
            "Conditions and access recorded"
          ],
          [
            "Alternates and allowances listed",
            "Estimator",
            "Each priced or excluded in writing"
          ]
        ]
      }
    },
    {
      "heading": "Stage 3: pricing, quotes and build-ups",
      "paragraphs": [
        "Price from current rates, not last year's memory. Send subcontractor and supplier quote requests early, with the exact scope, drawings and a return date ahead of your own deadline. A quote that arrives after your numbers lock is decoration.",
        "Build the price in layers you can explain: direct labour, material and plant, then preliminaries or general conditions, then overhead, risk and margin. Keep tax treatment, escalation and validity periods explicit. If a number cannot be explained in one sentence, it is not ready."
      ],
      "callout": "Illustrative figures only: if supplier quotes cover 80 percent of material value and allowances cover the rest, say so in the review. A bid that is 20 percent allowance should carry different risk money than one fully quoted."
    },
    {
      "heading": "Stage 4: forms, compliance and submission mechanics",
      "paragraphs": [
        "Complete every form the invitation requires: bid form, alternates, unit prices, bid bond, acknowledgements of addenda, licences, safety and insurance certificates. Public bids in particular reject non-responsive submissions for paperwork failures that have nothing to do with price.",
        "Test the submission route before bid day. Portal logins expire, file size limits bite, and a courier across town at deadline hour is a gamble. Know the exact address or portal, the file naming rules and who physically submits, with a backup person named."
      ]
    },
    {
      "heading": "Bid mistakes this checklist prevents",
      "paragraphs": [
        "The recurring failures are familiar: pricing from a superseded revision, forgetting an alternate, carrying a subcontractor quote that excluded half the scope, and discovering at submission that a bond or signature is missing. None of these is a pricing error; all of them lose jobs or money.",
        "The fix is sequence and ownership. Documents logged before measuring, scope assigned before pricing, quotes chased before lock, forms completed before the final day, and one named person running the checklist who is not also pricing at midnight."
      ],
      "table": {
        "head": [
          "Mistake",
          "Stage that catches it"
        ],
        "rows": [
          [
            "Superseded drawings priced",
            "Stage 2 document register"
          ],
          [
            "Unassigned trade scope",
            "Stage 2 scope matrix"
          ],
          [
            "Late or partial sub quotes",
            "Stage 3 quote log with return dates"
          ],
          [
            "Missing bond or signature",
            "Stage 4 compliance check"
          ],
          [
            "Portal or delivery failure",
            "Stage 4 submission test"
          ],
          [
            "Addendum unacknowledged",
            "Stage 4 form review"
          ]
        ]
      }
    },
    {
      "heading": "Final review: the last two hours",
      "paragraphs": [
        "Run a cold review with someone who did not build the estimate. Walk the scope matrix against the price summary, confirm alternates and allowances, check arithmetic and extensions, and read exclusions and qualifications aloud. If a qualification would embarrass you in a post-bid interview, rewrite it now.",
        "Then submit early enough to fix a rejected upload, and keep a complete copy of exactly what was sent, with the time it was sent. The bid file you keep is your protection in every later conversation about what was included."
      ],
      "bullets": [
        "Scope matrix walked against the price summary.",
        "Alternates, allowances and unit prices confirmed.",
        "Arithmetic, extensions and totals re-checked.",
        "Exclusions and qualifications read aloud.",
        "Submission copy saved with time and method."
      ]
    }
  ],
  "faqs": [
    {
      "q": "How early should the bid checklist start?",
      "a": "At invitation. Qualification, document logging and quote requests all lose value if they start mid-estimate. The checklist is a sequence, and its early stages are what make the final review calm."
    },
    {
      "q": "Who should own the checklist?",
      "a": "One named person per bid, ideally not the person doing most of the pricing. Ownership means chasing owners of each stage, not doing every task personally."
    },
    {
      "q": "What is the most common bid-day failure?",
      "a": "Paperwork and mechanics: missing signatures, bonds, addenda acknowledgements, or a submission route that fails at the deadline. Price rarely gets the chance to matter if the bid is non-responsive."
    },
    {
      "q": "Should exclusions be listed in the bid?",
      "a": "Yes, clearly and professionally. Written exclusions protect you from scope you never priced. Vague or hidden qualifications create disputes; explicit ones create a clean basis for negotiation."
    },
    {
      "q": "How do addenda fit the checklist?",
      "a": "Log each addendum on arrival, measure its impact, update quantities and prices, and acknowledge it on the bid form. Addenda handling deserves its own discipline, covered in our revisions guide."
    }
  ],
  "related": [
    {
      "label": "Bid estimating support",
      "href": "/services/bid-estimating-support/",
      "note": "Overflow help against your bid date."
    },
    {
      "label": "Public bid estimating",
      "href": "/services/public-bid-estimating/",
      "note": "Compliance-heavy public submissions."
    },
    {
      "label": "Bid leveling and scope gaps",
      "href": "/services/bid-leveling-scope-gap/",
      "note": "Compare sub quotes on one basis."
    },
    {
      "label": "Revisions and addenda",
      "href": "/guides/revisions-and-addenda/",
      "note": "Keeping the bid current as documents change."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "Bid checklist",
      "href": "/guides/bid-checklist/"
    }
  ]
},
{
  "slug": "/guides/hire-estimator-freelance-agency-in-house/",
  "title": "Hire a Construction Estimator: 3 Routes Compared",
  "description": "Before you hire a construction estimator, compare freelance, agency and in-house routes on cost, capacity, quality control and risk.",
  "eyebrow": "Guide",
  "h1": "Hire a construction estimator: freelance, agency or in-house?",
  "intro": [
    "When bid volume outgrows your hours, you have three ways to hire a construction estimator in effect: employ one in-house, engage a freelancer, or use an estimating agency or service. Each buys estimating capacity; they differ in cost structure, reliability, quality control and how fast they can start.",
    "This guide compares the three routes honestly, including the option that is not us. The right answer depends on your bid volume pattern - steady, spiky or occasional - more than on any provider's sales pitch."
  ],
  "sections": [
    {
      "heading": "Hire a construction estimator in-house: the steady-volume route",
      "paragraphs": [
        "An employed estimator knows your crews, rates, subcontractors and risk appetite, and builds that knowledge into every bid. They attend site visits, chase quotes, sit in bid reviews and carry lessons from won and lost jobs into the next estimate. For a contractor bidding every week, that continuity is hard to buy externally.",
        "The costs are equally real: salary, payroll burden, software, training and management time, paid in quiet months as well as busy ones. Recruitment takes time, a single hire is a single point of failure at holiday and sickness, and a poor hire is slow and expensive to correct."
      ],
      "bullets": [
        "Best for: steady weekly bid volume, complex negotiated work.",
        "Strengths: company knowledge, availability, bid review presence.",
        "Costs: full employment cost, year round, plus software and training.",
        "Risks: recruitment time, key-person dependency, quiet-month overhead."
      ]
    },
    {
      "heading": "Freelance estimators: flexible, variable",
      "paragraphs": [
        "A freelance construction estimator sells you hours or projects without employment commitment. Good freelancers bring trade depth and fast turnaround, and many contractors keep one or two trusted names for overflow. You pay only when you bid, which suits spiky workloads well.",
        "Variability is the trade-off. Availability is not guaranteed in your busiest week - which is often everyone else's too - quality ranges widely, and confidentiality, insurance and backup cover rest on one individual. Vet with a paid trial project, agree formats in advance, and never let one freelancer become an unexamined single point of failure."
      ]
    },
    {
      "heading": "Estimating agencies and services: capacity on tap",
      "paragraphs": [
        "An estimating service sells a managed deliverable: measured quantities or a priced estimate, in an agreed format, by an agreed date, for a fixed fee per project or a monthly plan. Capacity scales across trades, cover does not vanish when one person is ill, and you can start with a single bid.",
        "What you give up is embedded company knowledge. A service measures from documents, not from walking your sites, so your rates, exclusions and review still matter. The model works best when you treat the deliverable as a strong first draft for your judgement, not a bid you submit unread."
      ],
      "table": {
        "head": [
          "Route",
          "Cost pattern",
          "Capacity",
          "Quality control",
          "Best fit"
        ],
        "rows": [
          [
            "In-house",
            "Fixed, year round",
            "One person, deep knowledge",
            "Direct management",
            "Steady weekly bidding"
          ],
          [
            "Freelance",
            "Per hour or project",
            "One person, variable availability",
            "Your vetting and review",
            "Spiky overflow, trade depth"
          ],
          [
            "Agency / service",
            "Fixed fee or monthly plan",
            "Team, scalable by trade",
            "Process, samples, terms",
            "Variable volume, deadlines"
          ]
        ]
      }
    },
    {
      "heading": "A worked comparison with illustrative figures",
      "paragraphs": [
        "Use illustrative figures only - hours, not money. Suppose your bid load averages 12 estimating hours a week but swings between 2 and 30. An in-house hire sized for the peak sits idle in quiet weeks; sized for the average, they drown at peak and bids go out rushed or not at all.",
        "A hybrid fits that pattern better for many firms: a lean in-house capability for review, rates and bid decisions, with freelance or agency capacity absorbing the measuring peaks. Illustratively, 4 in-house hours of review plus 8 external measuring hours in an average week keeps judgement inside the business and cost variable. Steady 30-hour weeks, every week, argue the other way - hire properly."
      ],
      "callout": "Illustrative figures only: match the route to your volume pattern, not your busiest week. Peak-sized fixed cost is how estimating overhead eats margin."
    },
    {
      "heading": "Hiring mistakes and how to fix them",
      "paragraphs": [
        "Contractors hire in-house after one brutal month, then carry the cost through a quiet quarter. Or they rely on a single freelancer with no backup, no agreed format and no confidentiality terms, and discover all three gaps on bid day. Or they outsource and submit the result unread, outsourcing judgement along with measuring.",
        "Fixes: track estimating hours for a quarter before deciding, trial any external route on a real but not critical bid, agree deliverable formats and revision terms in writing, and keep bid decisions, margin and exclusions in-house whoever measures."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Hiring for the peak month",
            "Track a quarter of estimating hours first"
          ],
          [
            "One freelancer, no backup",
            "Two vetted routes, formats agreed"
          ],
          [
            "Outsourcing judgement",
            "Review, rates and margin stay in-house"
          ],
          [
            "No trial before a critical bid",
            "Paid trial on a typical project"
          ],
          [
            "Comparing salary to fee only",
            "Compare total cost per usable bid"
          ]
        ]
      }
    },
    {
      "heading": "Questions to ask whichever route you choose",
      "paragraphs": [
        "Ask who measures, what format arrives, whose rates are used, how assumptions and exclusions are reported, what happens when addenda land, and how confidentiality is handled. For employees, add how they will be trained on your rates and reviewed. For external routes, ask for samples before the first deadline does the testing.",
        "Then start, measure the result against your own checks, and expand only what earns trust. Estimating capacity is bought one reliable bid at a time, whichever route supplies it."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Is it cheaper to hire an estimator or outsource?",
      "a": "It depends on volume pattern. Steady weekly bidding usually favours employment; variable or occasional bidding usually favours external capacity you only pay for when you bid. Compare total cost per usable bid, not salary against fee."
    },
    {
      "q": "Can a freelancer handle a full bid estimate?",
      "a": "Many can, within their trade depth and availability. Confirm scope, format, deadline and backup arrangements in writing, and trial them on a typical project before a critical tender depends on them."
    },
    {
      "q": "What should stay in-house even if measuring is outsourced?",
      "a": "Bid selection, rates strategy, exclusions, risk money, margin and the final review. External capacity should extend your judgement, not replace it."
    },
    {
      "q": "How do I vet an estimating agency?",
      "a": "Samples in your format, written scope and revision terms, named contact, rate basis explained, and a first project of moderate size. Our choosing guide lists the full checks."
    },
    {
      "q": "When does a monthly estimating plan make sense?",
      "a": "When you bid frequently enough that per-project quoting friction and capacity uncertainty cost more than a reserved block of capacity. If volume is occasional, per-project fixed fees usually fit better."
    }
  ],
  "related": [
    {
      "label": "Outsourced estimating",
      "href": "/services/outsourced-estimating/",
      "note": "Per-project estimating capacity, fixed fee."
    },
    {
      "label": "Dedicated estimator",
      "href": "/services/dedicated-estimator/",
      "note": "A named estimator on your workload."
    },
    {
      "label": "Monthly estimating plan",
      "href": "/services/monthly-estimating-plan/",
      "note": "Reserved capacity for frequent bidders."
    },
    {
      "label": "How to choose an estimating service",
      "href": "/guides/how-to-choose-estimating-service/",
      "note": "Vetting checks before you commit."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "Hire an estimator",
      "href": "/guides/hire-estimator-freelance-agency-in-house/"
    }
  ]
},
{
  "slug": "/guides/takeoff-software-vs-service/",
  "title": "Takeoff Software vs Service: Which Fits Your Bids?",
  "description": "Takeoff software vs service compared: licence and learning time against fixed-fee measuring, accuracy, capacity and total cost.",
  "eyebrow": "Guide",
  "h1": "Takeoff software vs service: buy the tool or the result?",
  "intro": [
    "The takeoff software vs service decision is really a decision about whose hours do the measuring. Software makes your own hours faster and more consistent. A service replaces those hours with someone else's, delivered as quantities or a priced estimate against your deadline.",
    "Both routes can be right, and many contractors run both. This guide compares total cost, accuracy, capacity and learning curve so you can match the choice to your bid volume instead of a sales demonstration."
  ],
  "sections": [
    {
      "heading": "Takeoff software vs service in one comparison",
      "paragraphs": [
        "On-screen takeoff software lets an estimator measure PDFs digitally: calibrated scales, colour markups, assemblies that build quantities from a few clicks, and exports to spreadsheets or estimating systems. Model-based tools extract quantities from BIM where a reliable model exists. The software is a multiplier on a skilled person, not a substitute for one.",
        "A takeoff service sells the finished measure. You send drawings and a deadline; quantities, markups and assumptions come back. There is no licence, no learning curve and no measuring hours on your side - but also no in-house capability being built, and your review still matters."
      ],
      "table": {
        "head": [
          "Factor",
          "Software",
          "Service"
        ],
        "rows": [
          [
            "Upfront cost",
            "Licence, setup, training",
            "None; fee per project"
          ],
          [
            "Your hours",
            "Measuring still yours, faster",
            "Review only"
          ],
          [
            "Capacity",
            "Limited by your staff",
            "Scales by trade and deadline"
          ],
          [
            "Consistency",
            "Templates and assemblies",
            "Provider process and format"
          ],
          [
            "Learning curve",
            "Weeks to real fluency",
            "None; brief and review"
          ],
          [
            "Capability built",
            "In-house, compounding",
            "External, rented per bid"
          ]
        ]
      }
    },
    {
      "heading": "What software genuinely improves",
      "paragraphs": [
        "Digital measuring removes the slowest manual steps: scaling, counting symbols, re-adding areas, transcribing into spreadsheets. Assemblies are the real prize - measure a wall once and generate studs, board, insulation and finish quantities from your own build-up. Marked-up sheets are saved automatically, which makes checking and audit far easier.",
        "Software also standardises. Templates force consistent grouping and units across estimators and bids, and quantity exports feed estimating systems without re-keying. For a firm bidding weekly with staff who will stay, those gains compound across every tender."
      ],
      "bullets": [
        "Calibrated on-screen measurement from PDF drawings.",
        "Assemblies that expand one measure into component quantities.",
        "Automatic markups for checking and audit.",
        "Exports to spreadsheets and estimating software.",
        "Templates for consistent grouping, units and scope."
      ]
    },
    {
      "heading": "What software does not fix",
      "paragraphs": [
        "Software measures what you tell it to measure. It does not notice that the specification changed the wall type, that a detail contradicts the plan, or that an entire trade package is missing from your scope matrix. Scope judgement, spec reading and bid strategy remain human work, and they are where bids are won and lost.",
        "It also does not create hours. A faster estimator still has one calendar, and bid deadlines cluster. Firms often buy software to solve a capacity problem and discover they have made a busy person more efficient but no less overloaded at peak."
      ]
    },
    {
      "heading": "A break-even sketch with illustrative figures",
      "paragraphs": [
        "Use illustrative figures only, in hours. Suppose software saves an estimator 3 hours on a typical bid, and fluency takes 30 hours of training and template building. The tool pays back its learning time after roughly ten bids, before licence cost is even considered. At two bids a month, that is five months; at two bids a year, five years.",
        "Now run the service side the same way: each bid costs a fee but returns perhaps 8 of your hours for review, pricing strategy and client work. The honest comparison is not licence against fee; it is total cost per usable bid, including your hours at their real value. Volume decides which side wins."
      ],
      "callout": "Illustrative figures only: software rewards frequent bidding by retained staff. Infrequent bidding rarely repays the learning curve."
    },
    {
      "heading": "Mistakes in the software vs service choice",
      "paragraphs": [
        "Buying software nobody is trained on, so it sits unused while bids are still measured by hand. Choosing a service and submitting its output unread. Comparing a licence price against a service fee while ignoring the salary hours the licence still requires. Each mistake comes from comparing products instead of workflows.",
        "The fix is to map your next quarter of bids honestly: how many, which trades, whose hours, what deadlines. Then trial the leading option on a real project and measure hours saved and errors caught. Decisions made on your own bid pattern survive contact with bid day."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Software bought, never learned",
            "Named owner, training time booked"
          ],
          [
            "Service output submitted unread",
            "Review step kept in-house, always"
          ],
          [
            "Licence vs fee comparison",
            "Total cost per usable bid, hours included"
          ],
          [
            "Capacity problem, tool solution",
            "Check whether hours or speed is the constraint"
          ],
          [
            "No trial before committing",
            "One real bid through each route"
          ]
        ]
      }
    },
    {
      "heading": "The hybrid most busy contractors land on",
      "paragraphs": [
        "In practice, software in-house for core trades and a service for overflow, unfamiliar trades and deadline clashes is a common steady state. Your team keeps judgement, rates and client knowledge; external capacity absorbs peaks that would otherwise mean declined bids or midnight measuring.",
        "Whichever mix you choose, keep formats compatible: quantities grouped the way your pricing expects, units consistent, markups saved. The tool or provider that fits your existing bid workflow beats the theoretically superior one that forces a rebuild every tender."
      ]
    }
  ],
  "faqs": [
    {
      "q": "Is takeoff software accurate?",
      "a": "The measuring is as accurate as the calibration, drawings and operator. Software removes arithmetic and transcription errors, but scope and specification judgement still decide whether the right things were measured."
    },
    {
      "q": "Do I need BIM for digital takeoff?",
      "a": "No. Most bid takeoff is PDF-based on-screen measuring. Model-based extraction helps where a coordinated BIM model exists, but it is not a prerequisite for digital measuring."
    },
    {
      "q": "Can I use software and a service together?",
      "a": "Yes, and many contractors do: in-house software for core work, external service for overflow and deadline clashes. Keep output formats aligned so quantities land in your pricing without rework."
    },
    {
      "q": "How long does takeoff software take to learn?",
      "a": "Basic measuring is quick; assemblies, templates and fast, consistent workflows take weeks of real bids. Budget training time honestly in any break-even calculation."
    },
    {
      "q": "What if we bid only occasionally?",
      "a": "A service usually fits better. Licence and learning costs spread over few bids rarely pay back, while a fixed fee per project converts estimating into a variable cost."
    }
  ],
  "related": [
    {
      "label": "Quantity takeoff services",
      "href": "/services/quantity-takeoff/",
      "note": "Measured quantities without the licence."
    },
    {
      "label": "How to choose an estimating service",
      "href": "/guides/how-to-choose-estimating-service/",
      "note": "Vetting a provider properly."
    },
    {
      "label": "Outsourced estimating",
      "href": "/services/outsourced-estimating/",
      "note": "Overflow capacity for peak weeks."
    },
    {
      "label": "Samples",
      "href": "/samples/",
      "note": "See the deliverable format first."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "Takeoff software vs service",
      "href": "/guides/takeoff-software-vs-service/"
    }
  ]
},
{
  "slug": "/guides/csi-divisions-explained/",
  "title": "CSI MasterFormat Divisions Explained | Linden",
  "description": "CSI MasterFormat divisions explained for estimators: how the 00 to 49 divisions organise specifications, takeoffs and bid packages.",
  "eyebrow": "Guide",
  "h1": "CSI MasterFormat divisions explained for estimators",
  "intro": [
    "With CSI MasterFormat divisions explained simply, the system is a shared filing structure for construction information: every product, trade and work result has a numbered home, from Division 03 Concrete to Division 26 Electrical. Specifications, takeoffs, estimates and bid packages all use the same map, so scope can be compared like for like.",
    "MasterFormat is maintained by the Construction Specifications Institute in North America and is the default structure on most US and many Canadian projects. This guide summarises the divisions in our own words, shows how estimators use them, and flags the boundary traps that cause scope gaps."
  ],
  "sections": [
    {
      "heading": "CSI MasterFormat divisions explained: the map in brief",
      "paragraphs": [
        "Divisions run from 00 to 49, with gaps left for future expansion. Division 00 covers procurement and contracting requirements, 01 general requirements such as temporary facilities and quality control, and 02 existing conditions including demolition and site investigation. The building fabric follows: concrete, masonry, metals, wood and plastics, thermal and moisture protection, openings and finishes.",
        "Services sit in the twenties: fire suppression, plumbing, HVAC, integrated automation, electrical, communications and electronic safety. Site and civil work occupies the thirties: earthwork, exterior improvements, utilities and transportation. The forties cover process and industrial work, which matters on plants and specialised facilities."
      ],
      "table": {
        "head": [
          "Divisions",
          "Covers",
          "Estimator notes"
        ],
        "rows": [
          [
            "00 - 01",
            "Procurement, contracting, general requirements",
            "General conditions, temporary works, allowances"
          ],
          [
            "02",
            "Existing conditions",
            "Demolition, abatement, site investigation"
          ],
          [
            "03 - 05",
            "Concrete, masonry, metals",
            "Structure and heavy fabric packages"
          ],
          [
            "06 - 09",
            "Wood and plastics, thermal and moisture, openings, finishes",
            "Envelope and interior fit-out trades"
          ],
          [
            "10 - 14",
            "Specialties, equipment, furnishings, special construction, conveying",
            "Often supplier or specialist packages"
          ],
          [
            "21 - 23",
            "Fire suppression, plumbing, HVAC",
            "Mechanical bid packages"
          ],
          [
            "25 - 28",
            "Automation, electrical, communications, electronic safety",
            "Electrical and low-voltage packages"
          ],
          [
            "31 - 35",
            "Earthwork, exterior improvements, utilities, transportation, waterway",
            "Sitework and civil packages"
          ],
          [
            "40 - 48",
            "Process interconnections and industrial equipment",
            "Plant and process projects"
          ]
        ]
      }
    },
    {
      "heading": "How estimators use divisions day to day",
      "paragraphs": [
        "A takeoff grouped by division lets a general contractor split the estimate into bid packages, send each package to the right subcontractors, and compare returned quotes on a common structure. It also exposes gaps: if Division 07 waterproofing has quantities but no quote, the hole is visible before bid day.",
        "Divisions also discipline checking. Division totals can be compared across similar projects, and a division that moves unexpectedly between revisions points reviewers to the change. Consistent division structure across bids turns estimating history into usable cost data instead of a pile of spreadsheets."
      ],
      "bullets": [
        "Bid packages defined by division, quotes compared like for like.",
        "Scope matrix built division by division, nothing unowned.",
        "Historical costs stored by division for early budgeting.",
        "Alternates and allowances tracked inside their divisions.",
        "Change orders priced against the original division structure."
      ]
    },
    {
      "heading": "Division boundaries: where scope goes missing",
      "paragraphs": [
        "Boundaries are conventions, not physics, and the expensive gaps live on them. Firestopping touches penetrations made by several trades. Access panels sit between finishes and services. Excavation for utilities can sit in earthwork or in the utility division depending on how the project is packaged. If the bid documents do not assign these items, estimators must, in writing.",
        "The specification sections usually settle boundaries, which is why measuring from drawings alone is risky. Read the Division 01 general requirements and each trade section for what is included, excluded or provided by others, then mirror that in your scope matrix and exclusions."
      ],
      "callout": "Illustrative figures only: on a mid-size commercial bid, a single unassigned boundary item such as firestopping across all penetrations can run to hundreds of locations. The division map finds it; only an assigned owner prices it."
    },
    {
      "heading": "MasterFormat, UniFormat and OmniClass: not rivals",
      "paragraphs": [
        "MasterFormat organises by work results - the products and trades that build the project - which suits specifications, procurement and bid packages. UniFormat organises by functional elements such as substructure, shell and interiors, which suits early cost planning before products are chosen. OmniClass is a broader classification framework that contains several tables for different purposes.",
        "Estimators meet all three across a project life: element costs at concept stage, division-based takeoff at bid stage, and classification codes in BIM models. Knowing which lens a document uses prevents comparing an element budget against a division bid as if they were the same structure."
      ]
    },
    {
      "heading": "Division mistakes and how to fix them",
      "paragraphs": [
        "Common errors include forcing every item into a familiar division instead of the specified one, splitting one subcontractor package across divisions with no owner for the joins, and copying a previous project's division structure onto a project whose specifications were organised differently.",
        "Fixes are habits: build the scope matrix from the actual specification table of contents, assign boundary items explicitly, keep division numbering consistent from takeoff through bid form to change orders, and state exclusions by division so subcontractors price the same boundaries you measured."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Boundary items unassigned",
            "Scope matrix assigns every join"
          ],
          [
            "Previous project structure copied",
            "Build from this project's spec contents"
          ],
          [
            "Package split with no owner",
            "One owner per package, joins named"
          ],
          [
            "Exclusions vague",
            "Exclusions stated by division"
          ],
          [
            "Division totals never compared",
            "Review division movement each revision"
          ]
        ]
      }
    },
    {
      "heading": "Using divisions on your next bid",
      "paragraphs": [
        "Start with the specification contents page: it is the project's own division map. Measure into that structure, package quotes by it, and review the estimate division by division before submission. If you outsource measuring, specify the division format you need back so quantities land directly in your bid structure.",
        "Handled that way, MasterFormat stops being a numbering curiosity and becomes what it was designed to be: a common language that keeps scope complete and quotes comparable."
      ]
    }
  ],
  "faqs": [
    {
      "q": "How many CSI divisions are there?",
      "a": "MasterFormat spans Divisions 00 to 49, with some numbers reserved or unused, giving roughly fifty division slots. Building projects typically use a subset, mainly 01 to 33, with process divisions appearing on industrial work."
    },
    {
      "q": "Is MasterFormat a measurement standard?",
      "a": "No. It is a classification system for organising information, not a set of measurement rules. It tells you where items belong, not how quantities are measured or what rates include."
    },
    {
      "q": "Do Canadian projects use MasterFormat?",
      "a": "Widely, yes, often alongside metric units and Canadian contract forms. The division structure travels well; measurement conventions and terminology still need local checking."
    },
    {
      "q": "What division is drywall in?",
      "a": "Gypsum board assemblies sit in Division 09 Finishes, with metal framing for partitions also commonly specified there, while structural framing belongs in Division 05 Metals or 06 Wood depending on material. Always confirm against the project specification."
    },
    {
      "q": "Should my takeoff be grouped by CSI division?",
      "a": "If you bid US or Canadian work, usually yes. It matches specifications and bid packages, makes subcontractor comparison cleaner, and keeps your cost history consistent across projects."
    }
  ],
  "related": [
    {
      "label": "Trade estimating services",
      "href": "/trades/",
      "note": "Single-trade takeoff by division."
    },
    {
      "label": "Estimating services USA",
      "href": "/us/",
      "note": "CSI format and imperial units."
    },
    {
      "label": "Quantity takeoff services",
      "href": "/services/quantity-takeoff/",
      "note": "Quantities grouped for your bid form."
    },
    {
      "label": "Bid leveling and scope gaps",
      "href": "/services/bid-leveling-scope-gap/",
      "note": "Quotes compared division by division."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "CSI divisions explained",
      "href": "/guides/csi-divisions-explained/"
    }
  ]
},
{
  "slug": "/guides/nrm2-explained/",
  "title": "NRM2 Explained: UK Bills of Quantities Guide",
  "description": "NRM2 explained in plain terms: the RICS detailed measurement rules for UK building work, bill structure, units and common pitfalls.",
  "eyebrow": "Guide",
  "h1": "NRM2 explained: measuring UK building work for tender",
  "intro": [
    "With NRM2 explained in plain terms, it is the Royal Institution of Chartered Surveyors' rule book for detailed measurement of building work in the UK: how items are described, what unit they are measured in, and what each rate is deemed to include, so every tenderer prices the same scope.",
    "NRM2 sits in a family: NRM1 covers order of cost estimating and cost planning at design stage, NRM2 covers detailed measurement for bills of quantities, and NRM3 covers building maintenance works. This guide summarises the approach in our own words; the published rules and your contract documents always govern."
  ],
  "sections": [
    {
      "heading": "NRM2 explained: what the rules actually do",
      "paragraphs": [
        "A method of measurement answers three questions for every item: what is measured, how it is measured, and what the price must cover. NRM2 answers them work section by work section - preliminaries, demolition, groundworks, concrete, masonry, structural work, finishes, services and external works among them - in tabulated rules that build item descriptions from defined parts.",
        "The practical effect is comparability. Two tenderers pricing an NRM2 bill are pricing identical quantities described the same way, so differences in tender totals reflect rates and risk judgement, not different readings of the scope. That is the entire point of the exercise."
      ],
      "table": {
        "head": [
          "Bill part",
          "What it holds",
          "Why it matters"
        ],
        "rows": [
          [
            "Preliminaries",
            "Site setup, management, temporary works, insurances",
            "Time-related costs priced visibly"
          ],
          [
            "Measured work sections",
            "Quantified items by trade or element",
            "Like-for-like tender comparison"
          ],
          [
            "Risks and contingencies",
            "Stated allowances for defined risks",
            "Risk priced openly, not buried"
          ],
          [
            "Provisional sums",
            "Allowances for undefined work",
            "Tender totals stay comparable"
          ],
          [
            "Dayworks and extras",
            "Rates for instructed additional work",
            "Changes valued on agreed basis"
          ],
          [
            "Summary and totals",
            "Collection of sections into tender sum",
            "Arithmetic checked section by section"
          ]
        ]
      }
    },
    {
      "heading": "Units, descriptions and deemed inclusions",
      "paragraphs": [
        "NRM2 measures in metric units: metres, square metres, cubic metres, tonnes, kilograms and number, chosen per item by the rules. Descriptions are built to state the facts that affect price - size, thickness, material, location, height, background - so a rate can be built without guessing what the item is.",
        "Coverage rules state what each rate is deemed to include: fixings, waste, laps, working space and the like, varying by section. Pricing an NRM2 bill without reading the coverage rules is how items get double counted or missed. The quantity is only half the item; the description and inclusions are the other half."
      ],
      "bullets": [
        "Metric units throughout: m, m2, m3, t, kg and number.",
        "Descriptions state size, material, location and fixing facts.",
        "Coverage rules define what each rate must include.",
        "Preliminaries priced separately from measured work.",
        "Provisional sums and risks shown, not hidden in rates."
      ]
    },
    {
      "heading": "How an NRM2 bill is structured",
      "paragraphs": [
        "Bills can be organised by work section, by element, or by work package, depending on procurement route and who will price it. A traditional tender to main contractors often follows work sections; a design-and-build or package procurement may split the bill into trade packages that mirror subcontract orders.",
        "Structure is not cosmetic. It decides how easily tenders compare, how variations are valued later, and how cost reports map back to the cost plan. Agree the structure before measuring starts, because restructuring a finished bill is slow, error-prone work."
      ],
      "callout": "Illustrative figures only: a bill of 1,200 measured items across 20 work sections is unremarkable on a mid-size UK building. Structure and descriptions are what make that volume priceable in a tender period."
    },
    {
      "heading": "NRM2, SMM7 and older habits",
      "paragraphs": [
        "NRM2 replaced the older Standard Method of Measurement, SMM7, for UK building work, and it aligns measurement with the NRM1 cost planning structure so estimates and bills speak the same language. Surveyors trained on SMM7 will recognise much of the logic, but units, descriptions and some coverage rules differ in ways that move money.",
        "The safe habit is simple: confirm the edition and any project-specific amendments named in the tender documents, and measure to that, not to memory. Bills that mix methods - NRM2 headings with SMM7 habits underneath - produce quantities nobody can price with confidence."
      ]
    },
    {
      "heading": "NRM2 mistakes and how to fix them",
      "paragraphs": [
        "Frequent problems include preliminaries squeezed into measured rates, descriptions too thin to price, provisional work hidden inside quantities, and bills structured for the surveyor's convenience rather than the tenderers' pricing. Each one shows up later as tender queries, spread-out rates or variation disputes.",
        "Fixes: price preliminaries visibly, write descriptions a stranger could price, show provisional sums and risks as their own items, and structure the bill around how the work will actually be bought. A short preambles section stating method, edition and amendments prevents a surprising share of arguments."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Preliminaries buried in rates",
            "Prelims section priced on its own"
          ],
          [
            "Thin item descriptions",
            "State size, material, location, fixing"
          ],
          [
            "Provisional work hidden",
            "Provisional sums shown separately"
          ],
          [
            "Mixed measurement methods",
            "One named method, edition stated"
          ],
          [
            "Bill structure fights procurement",
            "Structure agreed before measuring"
          ]
        ]
      }
    },
    {
      "heading": "When NRM2 is the right tool",
      "paragraphs": [
        "NRM2 suits UK building work tendered on measured quantities, especially where tender comparison and later variation valuation matter. Early-stage budgets belong to NRM1 cost planning; maintenance and minor works may sit better under NRM3; civil engineering belongs to CESMM4 rather than a building method.",
        "If you are pricing an NRM2 bill rather than preparing one, read the preambles and coverage rules first, query thin descriptions during the tender period, and keep your rate build-ups so variations can be valued from your own evidence later."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What does NRM2 stand for?",
      "a": "New Rules of Measurement, volume 2: Detailed Measurement for Building Works, published by RICS. NRM1 covers cost estimating and cost planning, and NRM3 covers building maintenance works."
    },
    {
      "q": "Is NRM2 mandatory in the UK?",
      "a": "It is the recognised standard method for UK building bills, but what governs your project is the method named in your contract and tender documents, including edition and amendments. Always confirm those before measuring or pricing."
    },
    {
      "q": "How is NRM2 different from SMM7?",
      "a": "NRM2 succeeded SMM7, aligning measurement with NRM1 cost planning and updating descriptions, units and coverage rules. Habits from SMM7 do not transfer unchecked; measure to the named edition."
    },
    {
      "q": "What units does NRM2 use?",
      "a": "Metric units selected by item: metres, square metres, cubic metres, tonnes, kilograms and number. The rules for each work section state the unit and what the rate includes."
    },
    {
      "q": "Can NRM2 be used outside the UK?",
      "a": "It is used on some international projects run to UK practice, but local methods usually govern elsewhere - ARM in Ireland, ANZSMM in Australia and New Zealand, POMI or CESMM4 on many Gulf and civil projects."
    }
  ],
  "related": [
    {
      "label": "Bill of quantities service UK",
      "href": "/uk/bill-of-quantities/",
      "note": "NRM2 bills ready for tender pricing."
    },
    {
      "label": "Estimating services UK",
      "href": "/uk/",
      "note": "Metric measurement and GBP tender support."
    },
    {
      "label": "POMI vs NRM2 vs CESMM4",
      "href": "/guides/pomi-nrm2-cesmm4/",
      "note": "Choosing between measurement methods."
    },
    {
      "label": "Bill of quantities services",
      "href": "/services/bill-of-quantities/",
      "note": "Bills measured to your named standard."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "NRM2 explained",
      "href": "/guides/nrm2-explained/"
    }
  ]
},
{
  "slug": "/guides/arm-ireland-explained/",
  "title": "ARM4 ARM5 Ireland Explained | Linden Estimating",
  "description": "ARM4 ARM5 Ireland explained: the Agreed Rules of Measurement, what changed in ARM5, and which edition your tender should name.",
  "eyebrow": "Guide",
  "h1": "ARM4 ARM5 Ireland explained: which rules measure your bill?",
  "intro": [
    "With ARM4 ARM5 Ireland explained in one line: ARM is Ireland's Agreed Rules of Measurement for building work, ARM4 was the long-standing fourth edition, and ARM5, published in late 2024, superseded it and its supplements. Which edition governs your job depends on when and how the project was appointed.",
    "This guide summarises the change in our own words for contractors and surveyors pricing Irish tenders. The published rules, the Capital Works Management Framework guidance and your contract documents govern; treat this as orientation, not a substitute for reading them."
  ],
  "sections": [
    {
      "heading": "ARM4 ARM5 Ireland explained: the basics",
      "paragraphs": [
        "The Agreed Rules of Measurement are published through the ARM Joint Committee of the Society of Chartered Surveyors Ireland and the Construction Industry Federation. Like other measurement methods, ARM states how building work is described and quantified in a bill of quantities or pricing document, in metric units, so tenderers price identical scope.",
        "ARM4, issued in 2009, served Irish building tenders for years, with Supplement 1 adapting pricing documents for the Public Works Contracts and Supplement 2 offering alternative mechanical and electrical rules. Many surveyors' templates, rate libraries and habits were built around that edition and its supplements."
      ],
      "table": {
        "head": [
          "Point",
          "ARM4",
          "ARM5"
        ],
        "rows": [
          [
            "Edition",
            "Fourth edition, 2009, plus two supplements",
            "Fifth edition, published November 2024"
          ],
          [
            "Status",
            "Superseded for new work",
            "Current edition for building measurement"
          ],
          [
            "Public projects",
            "Supplement 1 pricing documents",
            "Required for stage 3 tender documents on projects entering stage 1 from 1 January 2025"
          ],
          [
            "Format",
            "Traditional narrative rules",
            "Tabular work sections, references suited to computerised bill production"
          ],
          [
            "Coverage",
            "Building work sections",
            "Updated sections including contractor-designed work and revised preliminaries presentation"
          ]
        ]
      }
    },
    {
      "heading": "What changed when ARM5 arrived",
      "paragraphs": [
        "ARM5 is more than a reprint. Preliminaries are presented in tabular form, ground and archaeological investigation rules were substantially revised, earthwork support measurement was reintroduced in clearer form, and contractor-designed development works gained dedicated rules that modern procurement needed. Mechanical and electrical measurement was updated to absorb what the old supplement approach handled separately.",
        "The referencing system was also reworked to support computerised bill production and BIM workflows. For pricing teams, the practical message is that ARM4 habits - where an item sits, what a description includes, how a section is structured - cannot be assumed unchanged. Check the section, every time, until ARM5 is your reflex."
      ],
      "bullets": [
        "ARM5 supersedes ARM4 and both supplements.",
        "Tabular work sections with updated referencing.",
        "Preliminaries presented in tabular format.",
        "Contractor-designed work now has dedicated rules.",
        "Ground investigation and earthwork support revised."
      ]
    },
    {
      "heading": "Which edition applies to your tender?",
      "paragraphs": [
        "For Irish public building projects under the Capital Works Management Framework, ARM5 is mandatory for bills of quantities on projects entering stage 1 from 1 January 2025, with tender documents prepared at stage 3 on that basis. Older appointments may still tender on ARM4 arrangements, which is why the documents, not the calendar alone, decide.",
        "On private work, ARM5 is the current best-practice edition unless the client and design team agree otherwise in the contract documents. RIAI and other private forms bring the method in through the contract, so read what your tender actually names - edition, supplements and amendments - before measuring or pricing a line."
      ],
      "callout": "Illustrative figures only: two otherwise identical Irish tenders, one appointed in late 2024 and one in early 2025, can legitimately sit on different ARM editions. The appointment date in the documents is the deciding fact."
    },
    {
      "heading": "ARM beside NRM2: similar job, different rules",
      "paragraphs": [
        "ARM does for Irish building work what NRM2 does in the UK, and surveyors who work across both markets sometimes treat them as interchangeable. They are not. Section structure, descriptions, units in places and coverage rules differ, and public works pricing documents in Ireland have their own history through the old supplement system.",
        "If your practice prices in both markets, keep templates and rate libraries clearly separated by method and edition. A bill re-headed from NRM2 to ARM without re-measuring the boundaries is a dispute waiting for a variation to trigger it."
      ]
    },
    {
      "heading": "ARM mistakes and how to fix them",
      "paragraphs": [
        "The current crop of errors is transitional: measuring to ARM4 on a project that names ARM5, applying old supplement rules where ARM5 has absorbed them, and reusing ARM4 templates whose section structure no longer matches. Each produces a bill that looks familiar and prices wrong.",
        "Fixes are administrative before they are technical. Confirm method and edition at appointment, update templates section by section against ARM5, retrain checking habits on the changed sections, and state the method plainly in bill preambles so tenderers know exactly what they are pricing."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "ARM4 used on an ARM5 project",
            "Confirm edition from appointment documents"
          ],
          [
            "Old supplement rules applied",
            "ARM5 absorbed the supplements; check sections"
          ],
          [
            "ARM4 templates reused unchanged",
            "Rebuild templates against ARM5 structure"
          ],
          [
            "NRM2 habits imported",
            "Separate templates and libraries by method"
          ],
          [
            "Method unstated in preambles",
            "Name method, edition and amendments"
          ]
        ]
      }
    },
    {
      "heading": "Pricing an ARM bill as a contractor",
      "paragraphs": [
        "Read the preambles first: method, edition, amendments and any project-specific rules. Then work section by section, checking descriptions against drawings and specification, and query anything thin during the tender period while answers can still change your price.",
        "Keep rate build-ups as you price. Irish public and private variations alike are valued from bill rates and build-up evidence, and the contractor who can show their working settles changes faster and fairer."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What does ARM stand for in Irish construction?",
      "a": "Agreed Rules of Measurement, the Irish method for measuring building work in bills of quantities, published through the joint committee of the Society of Chartered Surveyors Ireland and the Construction Industry Federation."
    },
    {
      "q": "Is ARM5 mandatory in Ireland?",
      "a": "For public building projects entering stage 1 of the Capital Works Management Framework from 1 January 2025, ARM5 is mandatory for bills of quantities. Private work follows the method named in the contract, with ARM5 as current best practice."
    },
    {
      "q": "Can I still use ARM4?",
      "a": "Only where the project documents name it, typically older appointments still moving through tender. New work should be measured to ARM5 unless the contract states otherwise."
    },
    {
      "q": "What happened to ARM4 Supplements 1 and 2?",
      "a": "ARM5 superseded ARM4 and both supplements, absorbing their subject matter into the main rules. Supplement 2 is not to be used with ARM5."
    },
    {
      "q": "Is ARM the same as NRM2?",
      "a": "No. Both measure building work, but ARM is Ireland's method with its own sections and rules, while NRM2 is the UK RICS method. Templates and habits do not transfer unchecked."
    }
  ],
  "related": [
    {
      "label": "Bill of quantities Ireland",
      "href": "/ie/bill-of-quantities/",
      "note": "ARM-measured bills for Irish tenders."
    },
    {
      "label": "Tender pricing Ireland",
      "href": "/ie/tender-pricing/",
      "note": "Pricing support for eTenders submissions."
    },
    {
      "label": "Estimating services Ireland",
      "href": "/ie/",
      "note": "EUR tender estimating measured to ARM."
    },
    {
      "label": "NRM2 explained",
      "href": "/guides/nrm2-explained/",
      "note": "The UK method, for comparison."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "ARM Ireland explained",
      "href": "/guides/arm-ireland-explained/"
    }
  ]
},
{
  "slug": "/guides/pomi-nrm2-cesmm4/",
  "title": "POMI vs NRM2 vs CESMM4: Which Standard Applies?",
  "description": "POMI vs NRM2 vs CESMM4 compared: building, civil and international measurement methods, where each belongs and how bills differ.",
  "eyebrow": "Guide",
  "h1": "POMI vs NRM2 vs CESMM4: picking the right measurement method",
  "intro": [
    "The POMI vs NRM2 vs CESMM4 question arises on international and Gulf projects especially, where all three methods circulate. Short answer: NRM2 measures building work in UK practice, CESMM4 measures civil engineering work, and POMI is the older international set of principles that many existing client standards still name.",
    "They are not interchangeable labels for the same bill. Each decides what is measured, in what unit, and what each rate is deemed to include. This guide compares them in our own words so you can recognise which method a tender is really using, whatever its cover page claims."
  ],
  "sections": [
    {
      "heading": "POMI vs NRM2 vs CESMM4 at a glance",
      "paragraphs": [
        "POMI, the Principles of Measurement (International), was published by RICS in 1979 as a uniform basis where no suitable local rules existed. It states principles rather than detailed rules, so bills built on it rely heavily on project preambles to define inclusions. RICS has since archived it, yet it remains embedded in many Gulf and international client standards.",
        "NRM2 is the detailed RICS method for UK building work, with tabulated work sections and coverage rules. CESMM4, the Civil Engineering Standard Method of Measurement from the Institution of Civil Engineers, organises civil work into lettered classes - earthworks, concrete, pipework, roads, tunnels and the like - with method-related charges for the contractor's own method costs."
      ],
      "table": {
        "head": [
          "Point",
          "POMI",
          "NRM2",
          "CESMM4"
        ],
        "rows": [
          [
            "Published by",
            "RICS, 1979, since archived",
            "RICS, current suite",
            "ICE, fourth edition with revisions"
          ],
          [
            "Built for",
            "International work without local rules",
            "UK building works",
            "Civil engineering and infrastructure"
          ],
          [
            "Style",
            "Short principles, preamble-heavy",
            "Detailed tabulated rules",
            "Coded work classes, method-related charges"
          ],
          [
            "Commonly met",
            "Gulf and older international bills",
            "UK building tenders",
            "Roads, drainage, utilities, bridges, rail"
          ],
          [
            "Main risk",
            "Gaps filled differently by each preamble",
            "Detail priced without reading coverage rules",
            "Items deemed included elsewhere"
          ]
        ]
      }
    },
    {
      "heading": "The same work, three different bills",
      "paragraphs": [
        "Take a drainage trench. Under CESMM4, excavation is measured to the outline of the permanent works, pipework is coded by class and division, and items such as dewatering may sit in method-related charges the contractor prices by method. Under NRM2, building drainage sits in its work section with described items and coverage rules stating what rates include.",
        "Under POMI, the principles frame the items, but the project preamble decides much of the detail: working space, support, disposal and groundwater treatment may be deemed included in rates or measured separately, depending on who wrote the preamble. Same trench, three bills, three different places for the money to hide."
      ],
      "callout": "Illustrative figures only: 120 metres of drainage pipe is 120 metres in every method. What changes is everything around it - excavation basis, bedding, support, disposal and dewatering - and therefore what your rate must carry."
    },
    {
      "heading": "Where each method belongs",
      "paragraphs": [
        "Choose by work type and contract, in that order. Civil and infrastructure work - earthworks, roads, drainage, utilities, bridges - belongs to CESMM4 or a client civil method. Building work in UK practice belongs to NRM2. POMI belongs where an existing client standard, framework or contract still names it, with preambles written carefully enough to fill its gaps.",
        "Mixed projects are common: a building with heavy external civil works may measure the building to NRM2 or POMI and the civils to CESMM4, with the boundary stated in the preambles. That is legitimate. What is not legitimate is drifting between methods inside one section without saying so."
      ],
      "bullets": [
        "Civil and infrastructure: CESMM4 or named client civil method.",
        "UK building work: NRM2, edition stated.",
        "Existing Gulf or international standard naming POMI: POMI plus full preambles.",
        "Mixed projects: method per part, boundary stated in writing.",
        "Always: the contract names the method, not habit."
      ]
    },
    {
      "heading": "Preambles: where POMI bills are won and lost",
      "paragraphs": [
        "Because POMI states principles, its bills stand or fall on preambles. A thorough preamble defines measurement basis, inclusions, depth classification, disposal, groundwater and temporary works for each section. A thin preamble leaves every tenderer guessing differently, and the lowest guess wins a contract full of arguments.",
        "Pricing a POMI bill therefore starts with the preambles, not the quantities. Mark every deemed inclusion, list what is not measured, and price those items inside your rates consciously. Contractors who price POMI quantities with NRM2 assumptions systematically leave money in the ground."
      ]
    },
    {
      "heading": "Method mistakes and how to fix them",
      "paragraphs": [
        "Recurring errors include re-heading a bill from one method to another without re-measuring boundaries, pricing CESMM4 items as if method-related charges did not exist, and assuming POMI rates include the same items NRM2 coverage rules would separate. Each error is quiet at tender and loud at variation stage.",
        "Fixes: name method and edition in preambles, measure boundaries to that method, price deemed inclusions deliberately, and query method ambiguities during the tender period. If a bill claims one method and reads like another, that question is worth asking before prices lock."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Bill re-headed between methods",
            "Re-measure boundaries to the named method"
          ],
          [
            "Method-related charges ignored",
            "Price method costs where CESMM4 puts them"
          ],
          [
            "POMI priced with NRM2 assumptions",
            "Read preambles, price deemed inclusions"
          ],
          [
            "Mixed methods, no boundary",
            "State method per part in preambles"
          ],
          [
            "Edition unstated",
            "Name edition and amendments up front"
          ]
        ]
      }
    },
    {
      "heading": "Deciding on your next project",
      "paragraphs": [
        "If the contract names a method, the decision is made: measure and price to it, edition and amendments included. If you are setting the standard, match method to work type and market, write preambles that a stranger could price from, and keep the structure consistent from cost plan to final account.",
        "And if you inherit a bill built on a method your team rarely uses, say so early and get support. Measurement methods are languages; pricing fluently in the wrong one is an expensive form of confidence."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What does POMI stand for?",
      "a": "Principles of Measurement (International), published by RICS in 1979 for construction work where suitable local measurement rules did not exist. RICS has archived it, but many client standards, especially in the Gulf, still name it."
    },
    {
      "q": "Is CESMM4 used for buildings?",
      "a": "CESMM4 is a civil engineering method: earthworks, roads, drainage, utilities, bridges and similar work. Building work normally uses a building method such as NRM2, ARM or ANZSMM, though mixed projects may use CESMM4 for their civil parts."
    },
    {
      "q": "Can one project use two methods?",
      "a": "Yes, where the work genuinely splits, such as a building measured to NRM2 with external civil works to CESMM4. The boundary and each method must be stated in the bill preambles."
    },
    {
      "q": "Why do POMI bills need long preambles?",
      "a": "POMI states principles rather than detailed rules, so preambles must define inclusions, measurement basis and treatment of items like working space, support and groundwater. Without them, tenderers price different scope."
    },
    {
      "q": "Which method should a new Gulf building project use?",
      "a": "Whatever the client standard and contract name. New standards often adopt NRM2-style detail, while established frameworks may still require POMI. The contract decision governs; consistency and clear preambles matter more than fashion."
    }
  ],
  "related": [
    {
      "label": "Bill of quantities services",
      "href": "/services/bill-of-quantities/",
      "note": "Bills measured to your named method."
    },
    {
      "label": "NRM2 explained",
      "href": "/guides/nrm2-explained/",
      "note": "The UK building method in detail."
    },
    {
      "label": "Bill of quantities service UK",
      "href": "/uk/bill-of-quantities/",
      "note": "NRM2 tender bills."
    },
    {
      "label": "ARM Ireland explained",
      "href": "/guides/arm-ireland-explained/",
      "note": "Ireland's building method compared."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "POMI vs NRM2 vs CESMM4",
      "href": "/guides/pomi-nrm2-cesmm4/"
    }
  ]
},
{
  "slug": "/guides/anzsmm-explained/",
  "title": "ASMM ANZSMM Explained | Linden Estimating",
  "description": "ASMM ANZSMM explained for Australia and New Zealand: editions, bill versus schedule of quantities, and local measurement habits.",
  "eyebrow": "Guide",
  "h1": "ASMM ANZSMM explained: measuring building work down under",
  "intro": [
    "With ASMM ANZSMM explained in one line: ASMM was Australia's standard method of measurement for building work, and ANZSMM is the joint Australian and New Zealand method that replaced it, first issued in 2018 with a second edition in 2022. Tender documents still cite both names, so knowing the lineage matters.",
    "This guide summarises the standard in our own words for builders, subcontractors and surveyors pricing Australian and New Zealand work. The published ANZSMM text is sold through the institutes and governs over any summary, including this one."
  ],
  "sections": [
    {
      "heading": "ASMM ANZSMM explained: from one country to two",
      "paragraphs": [
        "The Australian Standard Method of Measurement of Building Works, ASMM, reached its sixth edition as the Australian method, published through the Australian Institute of Quantity Surveyors with Master Builders Australia. New Zealand measured building work to its own standard, NZS 4202, for many years.",
        "ANZSMM, the Australian and New Zealand Standard Method of Measurement of Building Works, brought both markets onto one method in 2018, built substantially on ASMM6 with adaptations for New Zealand practice. The 2022 second edition updated it. Despite the names, neither document is an Australian Standard from Standards Australia; both are industry methods agreed by the quantity surveying institutes and master builders bodies."
      ],
      "table": {
        "head": [
          "Document",
          "Market",
          "Status"
        ],
        "rows": [
          [
            "ASMM, sixth edition",
            "Australia",
            "Replaced by ANZSMM; still cited in older documents"
          ],
          [
            "NZS 4202",
            "New Zealand",
            "Replaced by ANZSMM in NZ practice"
          ],
          [
            "ANZSMM 2018",
            "Australia and New Zealand",
            "First joint edition"
          ],
          [
            "ANZSMM 2022",
            "Australia and New Zealand",
            "Second, current edition"
          ]
        ]
      }
    },
    {
      "heading": "Bill of quantities in Australia, schedule in New Zealand",
      "paragraphs": [
        "One standard serves two habits. In Australia the measured document is a bill of quantities; in New Zealand the same exercise produces a schedule of quantities, and New Zealand guidance notes adapt some items to local practice - units for steel and reinforcement, health and safety items, seismic considerations and similar local facts.",
        "The practical warning follows: an Australian bill cannot simply be re-badged for a New Zealand tender, or the reverse. Section structure travels, but units, groupings and specific items need adapting to the market and the contract form in use."
      ],
      "bullets": [
        "Australia: bill of quantities, ANZSMM sections and units.",
        "New Zealand: schedule of quantities, NZ guidance adaptations.",
        "Metric measurement throughout, units set by section.",
        "Preliminaries and included sums shown as their own items.",
        "Edition named in documents decides the rules."
      ]
    },
    {
      "heading": "How ANZSMM bills are organised",
      "paragraphs": [
        "ANZSMM is a tabulated method: sections for preliminaries, groundworks, concrete, masonry, structural steel, metalwork, carpentry, finishes, services and external works, each stating how items are measured, described and unitised. Descriptions carry the facts that move price - sizes, materials, locations, fixing and background conditions.",
        "As with every method, coverage matters: what each item includes, what is measured separately and what is deemed in the rate. Australian habits from ASMM6 carry into ANZSMM in many places, which helps experienced measurers and traps anyone assuming nothing changed between editions."
      ],
      "callout": "Illustrative figures only: reinforcement measured in tonnes on an Australian bill and kilograms on a New Zealand schedule is the same steel. Unit habits differ by market, and a rate built on the wrong unit is wrong by a factor of a thousand."
    },
    {
      "heading": "ANZSMM beside NRM2 and POMI",
      "paragraphs": [
        "Surveyors arriving from UK or Gulf practice sometimes treat ANZSMM as NRM2 with different section numbers. It is its own method: section order, units for some trades, treatment of small openings and description inclusions all differ in places that affect quantities and rates.",
        "Templates and rate libraries therefore need separating by method, exactly as with ARM and NRM2. Re-heading an NRM2 takeoff as ANZSMM without re-measuring boundaries produces a bill that prices cleanly and varies badly."
      ]
    },
    {
      "heading": "ANZSMM mistakes and how to fix them",
      "paragraphs": [
        "Common errors include citing ASMM or ANZSMM with no edition, sending an Australian bill to a New Zealand tender unchanged, pricing from ASMM6 templates against ANZSMM 2022 documents, and assuming residential work needs no method at all - then arguing about inclusions when variations arrive.",
        "Fixes are straightforward: name method and edition in the documents, adapt bills to the market they will be priced in, update templates edition by edition, and state inclusions in preambles even on smaller builder work. Clarity scales down as well as up."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Method cited, edition missing",
            "Name ANZSMM edition in documents"
          ],
          [
            "Australian bill used in NZ unchanged",
            "Adapt units and items to NZ guidance"
          ],
          [
            "ASMM6 templates on ANZSMM work",
            "Rebuild templates against current edition"
          ],
          [
            "NRM2 habits imported",
            "Separate libraries by method"
          ],
          [
            "Inclusions left unstated",
            "Preambles state what rates cover"
          ]
        ]
      }
    },
    {
      "heading": "Pricing ANZSMM work as a builder or subcontractor",
      "paragraphs": [
        "Read the preambles and section rules for the trades you price, check units before building rates, and query thin descriptions during the tender period. Keep build-ups: variations and provisional adjustments are valued from bill rates and evidence, in Australia and New Zealand alike.",
        "If documents name ASMM on a new tender, ask whether ANZSMM was intended. The question costs an email and can save a re-measure."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What is the current ANZSMM edition?",
      "a": "The second edition, ANZSMM 2022, updating the first joint edition of 2018. Tender documents may still name the earlier edition or ASMM, so measure and price to what your documents state."
    },
    {
      "q": "Is ANZSMM the same as ASMM?",
      "a": "No. ANZSMM grew out of ASMM's sixth edition and replaced it as the joint Australia and New Zealand method, with adaptations for New Zealand practice and updates in the 2022 edition."
    },
    {
      "q": "Who publishes ANZSMM?",
      "a": "It is published by agreement of the Australian Institute of Quantity Surveyors, the New Zealand Institute of Quantity Surveyors and the master builders bodies of both countries, and sold through the institutes."
    },
    {
      "q": "Bill of quantities or schedule of quantities?",
      "a": "Australia uses a bill of quantities; New Zealand calls the measured document a schedule of quantities and applies local guidance adaptations. The underlying method is ANZSMM in both markets."
    },
    {
      "q": "Does ANZSMM cover civil engineering?",
      "a": "ANZSMM is a building works method. Civil work in Australia and New Zealand is typically measured to client or contract-specific methods, so confirm the basis in your tender documents."
    }
  ],
  "related": [
    {
      "label": "Quantity surveying and BOQ Australia",
      "href": "/au/quantity-surveying-boq/",
      "note": "ANZSMM bills and schedules."
    },
    {
      "label": "Estimating Australia",
      "href": "/au/",
      "note": "AUD takeoff and estimating support."
    },
    {
      "label": "NRM2 explained",
      "href": "/guides/nrm2-explained/",
      "note": "The UK method, for comparison."
    },
    {
      "label": "Bill of quantities services",
      "href": "/services/bill-of-quantities/",
      "note": "Measured to your named standard."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "ANZSMM explained",
      "href": "/guides/anzsmm-explained/"
    }
  ]
},
{
  "slug": "/guides/estimate-accuracy-by-stage/",
  "title": "Preliminary Estimate Accuracy Range by Stage",
  "description": "Preliminary estimate accuracy range explained by design stage, using general industry class concepts and illustrative ranges, not promises.",
  "eyebrow": "Guide",
  "h1": "Preliminary estimate accuracy range: what each stage can promise",
  "intro": [
    "Every client wants a preliminary estimate accuracy range, and every honest estimator answers with a question: how defined is the design? Accuracy follows definition. A concept sketch supports a wide range, detailed construction documents support a narrow one, and no method squeezes tender certainty out of a napkin.",
    "This guide explains ranges by stage using general industry-class concepts and illustrative figures, clearly labelled as general. These are not accuracy promises for Linden Estimating or anyone else; they describe how estimate classes behave across the industry when scope definition changes."
  ],
  "sections": [
    {
      "heading": "Preliminary estimate accuracy range follows design definition",
      "paragraphs": [
        "Industry classification systems, such as the estimate classes used in process and construction cost engineering, run from the least defined class at concept stage to the most defined at detailed design or tender. As drawings, specifications, quantities and market pricing firm up, the expected range around the estimate narrows.",
        "Two forces widen any range: undefined scope and market movement. Even a perfectly measured estimate can land away from final cost if labour markets shift, ground conditions surprise, or the client changes the brief. Range is therefore a statement about information, not about estimator effort."
      ],
      "table": {
        "head": [
          "Stage",
          "Information available",
          "General illustrative range concept"
        ],
        "rows": [
          [
            "Concept / feasibility",
            "Area, function, comparable projects",
            "Widest band; order-of-magnitude thinking"
          ],
          [
            "Schematic design",
            "Plans, massing, outline specification",
            "Wide band, narrowing with benchmarks"
          ],
          [
            "Design development",
            "Coordinated drawings, systems chosen",
            "Moderate band, quantities emerging"
          ],
          [
            "Construction documents",
            "Detailed drawings and specification",
            "Narrow band, measured quantities"
          ],
          [
            "Tender / bid",
            "Priced bill or bid form, market quotes",
            "Narrowest; market decides the rest"
          ]
        ]
      }
    },
    {
      "heading": "Analogous and parametric estimating at early stages",
      "paragraphs": [
        "Early estimates lean on two methods. Analogous estimating prices from comparable completed projects, adjusted for size, location, specification and date. Parametric estimating prices from a measured driver - cost per square metre, per bed, per car space - using relationships from past work. Both are legitimate at concept stage and dangerous if carried unchanged into detailed design.",
        "The discipline is to state the basis: which comparables, what adjustments, what is excluded, and what range the result should be read with. An early number presented as a point, with no range or basis, will be remembered as a promise no matter how many caveats surrounded it."
      ],
      "bullets": [
        "Analogous: priced from comparable projects, adjusted openly.",
        "Parametric: priced from a driver such as area or capacity.",
        "Elemental: priced by building element as design develops.",
        "Measured: quantities from drawings, priced with rates.",
        "Each stage should retire the previous method, not layer over it."
      ]
    },
    {
      "heading": "A worked example with illustrative figures",
      "paragraphs": [
        "Take illustrative figures only. A concept estimate puts a building at 100 cost units with a general illustrative range of, say, 70 to 150 at feasibility - wide, because scope is a sketch and a brief. At schematic design, with plans and outline specification, the estimate might sit at 108 units within a narrower illustrative band.",
        "By construction documents, measured quantities might support 112 units in a tight band, and tender returns then test that against the market. Notice the estimate moved as information arrived; that is the system working. The failure mode is anchoring on the first 100 and treating every later, better-informed number as an overrun."
      ],
      "callout": "Illustrative figures only: ranges here show the shape of estimate classes in general. Your project's range depends on definition, market and risk, and must be set from its own documents."
    },
    {
      "heading": "What narrows a range, and what does not",
      "paragraphs": [
        "Ranges narrow with coordinated drawings, a settled specification, measured quantities, current supplier and subcontractor pricing, ground investigation, and a brief that stops moving. Contingency then covers residual risk explicitly, shrinking as risks retire.",
        "Ranges do not narrow because a client needs certainty for a funding paper, because a competitor quoted a tighter band, or because the same early number has been repeated in three meetings. Pressure changes presentations, not information. An estimator who tightens a range without new information is selling comfort, not accuracy."
      ]
    },
    {
      "heading": "Accuracy mistakes and how to fix them",
      "paragraphs": [
        "The classic mistakes are quoting a point estimate at concept stage, carrying a parametric rate into detailed design, hiding contingency inside rates where it cannot be managed, and comparing estimates from different stages as if they shared a basis. Each one manufactures a future argument.",
        "Fixes: present early estimates as ranges with basis and exclusions, re-price from quantities as design develops, hold contingency visibly and draw it down as risks close, and reconcile each new estimate against the last so movements are explained by scope, rate or market - never by mystery."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Point estimate at concept stage",
            "Range, basis and exclusions stated"
          ],
          [
            "Parametric rate carried too far",
            "Measured quantities replace drivers"
          ],
          [
            "Contingency buried in rates",
            "Contingency held visibly, drawn down"
          ],
          [
            "Stage estimates compared raw",
            "Reconcile scope, rate and market moves"
          ],
          [
            "Range tightened under pressure",
            "New information first, then narrower band"
          ]
        ]
      }
    },
    {
      "heading": "Using ranges well in decisions",
      "paragraphs": [
        "Feasibility decisions should test the top of the range, not the middle: if the project only works at the optimistic end, it does not yet work. Budget setting should carry contingency matched to stage, and procurement choices should be judged on how they allocate the remaining uncertainty between client and contractor.",
        "Ask any estimator three questions: what class or stage is this estimate, what range should I read it with, and what information would narrow it? Specific answers signal a professional process. A single confident number at concept stage signals the opposite."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What accuracy should a preliminary estimate have?",
      "a": "It depends on design definition. General industry-class concepts give concept-stage estimates the widest ranges and detailed-design estimates the narrowest. Any specific range must be set from your project's documents, market and risk, not from a generic table."
    },
    {
      "q": "What is an estimate class?",
      "a": "A classification of estimates by how defined the project is, from least defined at concept to most defined at detailed design. Classes describe expected range behaviour in general; they are not guarantees for an individual project."
    },
    {
      "q": "Why did our estimate rise as design developed?",
      "a": "Usually because scope became visible: structure, services, finishes and site works that a concept allowance understated. Reconciliation between stages should show whether movement came from scope, rates or market."
    },
    {
      "q": "How much contingency should we carry?",
      "a": "Matched to stage and risk: more at concept, less as design and pricing firm up, held visibly rather than buried in rates. Your cost adviser should tie the allowance to named risks."
    },
    {
      "q": "Can an estimator guarantee final cost?",
      "a": "No honest one can. Measuring and rate transparency are deliverable; final cost also depends on market movement, ground conditions, procurement and client changes. Beware accuracy guarantees with no process behind them."
    }
  ],
  "related": [
    {
      "label": "Preliminary budget estimates",
      "href": "/services/preliminary-budget-estimates/",
      "note": "Stage-appropriate budget estimating."
    },
    {
      "label": "Cost estimating services",
      "href": "/services/cost-estimating/",
      "note": "Priced estimates as design firms up."
    },
    {
      "label": "Estimating accuracy and checking",
      "href": "/guides/estimating-accuracy-checking/",
      "note": "How takeoff checking works."
    },
    {
      "label": "For architects",
      "href": "/for/architects/",
      "note": "Cost checks during design development."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "Estimate accuracy by stage",
      "href": "/guides/estimate-accuracy-by-stage/"
    }
  ]
},
{
  "slug": "/guides/revisions-and-addenda/",
  "title": "Estimating Revisions Addenda: Handling Changes",
  "description": "Estimating revisions addenda handled properly: logging changes, re-measuring impact, protecting the bid and pricing updates fairly.",
  "eyebrow": "Guide",
  "h1": "Estimating revisions addenda: keeping the bid current",
  "intro": [
    "Estimating revisions addenda discipline is what separates a bid priced on the current design from a bid priced on the design as it was last Tuesday. Drawings revise, specifications amend, and addenda land - sometimes hours before submission - and every change has a quantity and price consequence someone must own.",
    "This guide covers how revisions and addenda differ, how to log and measure their impact, and how to protect your bid when changes arrive late. The habits are simple; skipping them is where margin quietly leaks."
  ],
  "sections": [
    {
      "heading": "Estimating revisions addenda: two different animals",
      "paragraphs": [
        "A revision is a reissued drawing or document, usually clouded and delta-tagged to show what changed, with a new revision letter or number. An addendum is a formal amendment to the bid documents issued by the owner or design team during the tender period, which bidders typically must acknowledge on the bid form.",
        "The distinction matters contractually. Revisions inside an addendum are part of the bid basis; a revised drawing floating outside the addendum process may or may not be. Price what the bid documents say you are pricing, and query anything ambiguous before the question deadline."
      ],
      "table": {
        "head": [
          "Change type",
          "How it arrives",
          "Estimator action"
        ],
        "rows": [
          [
            "Drawing revision",
            "Reissued sheet, clouded changes",
            "Re-measure affected items, update register"
          ],
          [
            "Specification amendment",
            "Revised section or addendum text",
            "Check item descriptions and inclusions"
          ],
          [
            "Addendum",
            "Formal issue during tender period",
            "Log, measure impact, acknowledge on bid form"
          ],
          [
            "Clarification / RFI answer",
            "Written response to a query",
            "Confirm whether it changes scope or price"
          ],
          [
            "Alternate added or removed",
            "Addendum or bid form change",
            "Price or withdraw the alternate explicitly"
          ]
        ]
      }
    },
    {
      "heading": "The revision register: your single source of truth",
      "paragraphs": [
        "Keep one register per bid: every drawing and document, its current revision, date received, and whether quantities have been updated to it. When a new issue lands, the register shows instantly which sheets changed and which measured items they touch.",
        "Without a register, teams measure from mixed sets - architectural at revision C, structural at revision B - and produce quantities that match no design that ever existed. The register is five minutes of administration that prevents the most expensive class of estimating error."
      ],
      "bullets": [
        "Every sheet and document logged with revision and date.",
        "Changed sheets flagged against measured items.",
        "Addenda logged with acknowledgement status.",
        "Superseded issues archived, never deleted.",
        "Bid form acknowledgement checked against the log."
      ]
    },
    {
      "heading": "Measuring the impact of a change",
      "paragraphs": [
        "Work the change, not the whole job. Identify affected items from the clouds, revision notes and addendum text; re-measure those items; and record quantity deltas against the previous measure so reviewers see movement, not just new totals. Check knock-on effects: a moved wall changes finishes, services runs, and sometimes structure.",
        "Price deltas from your existing rate build-ups where possible, so the change is valued on the same basis as the original bid. Where an addendum introduces new scope with no rate history, build the rate openly and flag it in review - late scope priced in haste is where errors concentrate."
      ],
      "callout": "Illustrative figures only: an addendum moving 14 door sets and adding 220 linear feet of partition is a small re-measure with a real price. Logged and delta-priced, it takes an hour. Discovered after submission, it takes margin."
    },
    {
      "heading": "Late addenda and bid protection",
      "paragraphs": [
        "Addenda issued close to submission are a known pressure tactic and a genuine project reality. Your protection is process: acknowledge receipt as required, assess impact fast, and decide explicitly whether the change is priced, qualified, or grounds to seek an extension or withdraw. What you must not do is ignore it and hope.",
        "On public bids, failing to acknowledge an addendum can make a bid non-responsive regardless of price. On private bids, unpriced addendum scope becomes a post-award argument you will likely lose, because the documents you acknowledged define the contract."
      ]
    },
    {
      "heading": "Revision mistakes and how to fix them",
      "paragraphs": [
        "The recurring failures: measuring from a superseded set, acknowledging addenda nobody priced, pricing changes with no delta record, and deleting old issues so nobody can prove what changed. Each one converts a manageable change into a dispute about memory.",
        "Fixes are the habits above, owned by one person per bid: register kept current, deltas recorded, acknowledgements matched to pricing, superseded documents archived. If estimating is outsourced, agree in advance how revisions and addenda are charged and turned around, before the first late addendum tests the arrangement."
      ],
      "table": {
        "head": [
          "Mistake",
          "Fix"
        ],
        "rows": [
          [
            "Superseded set measured",
            "Register checked at start and issue"
          ],
          [
            "Addendum acknowledged, not priced",
            "Acknowledgement matched to delta pricing"
          ],
          [
            "Change priced, no delta record",
            "Quantity and price deltas logged"
          ],
          [
            "Old issues deleted",
            "Archive superseded documents"
          ],
          [
            "Revision terms unagreed",
            "Agree update process and charges up front"
          ]
        ]
      }
    },
    {
      "heading": "After submission: revisions do not stop",
      "paragraphs": [
        "Post-bid clarifications, value engineering and contract award all generate further document issues. Keep the register running into contract: the revision you priced, the addenda you acknowledged and the qualifications you stated are your baseline for valuing changes during construction.",
        "Contractors who can show, sheet by sheet, what their price was built on settle variations faster and defend margin better. The register you kept for estimating becomes the evidence file for the whole job."
      ]
    }
  ],
  "faqs": [
    {
      "q": "What is the difference between a revision and an addendum?",
      "a": "A revision is a reissued drawing or document showing changes. An addendum is a formal amendment to the bid documents during the tender period, usually requiring acknowledgement on the bid form. Revisions often arrive inside addenda."
    },
    {
      "q": "Do I have to acknowledge every addendum?",
      "a": "Where the bid form requires it, yes - on public bids, missing acknowledgement can make the bid non-responsive. Acknowledge only what you have logged and assessed, and query anything unclear before the question deadline."
    },
    {
      "q": "How should addendum changes be priced?",
      "a": "Measure the quantity delta, price it from your existing build-ups where possible, and record the movement for review. New scope with no rate history should be built openly and flagged."
    },
    {
      "q": "What if an addendum arrives hours before submission?",
      "a": "Log it, assess impact immediately, and decide explicitly: price it, qualify it, seek an extension, or withdraw. Ignoring late scope is the one option that reliably loses money."
    },
    {
      "q": "Who should own revision control on a bid?",
      "a": "One named person per bid, keeping the register current and matching acknowledgements to pricing. If measuring is outsourced, agree revision handling and charges before work starts."
    }
  ],
  "related": [
    {
      "label": "Get a quote",
      "href": "/get-a-quote/",
      "note": "Agree revision handling up front."
    },
    {
      "label": "Bid estimating support",
      "href": "/services/bid-estimating-support/",
      "note": "Help when addenda land late."
    },
    {
      "label": "Construction bid checklist",
      "href": "/guides/bid-checklist/",
      "note": "Addenda inside the full bid sequence."
    },
    {
      "label": "What to send for a quote",
      "href": "/guides/what-to-send-for-a-quote/",
      "note": "Sending the current set first time."
    }
  ],
  "breadcrumb": [
    {
      "label": "Home",
      "href": "/"
    },
    {
      "label": "Guides",
      "href": "/blog/"
    },
    {
      "label": "Revisions and addenda",
      "href": "/guides/revisions-and-addenda/"
    }
  ]
},
];
