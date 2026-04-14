"use client";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20"
      style={{ backgroundColor: "oklch(0.96 0.012 72)" }}
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Left: Story (3 cols) */}
          <div className="md:col-span-3">
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "oklch(0.52 0.090 42)", fontFamily: "'Barlow', sans-serif" }}
            >
              The Craftsman Behind the Work
            </p>
            <h2
              id="about-heading"
              className="text-3xl md:text-4xl font-normal mb-6"
              style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)" }}
            >
              Don Grosbeier. 34 Years. Stockton.
            </h2>
            <div
              className="space-y-5 text-base leading-relaxed"
              style={{ color: "oklch(0.40 0.030 55)", fontFamily: "'Barlow', sans-serif", lineHeight: "1.75" }}
            >
              <p>
                Don Grosbeier has been painting Stockton homes and commercial properties since 1991. What started as a trade has grown into a 34-year reputation built on showing up, doing the work right, and leaving every surface better than he found it.
              </p>
              <p>
                As a sole proprietor, Don handles every project personally — no crews of strangers, no inconsistent results. When you hire Don Grosbeier Painting, you get Don. That&apos;s the difference 34 years makes.
              </p>
              <p>
                His specialty services go beyond what most painters offer: sandblasting for exterior restoration, EPA-compliant lead paint detection and removal, faux finishing, plastering, and drywall — all under one license.
              </p>
            </div>

            <blockquote
              className="mt-8 pl-5 text-lg font-normal italic"
              style={{
                borderLeft: "2px solid oklch(0.86 0.018 70)",
                fontFamily: "'Bellefair', Georgia, serif",
                color: "oklch(0.52 0.090 42)",
                lineHeight: "1.6",
              }}
            >
              &ldquo;Quality paint work — exactly what you want from a local craftsman.&rdquo;
              <footer className="text-sm font-medium mt-2 not-italic" style={{ color: "oklch(0.55 0.030 55)", fontFamily: "'Barlow', sans-serif" }}>
                — Google Review
              </footer>
            </blockquote>
          </div>

          {/* Right: Credentials (2 cols) */}
          <div className="md:col-span-2 space-y-5">
            {/* License */}
            <div
              className="rounded-2xl p-6"
              style={{ backgroundColor: "oklch(0.18 0.025 45)" }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.52 0.090 42)" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <polyline points="9 12 11 14 15 10" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Barlow', sans-serif" }}>CSLB Licensed &amp; Insured</p>
                  <p className="text-xs font-mono mt-0.5" style={{ color: "oklch(0.72 0.025 210)" }}>License #640271 — Active</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "oklch(0.72 0.025 210)", fontFamily: "'Barlow', sans-serif" }}>
                Painting and Decorating contractor license issued by the California Contractors State License Board. Sole ownership — fully insured.
              </p>
            </div>

            {/* Key facts */}
            <div className="rounded-2xl p-6" style={{ backgroundColor: "oklch(0.90 0.030 68)" }}>
              <h3 className="text-base font-normal mb-4" style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)" }}>
                By the Numbers
              </h3>
              <div className="space-y-3">
                {[
                  { label: "Years in Business", value: "34" },
                  { label: "In Business Since", value: "1991" },
                  { label: "Services", value: "8 Specialty Services" },
                  { label: "Available", value: "7 Days, 7am–7pm" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center text-sm py-1.5" style={{ borderBottom: "1px solid oklch(0.86 0.018 70)" }}>
                    <span style={{ color: "oklch(0.45 0.030 55)", fontFamily: "'Barlow', sans-serif" }}>{label}</span>
                    <span className="font-semibold" style={{ color: "oklch(0.18 0.025 45)", fontFamily: "'Barlow', sans-serif" }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Free estimate */}
            <div className="rounded-2xl p-5" style={{ backgroundColor: "oklch(0.52 0.090 42)" }}>
              <p className="text-sm font-semibold text-white mb-1" style={{ fontFamily: "'Barlow', sans-serif" }}>Free Estimates Available</p>
              <p className="text-xs text-white/80" style={{ fontFamily: "'Barlow', sans-serif" }}>Cash payment accepted. Call to discuss your project.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
