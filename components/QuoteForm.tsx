"use client";

import { useRef, useState } from "react";

const EMAIL = "info@lindenestimating.com";
const ENDPOINT = "https://linden-quote-form.lindenestimating.workers.dev";

/**
 * Quote form backed by the Linden Estimating Cloudflare Worker
 * (linden-quote-form), which emails the enquiry to info@lindenestimating.com
 * with the drawing attached. If the Worker is unreachable the visitor is
 * shown the email address as a fallback - nothing is fake-submitted.
 */
export default function QuoteForm({ heading, intro }: { heading?: string; intro?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("message", String(data.get("details") || ""));
    data.delete("details");
    data.set("page", window.location.pathname);
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) throw new Error("send failed");
      setStatus("success");
      form.reset();
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      if (Array.isArray(w.dataLayer)) {
        w.dataLayer.push({ event: "request_quote_success", page: window.location.pathname });
      }
    } catch {
      setStatus("error");
    }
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
      <form className="quote-form" onSubmit={onSubmit} ref={formRef}>
        <div className="field">
          <label htmlFor="qf-name">Name / Company <span className="req">*</span></label>
          <input id="qf-name" name="name" type="text" required autoComplete="name" placeholder="Your name or company" />
        </div>
        <div className="field">
          <label htmlFor="qf-email">Email <span className="req">*</span></label>
          <input id="qf-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </div>
        <div className="field">
          <label htmlFor="qf-phone">Phone</label>
          <input id="qf-phone" name="phone" type="tel" autoComplete="tel" placeholder="Optional, with country code" />
        </div>
        <div className="field">
          <label htmlFor="qf-file">Project Drawing Upload</label>
          <input id="qf-file" name="drawing" type="file" accept=".pdf,.dwg,.dxf,.zip,.png,.jpg,.jpeg" />
        </div>
        <div className="field full">
          <label htmlFor="qf-details">Project Details / Message</label>
          <textarea id="qf-details" name="details" placeholder="Project type, location country, trades needed, bid date, and anything the drawings do not show." />
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Request My Fixed Quote"}
        </button>
        {status === "success" && (
          <p className="form-note" role="status">
            Thank you - your quote request has been sent. We will reply to your email with a fixed
            fee and delivery date after looking at the drawings.
          </p>
        )}
        {status === "error" && (
          <p className="form-note" role="alert">
            Sorry, the form could not send just now. Please email your drawings directly to{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and we will pick it up from there.
          </p>
        )}
        {status !== "success" && status !== "error" && (
          <p className="form-note">
            Attach your drawings above, or paste a download link in the message. Large drawing
            sets are welcome by link. Prefer email? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        )}
      </form>
    </div>
  );
}
