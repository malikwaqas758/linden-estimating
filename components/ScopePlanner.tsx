"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const projectTypes = ["Residential", "Commercial", "Industrial", "Renovation / fit-out", "Civil / sitework"];
const countries = [
  { name: "United States", standard: "CSI division format, imperial units, USD" },
  { name: "United Kingdom", standard: "NRM2 measurement, metric units, GBP" },
  { name: "Ireland", standard: "ARM measurement, metric units, EUR" },
  { name: "Canada", standard: "ICI conventions, units as documented, CAD" },
  { name: "Australia", standard: "ASMM / ANZSMM measurement, metric units, AUD" },
];
const goals = [
  { id: "takeoff", label: "Measured quantities only (takeoff)" },
  { id: "priced", label: "Priced estimate ready to bid" },
  { id: "boq", label: "Bill of quantities for tender" },
  { id: "budget", label: "Budget / feasibility numbers" },
];

export default function ScopePlanner() {
  const [projectType, setProjectType] = useState(projectTypes[1]);
  const [country, setCountry] = useState(countries[0].name);
  const [goal, setGoal] = useState(goals[1].id);
  const [trades, setTrades] = useState(4);
  const [pages, setPages] = useState(40);
  const [deadline, setDeadline] = useState(10);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const standard = countries.find((c) => c.name === country)?.standard || "";
    const score = trades * 2 + Math.min(pages / 10, 12) + (goal === "boq" ? 4 : goal === "priced" ? 3 : 1);
    const complexity = score < 12 ? "Straightforward" : score < 24 ? "Moderate" : score < 36 ? "Detailed" : "Complex";
    const urgency =
      deadline <= 3 ? "Very tight - send drawings today and state the bid date in the first line."
      : deadline <= 7 ? "Tight - send the full pack first time to avoid follow-up rounds."
      : "Comfortable - still send addenda as they arrive so scope stays current.";

    const deliverables: string[] = [];
    if (goal === "takeoff") deliverables.push("Quantity spreadsheet grouped by trade, in units you buy in", "Colour-marked plans showing every measured item", "Assumptions and exclusions list");
    if (goal === "priced") deliverables.push("Priced estimate with labour, material and plant build-ups", "Quantity spreadsheet behind every priced line", "Colour-marked plans and assumptions list", "Exclusions and qualifications ready for your bid letter");
    if (goal === "boq") deliverables.push(`Measured bill of quantities to ${standard.split(",")[0]}`, "Preliminaries section and defined provisional sums", "Summary reconciling to section totals", "Assumptions, exclusions and tender queries list");
    if (goal === "budget") deliverables.push("Budget estimate by element or trade with rate basis stated", "Key quantity drivers and sensitivity notes", "Assumptions and exclusions for the next design stage");
    if (trades >= 6) deliverables.push("Trade-by-trade summary so packages can be let separately");
    if (pages >= 80) deliverables.push("Drawing register confirming every sheet measured, by revision");

    const toSend = [
      "Full drawing set in PDF, including addenda",
      "Specification sections for the trades in scope",
      "Bid form or scope letter, if prices must split a certain way",
      `Project location (${country}) and bid deadline (${deadline} days)`,
      trades > 1 ? `List of the ${trades} trades to include - and any to exclude` : "Confirmation of the single trade in scope",
      "Schedules - doors, finishes, fixtures or equipment, where relevant",
    ];

    const summary = [
      "Estimating enquiry - Linden Estimating",
      `Project type: ${projectType}`,
      `Country: ${country} (${standard})`,
      `Needed: ${goals.find((g) => g.id === goal)?.label}`,
      `Trades in scope: ${trades}`,
      `Drawing pages: about ${pages}`,
      `Bid deadline: in ${deadline} days`,
      `Complexity band (planner): ${complexity}`,
      "Drawings attached / link to follow. Please confirm a fixed quote and delivery date in writing.",
    ].join("\n");

    return { standard, complexity, urgency, deliverables, toSend, summary };
  }, [projectType, country, goal, trades, pages, deadline]);

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(result.summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="planner">
      <form className="planner-form" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label htmlFor="pl-type">Project type</label>
          <select id="pl-type" value={projectType} onChange={(e) => setProjectType(e.target.value)}>
            {projectTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="pl-country">Project country</label>
          <select id="pl-country" value={country} onChange={(e) => setCountry(e.target.value)}>
            {countries.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="pl-goal">What do you need?</label>
          <select id="pl-goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
            {goals.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="pl-trades">Trades in scope: {trades}</label>
          <input id="pl-trades" type="range" min={1} max={16} value={trades} onChange={(e) => setTrades(Number(e.target.value))} />
        </div>
        <div className="field">
          <label htmlFor="pl-pages">Drawing pages (about): {pages}</label>
          <input id="pl-pages" type="range" min={5} max={200} step={5} value={pages} onChange={(e) => setPages(Number(e.target.value))} />
        </div>
        <div className="field">
          <label htmlFor="pl-deadline">Days until bid deadline: {deadline}</label>
          <input id="pl-deadline" type="range" min={1} max={60} value={deadline} onChange={(e) => setDeadline(Number(e.target.value))} />
        </div>
      </form>

      <div className="planner-result" aria-live="polite">
        <div className="planner-badges">
          <span className="planner-badge">Complexity: <strong>{result.complexity}</strong></span>
          <span className="planner-badge">{result.standard}</span>
        </div>
        <h2>Recommended deliverables</h2>
        <ul className="check-list">
          {result.deliverables.map((d) => <li key={d}><span className="tick" aria-hidden="true">&#10003;</span>{d}</li>)}
        </ul>
        <h2>Send these for a fixed quote</h2>
        <ul className="check-list">
          {result.toSend.map((d) => <li key={d}><span className="tick" aria-hidden="true">&#10003;</span>{d}</li>)}
        </ul>
        <p className="planner-urgency"><strong>Deadline note:</strong> {result.urgency}</p>
        <p className="planner-note">
          This planner scopes the work - it does not price it. Fees depend on the actual
          documents, so we confirm one fixed quote in writing after seeing the drawings.
        </p>
        <div className="planner-actions">
          <button type="button" className="btn btn-primary" onClick={copySummary}>
            {copied ? "Copied - paste it into your email" : "Copy enquiry summary"}
          </button>
          <Link href="/get-a-quote/" className="btn btn-outline-dark">Get a Quote</Link>
        </div>
        <pre className="planner-summary">{result.summary}</pre>
      </div>
    </div>
  );
}
