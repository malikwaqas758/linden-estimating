"use client";

import { useState } from "react";

const EMAIL = "info@lindenestimating.com";

/**
 * Static-site quote form. There is no backend yet, so submitting composes an
 * email in the visitor's own mail app addressed to info@lindenestimating.com.
 * Nothing is fake-submitted. Swap the submit handler for a form endpoint
 * (for example a serverless function) when one is connected.
 */
export default function QuoteForm({ heading, intro }: { heading?: string; intro?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [fileName, setFileName] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Estimating quote request - ${name || "new enquiry"}`);
    const body = encodeURIComponent(
      [
        `Name / Company: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "-"}`,
        "",
        "Project details:",
        details || "-",
        "",
        fileName
          ? `Drawing file to attach: ${fileName} (please attach it to this email before sending)`
          : "Drawings: I will attach the drawing set or share a download link.",
      ].join("\n")
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="quote-card">
      <div className="quote-side">
        <span className="kicker">Fixed quote first</span>
        <h2>{heading || "Send your drawings, get a fixed quote"}</h2>
        <p>
          {intro ||
            "Tell us what you are bidding and when it is due. We look at the drawings first, then confirm one fixed fee and a delivery date in writing before any work starts."}
        </p>
        <ul className="quote-points">
          <li><span className="tick">&#10003;</span> Fixed fee agreed before work begins, no hourly surprises</li>
          <li><span className="tick">&#10003;</span> Marked plans and a spreadsheet you can check line by line</li>
          <li><span className="tick">&#10003;</span> Your drawings stay confidential, never shared or reused</li>
        </ul>
      </div>
      <form className="quote-form" onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="qf-name">Name / Company <span className="req">*</span></label>
          <input id="qf-name" name="name" type="text" required autoComplete="name" placeholder="Your name or company" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="qf-email">Email <span className="req">*</span></label>
          <input id="qf-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="field full">
          <label htmlFor="qf-phone">Phone</label>
          <input id="qf-phone" name="phone" type="tel" autoComplete="tel" placeholder="Optional, with country code" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div className="field full">
          <label htmlFor="qf-details">Project Details / Message</label>
          <textarea id="qf-details" name="details" placeholder="Project type, location country, trades needed, bid date, and anything the drawings do not show." value={details} onChange={(e) => setDetails(e.target.value)} />
        </div>
        <div className="field full">
          <label htmlFor="qf-file">Project Drawing Upload</label>
          <input id="qf-file" name="drawing" type="file" accept=".pdf,.dwg,.dxf,.zip,.png,.jpg,.jpeg" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} />
        </div>
        <button type="submit" className="btn btn-primary">Request My Fixed Quote</button>
        <p className="form-note">
          This form opens your email app with the details filled in, addressed to{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Attach your drawings to that email, or
          paste a download link in the message. Large drawing sets are welcome by link.
        </p>
      </form>
    </div>
  );
}
