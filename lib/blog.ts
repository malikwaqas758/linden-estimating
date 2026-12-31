import type { Section, Faq } from "./types";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  imageAlt: string;
  intro: string[];
  sections: Section[];
  faqs: Faq[];
  related: { label: string; href: string; note: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "/blog/how-to-read-a-quantity-takeoff/",
    title: "How to Read a Quantity Takeoff | Linden Estimating",
    description:
      "How to read a quantity takeoff line by line - marked plans, units, waste, assumptions and five questions to ask before pricing.",
    h1: "How to Read a Quantity Takeoff Before You Price It",
    date: "2026-12-31",
    readingTime: "6 min read",
    category: "Guides",
    image: "/images/blog-read-takeoff.jpg",
    imageAlt: "How to read a quantity takeoff - marked plans and spreadsheet",
    intro: [
      "Learning how to read a quantity takeoff starts with one idea: it is only useful if you can check it. The spreadsheet total is the least important part - what matters is whether every quantity traces back to a drawing, a unit you price in, and an assumption you agree with. This guide walks through the order we recommend reading a takeoff in, so a mistake is caught at your desk rather than on site.",
      "You do not need estimating software to do this check. You need the marked plans, the quantity sheet, and about twenty focused minutes on the lines that carry the most money.",
    ],
    sections: [
      {
        heading: "How to read a quantity takeoff from the marked plans",
        paragraphs: [
          "Open the marked-up drawings first and flick through every sheet. Colour should show what was measured - walls, floors, ceilings, counts - with nothing large left blank. A blank area on a marked plan is either an exclusion or an oversight, and you want to know which before pricing.",
          "Then pick three quantities at random and find them on the plans. If you can locate each one quickly, the takeoff is auditable. If you cannot, ask for the markup reference before you rely on the numbers.",
        ],
      },
      {
        heading: "Check units against how you actually buy",
        paragraphs: [
          "Quantities should arrive in the units you purchase and install in - square metres or square feet for board and flooring, linear measure for studs, skirting and conduit, counts for devices and doors. A takeoff in the wrong unit forces conversions, and conversions are where quiet errors creep in.",
          "Watch for mixed units inside one trade. Drywall measured by area but framing by length is normal; drywall measured by sheet count with no board size stated is not. The unit column should make the basis obvious on every line.",
        ],
        bullets: [
          "Area items state the surface measured - wall, floor or ceiling",
          "Linear items state what the length covers - run, perimeter or height",
          "Counts state what is included - device only, or device plus box and plate",
          "Volumes state depth or thickness assumptions where they matter",
        ],
      },
      {
        heading: "Separate net quantity from waste and laps",
        paragraphs: [
          "A good takeoff shows the net measured quantity and states whether waste, laps, cutting and breakage are included or left for you to add. Either approach works, but mixing them silently does not - you either double-count waste or forget it entirely.",
          "Our preference is net quantities with the waste basis written beside the trade, so your own waste factors can be applied to match your crew and supplier. If your takeoff includes waste, the percentage should be printed, not buried in the total.",
        ],
      },
      {
        heading: "Read assumptions and exclusions like contract terms",
        paragraphs: [
          "The assumptions list is where bid risk hides. Ceiling heights taken from a section, wall build-ups assumed where details are missing, work by others excluded - each line either protects you or exposes you. Read every assumption and mark the ones you would price differently.",
          "Exclusions deserve the same care. If demolition, disposal, scaffolding or making good are excluded, they still cost somebody money. Decide explicitly whether that somebody is you, and price or qualify accordingly.",
        ],
      },
      {
        heading: "Five questions to ask before you price",
        paragraphs: [
          "Before rates go on, run these five checks. They take minutes and catch most takeoff problems while they are still cheap to fix.",
        ],
        bullets: [
          "Does every large quantity trace to a marked sheet I can find?",
          "Are units the units I buy in, with no hidden conversions?",
          "Is waste included, excluded, or stated as a percentage?",
          "Do the assumptions match the specification and addenda I priced from?",
          "Are exclusions listed, and have I decided who pays for each one?",
        ],
        callout:
          "If a takeoff cannot answer these five questions from its own pages, send it back for clarification before pricing - not after the bid goes in.",
      },
    ],
    faqs: [
      {
        q: "How long should checking a takeoff take?",
        a: "For a single trade, twenty to forty minutes of focused checking on the largest lines is realistic. You are sampling and tracing, not re-measuring the whole job.",
      },
      {
        q: "What if the marked plans and spreadsheet disagree?",
        a: "Trust neither until the estimator confirms which is correct. A mismatch usually means a revision was measured but not exported, or the reverse - both are fixable once spotted.",
      },
      {
        q: "Should waste be included in takeoff quantities?",
        a: "Either way works if it is stated. Net quantities with a written waste basis give you control; included waste is fine when the percentage is printed beside the trade.",
      },
    ],
    related: [
      { label: "Quantity Takeoff Services", href: "/services/quantity-takeoff/", note: "Measured quantities with marked plans you can audit." },
      { label: "Samples", href: "/samples/", note: "See the format a checked takeoff arrives in." },
      { label: "Scope and Deliverables Planner", href: "/tools/scope-planner/", note: "Plan what to order before you send drawings." },
      { label: "BOQ Mistakes That Cost Tenders", href: "/blog/boq-mistakes-that-cost-tenders/", note: "Bill errors that lose tenders, and how to catch them early." },
    ],
  },
  {
    slug: "/blog/what-to-send-an-estimator/",
    title: "What to Send an Estimator for a Quote | Linden",
    description:
      "What to send an estimator for a fixed quote - drawing set, scope notes and deadline details, and what slows a quote down.",
    h1: "What to Send an Estimator So the Quote Comes Back Right",
    date: "2026-12-31",
    readingTime: "5 min read",
    category: "Guides",
    image: "/images/blog-send-estimator.jpg",
    imageAlt: "What to send an estimator - drawings sent from a laptop",
    intro: [
      "Knowing what to send an estimator prevents most slow quotes, which are slow for one reason - the estimator is missing a document or guessing at scope. Send the right pack first time and the fixed fee comes back faster, with fewer assumptions and a scope that matches the bid you actually have to submit.",
      "Here is the pack we ask for, why each piece matters, and the three omissions that cause most of the back-and-forth.",
    ],
    sections: [
      {
        heading: "What to send an estimator - the complete drawing set",
        paragraphs: [
          "Send the full PDF set you are bidding from, including architectural, structural and services sheets for your trade, plus addenda. Partial sets force assumptions, and assumptions written around missing sheets rarely match the final design.",
          "If the set is large, a download link is fine - just make sure it opens without a password or an access request. Tell us the revision or issue date in your message so we can confirm we measured the same documents you priced from.",
        ],
      },
      {
        heading: "Specification and scope letter",
        paragraphs: [
          "Drawings show geometry; the specification decides quality, and quality decides price. Finishes schedules, door schedules, electrical specifications and scope letters all change quantities and rates. Send them even if you think your trade is simple.",
          "If a general contractor issued a scope split or bid form, include it. Quantities grouped to match the bid form save you re-sorting the estimate the night before submission.",
        ],
        bullets: [
          "Full drawing set in PDF, with addenda",
          "Specification sections for your trades",
          "Schedules - doors, finishes, fixtures, equipment",
          "Scope letter or bid form showing how prices must be split",
          "Site photos or existing-conditions notes, if the job is a renovation",
        ],
      },
      {
        heading: "Deadline, location and how you price",
        paragraphs: [
          "Three short lines in your first message prevent most follow-up questions: the bid deadline, the project location and country, and how you want quantities grouped. Location drives units, terminology and measurement standard - CSI divisions in the US, NRM2 in the UK, ARM in Ireland, ASMM in Australia.",
          "If you price by phase, building, floor or alternate, say so up front. Splitting quantities after measuring is possible, but grouping them correctly from the start is cleaner and cheaper.",
        ],
      },
      {
        heading: "The three omissions that slow quotes down",
        paragraphs: [
          "First, missing addenda - the estimator quotes one scope, the addendum changes it, and everything is re-quoted. Second, no deadline - without a bid date, neither side can judge whether the job is even feasible. Third, silent exclusions - if demolition or disposal is by others, say so, or it will be measured and priced into the fee.",
          "None of these need a long email. A short message with the pack attached and those points covered is exactly what an estimator wants to receive.",
        ],
        callout:
          "Short version: full drawings plus addenda, specification, bid form, deadline, location, and how you price. That pack gets a fixed quote first time.",
      },
    ],
    faqs: [
      {
        q: "Can you quote from a partial drawing set?",
        a: "Yes, if you tell us it is partial. We quote for what exists, list what is missing, and state the assumptions made around the gaps.",
      },
      {
        q: "Do I need to send native CAD or BIM files?",
        a: "No. PDF drawings are the standard basis for takeoff. Native files can help on complex geometry, but they are never required for a quote.",
      },
      {
        q: "What if the deadline is very tight?",
        a: "Say so in the first message. We will confirm honestly whether the date is achievable before you commit, rather than promise and miss.",
      },
    ],
    related: [
      { label: "Get a Quote", href: "/get-a-quote/", note: "How the fixed written quote process works." },
      { label: "Pricing", href: "/pricing/", note: "What drives the fee for estimating work." },
      { label: "Scope and Deliverables Planner", href: "/tools/scope-planner/", note: "Build your sending checklist in two minutes." },
      { label: "BOQ Mistakes That Cost Tenders", href: "/blog/boq-mistakes-that-cost-tenders/", note: "Bill errors that lose tenders, and how to catch them early." },
    ],
  },
  {
    slug: "/blog/boq-mistakes-that-cost-tenders/",
    title: "BOQ Mistakes That Cost Tenders | Linden Estimating",
    description:
      "BOQ mistakes that distort tender comparisons - provisional sums, missing preliminaries, unit traps and unpriced items explained.",
    h1: "Bill of Quantities Mistakes That Quietly Cost Tenders",
    date: "2026-12-31",
    readingTime: "6 min read",
    category: "Tendering",
    image: "/images/blog-boq-tender.jpg",
    imageAlt: "BOQ mistakes - tender documents and calculator on a desk",
    intro: [
      "A bill of quantities exists to make tenders comparable - every bidder prices the same measured work, so the lowest compliant price means something. Small BOQ mistakes break that comparison quietly: one bidder allows for an item, another misses it, and the tender result turns on a mistake rather than a price.",
      "These are the errors we look for first when preparing or checking a BOQ, whether it will be priced in the UK to NRM2, in Ireland to ARM, or in Australia to ASMM and ANZSMM.",
    ],
    sections: [
      {
        heading: "BOQ mistakes - provisional sums nobody can compare",
        paragraphs: [
          "Provisional sums are legitimate for genuinely undefined work, but they are often used to park items that could have been measured. The problem is comparison: if every bidder carries the same provisional sum, the tender tells you nothing about who prices that work best, and the final account absorbs the difference later.",
          "Where work can be described and measured, measure it. Keep provisional sums for true unknowns, define what each sum covers, and state how it will be adjusted - otherwise the sum becomes a negotiation waiting to happen.",
        ],
      },
      {
        heading: "Preliminaries squeezed into one line",
        paragraphs: [
          "Site establishment, supervision, temporary services, scaffolding and insurances are real costs that vary by bidder. A BOQ that compresses preliminaries into a single vague item invites each tenderer to interpret it differently, and the cheapest interpretation wins the comparison for the wrong reason.",
          "A structured preliminaries section, following the measurement standard for your market, lets bidders price their actual method - and lets the client see what the price includes.",
        ],
      },
      {
        heading: "Unit traps and quantity errors",
        paragraphs: [
          "The classic traps are mundane: square metres where linear metres were meant, items measured per unit with no unit defined, quantities that ignore laps and waste conventions in the standard, and totals that do not cast. Each one distorts rates when bidders spot it at different times.",
          "A simple discipline prevents most of them - every item description states what is included, every unit matches the standard, and quantities are checked back against the drawings before the BOQ is issued, not after queries arrive.",
        ],
        bullets: [
          "Descriptions state inclusions, not just the headline item",
          "Units follow the measurement standard for the market",
          "Provisional and prime cost sums defined and adjustable",
          "Preliminaries structured, not a single catch-all line",
          "Totals cast and cross-checked before issue",
        ],
      },
      {
        heading: "Unpriced items and silent exclusions",
        paragraphs: [
          "When a bidder leaves items unpriced or quietly excludes scope, the tender sum looks competitive until the exclusions surface. The BOQ cannot force honesty, but it can make gaps visible - clear item structure, a summary that reconciles to the sections, and instructions that unpriced items are deemed included all help.",
          "For bidders, the lesson runs the other way: price every item or qualify explicitly. A silent exclusion discovered after award costs far more than a qualification declared at tender.",
        ],
        callout:
          "A good BOQ makes every bidder price the same job. If two tenderers can read an item two ways, the item - not the tenderer - needs fixing.",
      },
    ],
    faqs: [
      {
        q: "Which measurement standard should our BOQ follow?",
        a: "The standard of the project market - NRM2 in the UK, ARM in Ireland, ASMM or ANZSMM in Australia. Tell us the market and we prepare the bill to that convention.",
      },
      {
        q: "Can a BOQ be prepared from incomplete design?",
        a: "Yes, with provisional quantities and clearly defined provisional sums where design is genuinely undefined. The key is labelling what is measured, what is provisional and what is excluded.",
      },
      {
        q: "Do you price the BOQ as well as measure it?",
        a: "We can prepare the measured bill for your tender team to price, or apply rates where a priced estimate is what you need. The scope is agreed in the written quote.",
      },
    ],
    related: [
      { label: "Bill of Quantities Services", href: "/services/bill-of-quantities/", note: "BOQ preparation to your market standard." },
      { label: "Takeoff vs Estimate vs BOQ", href: "/guides/takeoff-vs-estimate-vs-boq/", note: "Which document your tender actually needs." },
      { label: "Scope and Deliverables Planner", href: "/tools/scope-planner/", note: "Plan deliverables for your next tender." },
    ],
  },
];

export function getPost(slug: string): BlogPost {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Missing blog post ${slug}`);
  return post;
}
