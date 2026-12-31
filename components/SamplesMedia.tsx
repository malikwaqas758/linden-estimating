"use client";

import { useState } from "react";

const PDFS = [
  { file: "/samples/02-concrete.pdf", title: "Concrete takeoff sample", note: "Slab quantities, waste shown openly, rebar totals." },
  { file: "/samples/03-electrical.pdf", title: "Electrical takeoff sample", note: "Device counts, fixtures and conduit lengths by type." },
  { file: "/samples/04-drywall.pdf", title: "Drywall takeoff sample", note: "Board, studs, track and finishing materials." },
  { file: "/samples/05-summary.pdf", title: "Cost summary sample", note: "How trade totals, allowances and exclusions are presented." },
  { file: "/samples/06-process.pdf", title: "Process sample", note: "What happens from drawings received to delivery." },
];

export default function SamplesMedia() {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="section band-white landing-band" id="sample-video" aria-label="Illustrative sample video and downloads">
      <div className="container">
        <div className="section-head rule-head">
          <p className="kicker">Illustrative sample</p>
          <h2>Watch the sample work, then download the sheets</h2>
          <p>
            This is an illustrative sample, not a client project. The video walks through concrete,
            electrical and drywall takeoff sheets so you can judge the format, units and checking
            before sending live drawings.
          </p>
        </div>
        <div className="samples-video">
          {playing ? (
            <video
              src="/samples/linden-estimating-samples-video.mp4"
              poster="/samples/samples-video-poster.jpg"
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
          ) : (
            <button type="button" className="samples-video-poster" onClick={() => setPlaying(true)} aria-label="Play illustrative sample video">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/samples/samples-video-poster.jpg" alt="Illustrative sample takeoff sheets walkthrough" width={1280} height={720} loading="lazy" />
              <span className="samples-play" aria-hidden="true">&#9654;</span>
              <span className="samples-video-label">Play sample walkthrough - 2 min 26 sec</span>
            </button>
          )}
        </div>
        <div className="samples-pdf-grid">
          {PDFS.map((p) => (
            <article className="samples-pdf-card" key={p.file}>
              <p className="kicker">Illustrative sample - PDF</p>
              <h3>{p.title}</h3>
              <p>{p.note}</p>
              <a className="text-link" href={p.file} download>Download PDF</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
