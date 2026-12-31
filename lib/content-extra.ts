import type { PageContent } from "./types";

export const extraPages: PageContent[] = [
  {
    slug: "/disclaimer/",
    title: "Disclaimer | Linden Estimating",
    description:
      "Disclaimer - estimates are opinions based on documents provided, not final cost guarantees. Check assumptions and exclusions before bidding.",
    eyebrow: "Legal",
    h1: "Disclaimer",
    intro: [
      "The information on this website describes our estimating services in general terms. Takeoffs, estimates and bills of quantities we prepare are professional opinions based on the drawings, specification and information provided for each job - they are not guarantees of final construction cost, tender outcome or contract sum.",
    ],
    sections: [
      {
        heading: "Estimates depend on documents provided",
        paragraphs: [
          "We measure from the documents you send. If drawings are incomplete, superseded or inconsistent with the specification, quantities and prices will reflect those documents and the assumptions stated with the work. Always confirm we are working from the current revision and that addenda have been included.",
          "Site conditions, access, existing construction and work by others cannot be verified from drawings alone. Anything not shown in the documents is treated as an assumption or exclusion, listed in writing for you to confirm.",
        ],
      },
      {
        heading: "Costs move after documents are issued",
        paragraphs: [
          "Labour, material and plant rates change with markets, suppliers, region and timing. A priced estimate reflects the rate basis stated at the time of preparation. Before submitting a bid or committing funds, apply your own current rates, margins and risk allowances.",
          "Final pricing decisions remain yours as the business carrying the contract risk. Our documents support those decisions; they do not replace your judgement or your own checks.",
        ],
        bullets: [
          "Check quantities and assumptions before bidding",
          "Confirm exclusions match the scope you intend to offer",
          "Apply your own current rates and margins",
          "Raise queries promptly so documents can be reviewed",
        ],
      },
      {
        heading: "Website content",
        paragraphs: [
          "Guides and articles on this site are general information about estimating practice, not advice for a specific project. Measurement conventions differ between markets - the US, UK, Ireland, Canada and Australia each have their own standards - so confirm the convention that applies to your project before relying on any general guidance.",
          "Links to external resources, where provided, are for convenience. We do not control third-party websites and are not responsible for their content.",
        ],
      },
      {
        heading: "Questions about this disclaimer",
        paragraphs: [
          "If anything here is unclear, email info@lindenestimating.com before sending drawings. The written quote for each job states the scope, inclusions, exclusions and price that govern that job, together with our terms of service.",
        ],
      },
    ],
    faqs: [],
    related: [
      { label: "Terms of Service", href: "/terms/", note: "How quotes, payment and liability work." },
      { label: "Privacy Policy", href: "/privacy-policy/", note: "How enquiries and drawings are handled." },
      { label: "Get a Quote", href: "/get-a-quote/", note: "Fixed written quotes agreed before work starts." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Disclaimer", href: "/disclaimer/" },
    ],
  },
  {
    slug: "/cookie-policy/",
    title: "Cookie Policy | Linden Estimating",
    description:
      "Cookie policy - Linden Estimating keeps cookies minimal, no advertising profiles. What cookies may be used and how to control them.",
    eyebrow: "Legal",
    h1: "Cookie Policy",
    intro: [
      "This page explains how cookies and similar technologies are used on lindenestimating.com. In short: we keep them to the minimum needed for the site to work and to understand general visitor numbers. We do not build advertising profiles and we do not sell data.",
    ],
    sections: [
      {
        heading: "What cookies are",
        paragraphs: [
          "Cookies are small text files a website stores in your browser. They can remember preferences, keep a site secure, or help measure how pages are used. Some are set by the website itself and some by services the website uses, such as analytics.",
        ],
      },
      {
        heading: "Cookie policy - cookies on this site",
        paragraphs: [
          "This is a static website with no accounts and no checkout, so essential cookies are minimal. Our hosting provider may use technical cookies or logs for security and reliability, as is standard for websites.",
          "If analytics tools are enabled, they are used only to understand general visitor numbers and page performance - which pages are read, not who reads them. Analytics cookies, where used, are not used to identify individuals or to target advertising. If our use of cookies changes, this page and our privacy policy will be updated to say so plainly.",
        ],
        bullets: [
          "No advertising or retargeting cookies",
          "No selling or sharing of cookie data for marketing",
          "Analytics, if enabled, for aggregate visitor numbers only",
          "No account or login cookies - there are no accounts",
        ],
      },
      {
        heading: "Controlling cookies",
        paragraphs: [
          "You can block, limit or delete cookies in your browser settings at any time, and the site will continue to work - the pages, guides and contact details do not depend on cookies. Browser help pages explain how to manage cookies for each browser.",
          "Because we do not rely on tracking cookies, there is no cookie wall and no consent banner interrupting your reading. If that ever changes, consent will be asked properly before non-essential cookies are set.",
        ],
      },
      {
        heading: "Questions",
        paragraphs: [
          "Questions about cookies or privacy on this site can be sent to info@lindenestimating.com. Our privacy policy explains how enquiry emails and project drawings are handled.",
        ],
      },
    ],
    faqs: [],
    related: [
      { label: "Privacy Policy", href: "/privacy-policy/", note: "How enquiries, drawings and data are handled." },
      { label: "Disclaimer", href: "/disclaimer/", note: "Estimates as opinions, checks before bidding." },
      { label: "Contact", href: "/contact/", note: "Email us with any question." },
    ],
    breadcrumb: [
      { label: "Home", href: "/" },
      { label: "Cookie Policy", href: "/cookie-policy/" },
    ],
  },
];
