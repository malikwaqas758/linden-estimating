"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { SearchEntry } from "@/lib/search-index";

export default function SearchClient({ index }: { index: SearchEntry[] }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return index;
    return index.filter((e) => {
      const hay = `${e.title} ${e.description} ${e.kind}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [query, index]);

  return (
    <div className="search-wrap">
      <label className="search-label" htmlFor="site-search">Search services, trades, countries and guides</label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try: takeoff, electrical, BOQ, Ireland..."
        autoComplete="off"
      />
      <p className="search-count" role="status">
        {results.length} {results.length === 1 ? "result" : "results"}{query ? ` for "${query}"` : ""}
      </p>
      <div className="search-results">
        {results.map((r) => (
          <Link key={r.href} href={r.href} className="search-result">
            <span className="sr-kind">{r.kind}</span>
            <span className="sr-title">{r.title}</span>
            <span className="sr-desc">{r.description}</span>
          </Link>
        ))}
        {results.length === 0 && (
          <p>No matches. Try a trade, a country or a service name - or <Link href="/contact/">ask us by email</Link>.</p>
        )}
      </div>
    </div>
  );
}
