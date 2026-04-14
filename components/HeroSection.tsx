"use client";

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: "oklch(0.96 0.012 72)" }}
      aria-label="Hero"
    >
      {/* Diagonal accent band */}
      <div
        className="absolute inset-y-0 right-0 w-2/5 pointer-events-none"
        style={{
          background: "oklch(0.90 0.030 68)",
          clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          {/* Year badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-8"
            style={{
              backgroundColor: "oklch(0.52 0.090 42)",
              color: "white",
              fontFamily: "'Barlow', sans-serif",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            CSLB License #640271 · Since 1991
          </div>

          {/* Headline — Bellefair is designed for large display, elegant and refined */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-normal leading-none mb-4"
            style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)", letterSpacing: "-0.01em" }}
          >
            34 Years of
          </h1>
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-normal leading-none mb-8"
            style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.52 0.090 42)", letterSpacing: "-0.01em" }}
          >
            Quality Painting
          </h1>

          <p
            className="text-lg leading-relaxed mb-8 max-w-xl"
            style={{ color: "oklch(0.40 0.030 55)", fontFamily: "'Barlow', sans-serif", lineHeight: "1.75", fontWeight: 400 }}
          >
            Don Grosbeier has been painting Stockton homes and buildings since 1991.
            Interior, exterior, sandblasting, lead paint removal, and more —
            done right, every time.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-8 mb-10">
            {[
              { value: "34", unit: "Years", label: "in Business" },
              { value: "8", unit: "", label: "Services Offered" },
              { value: "#640271", unit: "", label: "CSLB License" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span
                  className="text-3xl font-normal leading-none"
                  style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)" }}
                >
                  {stat.value}
                  {stat.unit && <span className="text-xl ml-0.5">{stat.unit}</span>}
                </span>
                <span className="text-xs font-medium tracking-wide mt-1" style={{ color: "oklch(0.52 0.030 55)", fontFamily: "'Barlow', sans-serif" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:2099698974"
              className="flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-base font-semibold text-white transition-all duration-200 active:scale-[0.97]"
              style={{
                backgroundColor: "oklch(0.52 0.090 42)",
                fontFamily: "'Barlow', sans-serif",
                transition: "background-color 200ms cubic-bezier(0.23, 1, 0.32, 1), transform 160ms ease-out",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.38 0.075 42)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.52 0.090 42)")}
              aria-label="Call Don Grosbeier Painting at (209) 969-8974"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.56 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.79A16 16 0 0 0 15.2 16.1l.9-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.68 2.02z" />
              </svg>
              Call (209) 969-8974
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-base font-semibold transition-all duration-200 active:scale-[0.97]"
              style={{
                border: "1.5px solid oklch(0.86 0.018 70)",
                color: "oklch(0.18 0.025 45)",
                fontFamily: "'Barlow', sans-serif",
                transition: "border-color 200ms, transform 160ms ease-out",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "oklch(0.52 0.090 42)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "oklch(0.86 0.018 70)")}
            >
              Free Estimate
            </a>
          </div>

          <p className="mt-5 text-sm flex items-center gap-1.5" style={{ color: "oklch(0.50 0.030 55)", fontFamily: "'Barlow', sans-serif" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            7 days a week, 7:00 AM – 7:00 PM
          </p>
        </div>
      </div>
    </section>
  );
}
