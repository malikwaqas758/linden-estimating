"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

// Planning aid only. Milestones are worked backwards from the submission
// deadline in working days (Mon-Fri) using the labelled assumptions below.
// This is explicitly NOT a turnaround guarantee: real measuring time depends
// on document completeness, quality and addenda, and any delivery date is
// confirmed in writing after the drawings are seen.

const complexityOptions = [
  { id: "simple", label: "Simple - single trade, clear set", baseDays: 2, reviewDays: 1 },
  { id: "standard", label: "Standard - multi-trade tender", baseDays: 4, reviewDays: 2 },
  { id: "complex", label: "Complex - large or detailed packages", baseDays: 7, reviewDays: 3 },
  { id: "very-complex", label: "Very complex - formal BOQ / many packages", baseDays: 10, reviewDays: 4 },
];

function addWorkingDays(from: Date, days: number): Date {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let remaining = Math.abs(days);
  const step = days < 0 ? -1 : 1;
  while (remaining > 0) {
    d.setDate(d.getDate() + step);
    if (d.getDay() !== 0 && d.getDay() !== 6) remaining -= 1;
  }
  return d;
}

function fmt(d: Date): string {
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function iso(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function BidDeadlinePlanner() {
  const [deadline, setDeadline] = useState("");
  const [trades, setTrades] = useState(4);
  const [sheets, setSheets] = useState(60);
  const [complexity, setComplexity] = useState("standard");
  const [copied, setCopied] = useState(false);

  // Default to 14 calendar days out, set on the client to avoid a
  // server/client render mismatch on the static export.
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    setDeadline(iso(d));
  }, []);

  const result = useMemo(() => {
    const option =
      complexityOptions.find((c) => c.id === complexity) || complexityOptions[1];
    // Labelled planning assumptions for measuring time.
    const tradeDays = Math.max(0, Math.ceil((trades - 2) / 3));
    const sheetDays = Math.max(0, Math.ceil((sheets - 40) / 60));
    const measuringDays = option.baseDays + tradeDays + sheetDays;
    const reviewDays = option.reviewDays;

    if (!deadline) return null;
    const submission = new Date(`${deadline}T12:00:00`);
    if (Number.isNaN(submission.getTime())) return null;

    const reviewStart = addWorkingDays(submission, -reviewDays);
    const measuringEnd = addWorkingDays(reviewStart, -1);
    const measuringStart = addWorkingDays(measuringEnd, -(measuringDays - 1));
    const quoteBy = addWorkingDays(measuringStart, -1);
    const sendBy = addWorkingDays(quoteBy, -1);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const sendPassed = sendBy < today;
    const measuringPassed = measuringStart < today;

    const milestones = [
      {
        label: "Send drawings by",
        date: sendBy,
        note: "Full set plus specification, so scope and fee can be confirmed.",
      },
      {
        label: "Quote confirmation",
        date: quoteBy,
        note: "Scope, format and delivery date agreed in writing before measuring.",
      },
      {
        label: "Measuring window",
        date: measuringStart,
        end: measuringEnd,
        note: `${measuringDays} working days estimated for ${trades} trade${trades === 1 ? "" : "s"} and about ${sheets} sheets.`,
      },
      {
        label: "Review buffer",
        date: reviewStart,
        end: addWorkingDays(submission, -1),
        note: `${reviewDays} working day${reviewDays === 1 ? "" : "s"} for your check of quantities, rates, margin and qualifications.`,
      },
      {
        label: "Submission deadline",
        date: submission,
        note: "Measuring finished and reviewed before this date, not on it.",
      },
    ];

    const summary = [
      "Bid deadline plan - Linden Estimating",
      `Submission deadline: ${fmt(submission)}`,
      `Trades in scope: ${trades}`,
      `Drawing sheets: about ${sheets}`,
      `Complexity: ${option.label}`,
      ...milestones.map(
        (m) =>
          `${m.label}: ${fmt(m.date)}${m.end ? ` to ${fmt(m.end)}` : ""}`,
      ),
      "Planning estimate only - please confirm a fixed quote and delivery date in writing after seeing the drawings.",
    ].join("\n");

    return { milestones, measuringDays, reviewDays, sendPassed, measuringPassed, summary };
  }, [deadline, trades, sheets, complexity]);

  async function copySummary() {
    if (!result) return;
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
      <div className="planner-form">
        <div className="field">
          <label htmlFor="bd-deadline">Bid submission deadline</label>
          <input
            id="bd-deadline"
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="bd-trades">Trades in scope: {trades}</label>
          <input
            id="bd-trades"
            type="range"
            min={1}
            max={20}
            value={trades}
            onChange={(e) => setTrades(Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="bd-sheets">Drawing sheets (about): {sheets}</label>
          <input
            id="bd-sheets"
            type="range"
            min={5}
            max={400}
            step={5}
            value={sheets}
            onChange={(e) => setSheets(Number(e.target.value))}
          />
        </div>
        <div className="field">
          <label htmlFor="bd-complexity">Complexity</label>
          <select
            id="bd-complexity"
            value={complexity}
            onChange={(e) => setComplexity(e.target.value)}
          >
            {complexityOptions.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <p className="planner-note">
          Planning assumptions: working days are Monday to Friday. Measuring
          time starts from a base allowance for the complexity band, plus one
          day per three trades beyond two and one day per sixty sheets beyond
          forty. A review buffer is reserved before submission.
        </p>
      </div>

      <div className="planner-result" aria-live="polite">
        {result ? (
          <>
            <div className="planner-badges">
              <span className="planner-badge">
                Measuring: <strong>{result.measuringDays} working days</strong>
              </span>
              <span className="planner-badge">
                Review buffer: <strong>{result.reviewDays} working days</strong>
              </span>
            </div>
            <h2>Milestone timeline</h2>
            <ul className="check-list">
              {result.milestones.map((m) => (
                <li key={m.label}>
                  <span className="tick" aria-hidden="true">
                    &#10003;
                  </span>
                  <span>
                    <strong>{m.label}:</strong> {fmt(m.date)}
                    {m.end ? ` to ${fmt(m.end)}` : ""} - {m.note}
                  </span>
                </li>
              ))}
            </ul>
            {result.measuringPassed ? (
              <p className="planner-urgency">
                <strong>Timeline warning:</strong> on these assumptions the
                measuring window should already have started. Send the drawings
                today, state which trades matter most, and expect scope to be
                trimmed or split to protect review time.
              </p>
            ) : result.sendPassed ? (
              <p className="planner-urgency">
                <strong>Timeline note:</strong> the send-drawings date has
                passed, but measuring can still fit if documents move now and
                quote confirmation is same-day. Do not let the review buffer
                absorb the delay.
              </p>
            ) : (
              <p className="planner-urgency">
                <strong>Timeline note:</strong> this plan fits, provided
                drawings move by the send-by date and addenda are forwarded as
                they arrive.
              </p>
            )}
            <p className="planner-note">
              This planner is a planning aid, not a turnaround guarantee.
              Document completeness, quality and late addenda change real
              measuring time, so we confirm an actual delivery date in writing
              after seeing your set.
            </p>
            <div className="planner-actions">
              <button type="button" className="btn btn-primary" onClick={copySummary}>
                {copied ? "Copied - paste it into your enquiry" : "Copy milestone summary"}
              </button>
              <Link href="/get-a-quote/" className="btn btn-outline-dark">
                Get a Quote
              </Link>
            </div>
            <pre className="planner-summary">{result.summary}</pre>
          </>
        ) : (
          <p className="planner-note">Choose a submission deadline to see the milestone timeline.</p>
        )}
      </div>
    </div>
  );
}
