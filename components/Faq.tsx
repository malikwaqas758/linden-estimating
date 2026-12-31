import type { Faq as FaqType } from "@/lib/types";

export default function Faq({ faqs, heading }: { faqs: FaqType[]; heading?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="section band-white">
      <div className="container">
        <div className="section-head rule-head" style={{ maxWidth: 860, marginInline: "auto" }}>
          <h2>{heading || "Frequently asked questions"}</h2>
          <p>Straight answers, no sales talk. Anything else on your mind, ask us with the drawings.</p>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p className="faq-a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
