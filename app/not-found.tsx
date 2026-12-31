import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Linden Estimating",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner" style={{ padding: "110px 0" }}>
        <span className="kicker">404</span>
        <h1>That page is not on the drawings</h1>
        <p className="page-hero-sub" style={{ marginBottom: 32 }}>
          The page you asked for does not exist. Head back to the homepage or send us
          your drawings for a fixed quote.
        </p>
        <div className="hero-ctas">
          <Link href="/" className="btn btn-primary">Back to Homepage</Link>
          <Link href="/get-a-quote/" className="btn btn-outline">Get a Quote</Link>
        </div>
      </div>
    </section>
  );
}
