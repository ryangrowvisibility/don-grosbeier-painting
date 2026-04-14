"use client";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20"
      style={{ backgroundColor: "oklch(0.92 0.014 72)" }}
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ color: "oklch(0.52 0.090 42)", fontFamily: "'Barlow', sans-serif" }}
            >
              Get in Touch
            </p>
            <h2
              id="contact-heading"
              className="text-3xl md:text-4xl font-normal mb-5"
              style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)" }}
            >
              Let&apos;s Talk About Your Project
            </h2>
            <p
              className="text-base leading-relaxed mb-10"
              style={{ color: "oklch(0.40 0.030 55)", fontFamily: "'Barlow', sans-serif", lineHeight: "1.75" }}
            >
              Call Don directly. He&apos;ll hear about your project, answer your questions, and set up a free estimate — no middlemen, no automated systems.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.52 0.090 42)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.56 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.79A16 16 0 0 0 15.2 16.1l.9-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.68 2.02z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: "oklch(0.55 0.030 55)", fontFamily: "'Barlow', sans-serif" }}>Phone</p>
                  <a
                    href="tel:2099698974"
                    className="text-2xl font-normal transition-colors duration-200"
                    style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)" }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "oklch(0.52 0.090 42)")}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "oklch(0.18 0.025 45)")}
                  >
                    (209) 969-8974
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.52 0.090 42)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: "oklch(0.55 0.030 55)", fontFamily: "'Barlow', sans-serif" }}>Location</p>
                  <p className="text-base font-semibold" style={{ fontFamily: "'Barlow', sans-serif", color: "oklch(0.18 0.025 45)" }}>Stockton, CA 95207</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "oklch(0.52 0.090 42)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: "oklch(0.55 0.030 55)", fontFamily: "'Barlow', sans-serif" }}>Hours</p>
                  <p className="text-base font-semibold" style={{ fontFamily: "'Barlow', sans-serif", color: "oklch(0.18 0.025 45)" }}>7 Days a Week, 7 AM – 7 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: CTA panel */}
          <div className="rounded-2xl p-8" style={{ backgroundColor: "oklch(0.18 0.025 45)" }}>
            <h3
              className="text-2xl font-normal text-white mb-3"
              style={{ fontFamily: "'Bellefair', Georgia, serif" }}
            >
              Ready for Your Free Estimate?
            </h3>
            <p
              className="text-sm mb-8 leading-relaxed"
              style={{ color: "oklch(0.72 0.020 55)", fontFamily: "'Barlow', sans-serif", lineHeight: "1.7" }}
            >
              Don is available 7 days a week. Call to discuss your project, ask about specialty services, or schedule a time for him to take a look.
            </p>

            <a
              href="tel:2099698974"
              className="flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-bold text-white mb-4 transition-all duration-200 active:scale-[0.97]"
              style={{
                backgroundColor: "oklch(0.52 0.090 42)",
                fontFamily: "'Barlow', sans-serif",
                transition: "background-color 200ms cubic-bezier(0.23, 1, 0.32, 1), transform 160ms ease-out",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.38 0.075 42)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.52 0.090 42)")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.56 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.79A16 16 0 0 0 15.2 16.1l.9-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.68 2.02z" />
              </svg>
              Call (209) 969-8974
            </a>

            <p
              className="text-xs text-center flex items-center justify-center gap-1.5 mt-5"
              style={{ color: "oklch(0.55 0.020 210)", fontFamily: "'Barlow', sans-serif" }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              CSLB #640271 · Licensed &amp; Insured · Since 1991
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
