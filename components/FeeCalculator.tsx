"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

// Honest scope-band estimator. It never outputs a price: fee depends on the
// actual drawings, so the result is a complexity band plus what drives it.
export default function FeeCalculator() {
  const [service, setService] = useState("takeoff");
  const [trades, setTrades] = useState(1);
  const [sheets, setSheets] = useState(20);
  const [deadline, setDeadline] = useState("standard");
  const [format, setFormat] = useState("spreadsheet");

  const result = useMemo(() => {
    let score = 0;
    score += service === "boq" ? 3 : service === "priced" ? 2 : service === "budget" ? 1 : 1;
    score += trades >= 8 ? 4 : trades >= 4 ? 3 : trades >= 2 ? 2 : 0;
    score += sheets > 120 ? 4 : sheets > 60 ? 3 : sheets > 25 ? 2 : sheets > 10 ? 1 : 0;
    score += deadline === "rush" ? 2 : deadline === "tight" ? 1 : 0;
    score += format === "tender" ? 2 : format === "marked" ? 1 : 0;
    const band =
      score <= 3 ? "Small scope" : score <= 6 ? "Standard scope" : score <= 9 ? "Large scope" : "Complex scope";
    const drivers: string[] = [];
    if (trades >= 4) drivers.push(`${trades} trades means separate measures and summaries per package.`);
    if (sheets > 60) drivers.push(`${sheets} drawing sheets is a large set to measure and cross-check.`);
    if (service === "boq") drivers.push("A formal bill of quantities needs measured descriptions to your standard, not just totals.");
    if (service === "priced") drivers.push("Pricing adds rate build-ups on top of the measured quantities.");
    if (deadline !== "standard") drivers.push("A tight deadline usually means priority scheduling, which affects the fee.");
    if (format === "tender") drivers.push("Filling a tender bill or bid form exactly as issued takes extra checking time.");
    if (!drivers.length) drivers.push("A single-trade takeoff from a small, clear drawing set is the lightest scope we quote.");
    return { band, drivers };
  }, [service, trades, sheets, deadline, format]);

  return (
    <section className="section band-white" aria-label="Estimating fee calculator">
      <div className="container">
        <div className="section-head rule-head">
          <p className="kicker">Scope estimator</p>
          <h2>Estimate your estimating scope</h2>
          <p>
            This tool gives a scope band, not a price. Your fixed fee is confirmed in
            writing after we see the drawings - that is the only honest way to quote it.
          </p>
        </div>
        <div className="fee-calc">
          <div>
            <label>
              What do you need?
              <select value={service} onChange={(e) => setService(e.target.value)}>
                <option value="takeoff">Quantity takeoff only</option>
                <option value="priced">Takeoff with pricing</option>
                <option value="boq">Bill of quantities</option>
                <option value="budget">Preliminary budget estimate</option>
              </select>
            </label>
            <label>
              Number of trades
              <input type="number" min={1} max={20} value={trades}
                onChange={(e) => setTrades(Math.max(1, Math.min(20, Number(e.target.value) || 1)))} />
            </label>
            <label>
              Drawing sheets in the set
              <input type="number" min={1} max={500} value={sheets}
                onChange={(e) => setSheets(Math.max(1, Math.min(500, Number(e.target.value) || 1)))} />
            </label>
            <label>
              Deadline pressure
              <select value={deadline} onChange={(e) => setDeadline(e.target.value)}>
                <option value="standard">Standard - a week or more</option>
                <option value="tight">Tight - a few days</option>
                <option value="rush">Rush - bid is imminent</option>
              </select>
            </label>
            <label>
              Deliverable format
              <select value={format} onChange={(e) => setFormat(e.target.value)}>
                <option value="spreadsheet">Editable spreadsheet</option>
                <option value="marked">Spreadsheet plus marked plans</option>
                <option value="tender">Tender bill or bid form filled</option>
              </select>
            </label>
          </div>
          <div className="fee-result" aria-live="polite">
            <h3>{result.band}</h3>
            <p>What drives the fee on a job like this:</p>
            <ul>
              {result.drivers.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <p>
              Send the drawings and we reply with one fixed fee and a delivery date
              before any work starts. No hourly meter, no surprises.
            </p>
            <a className="btn btn-primary" href="#quote">Get my fixed quote</a>{" "}
            <Link className="btn btn-outline" href="/pricing/">How pricing works</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
