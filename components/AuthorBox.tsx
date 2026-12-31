import Link from "next/link";

export default function AuthorBox() {
  return (
    <aside className="author-box" aria-label="About the author">
      <span className="author-mark" aria-hidden="true">L</span>
      <div>
        <p className="author-name">
          Written by <Link href="/about/">Linden Estimating</Link>
        </p>
        <p className="author-bio">
          Linden Estimating is a remote estimating service preparing quantity
          takeoffs, priced estimates and bills of quantities for contractors,
          subcontractors and builders in the US, UK, Ireland, Canada and
          Australia. Our guides come from the documents we measure every week -
          drawings, specifications and tender packs - and we publish no
          credentials or claims we cannot stand behind.
        </p>
      </div>
    </aside>
  );
}
