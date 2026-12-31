import type { Metadata } from "next";
import Link from "next/link";
import SearchClient from "@/components/SearchClient";
import { searchIndex } from "@/lib/search-index";
import { SITE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Search | Linden Estimating",
  description: "Search Linden Estimating services, trades, countries, tools and guides.",
  alternates: { canonical: SITE + "/search/" },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <section className="section">
      <div className="container">
        <nav className="breadcrumbs dark" aria-label="Breadcrumb">
          <Link href="/">Home</Link><span className="sep"> / </span><span aria-current="page">Search</span>
        </nav>
        <h1 className="search-h1">Search Linden Estimating</h1>
        <SearchClient index={searchIndex} />
      </div>
    </section>
  );
}
