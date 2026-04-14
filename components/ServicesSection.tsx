"use client";

const services = [
  {
    title: "Interior Painting",
    description: "Walls, ceilings, trim, and cabinetry painted with care and precision. Proper prep ensures a finish that lasts.",
  },
  {
    title: "Exterior Painting",
    description: "Protect and beautify the outside of your home or building. Surface prep, priming, and durable topcoats.",
  },
  {
    title: "Sandblasting",
    description: "Surface preparation and restoration for exterior surfaces — removes old paint, rust, and contaminants efficiently.",
  },
  {
    title: "Drywall",
    description: "Installation and repair of drywall to prepare surfaces for a flawless paint finish.",
  },
  {
    title: "Faux Painting",
    description: "Decorative faux finishes that add texture, depth, and custom style to any interior space.",
  },
  {
    title: "Lead Paint Removal",
    description: "Safe detection and removal of lead-based paint in compliance with California regulations. Protecting your family and workers.",
  },
  {
    title: "Plastering",
    description: "Wall and ceiling plastering services for a smooth, durable surface ready for paint.",
  },
  {
    title: "Handyman",
    description: "Light handyman services alongside painting projects — Don handles the small fixes so your project is complete start to finish.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20"
      style={{ backgroundColor: "oklch(0.92 0.014 72)" }}
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "oklch(0.52 0.090 42)", fontFamily: "'Barlow', sans-serif" }}
          >
            What We Offer
          </p>
          <h2
            id="services-heading"
            className="text-3xl md:text-4xl font-normal mb-4"
            style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)" }}
          >
            More Than Just Paint
          </h2>
          <p
            className="text-base leading-relaxed max-w-2xl"
            style={{ color: "oklch(0.40 0.030 55)", fontFamily: "'Barlow', sans-serif" }}
          >
            After 34 years, Don has expanded beyond standard painting to offer specialty services most contractors don&apos;t touch. One call covers your whole project.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="rounded-xl p-5 transition-all duration-200"
              style={{
                backgroundColor: "oklch(0.96 0.012 72)",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px oklch(0.52 0.090 42 / 0.10)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              <div
                className="text-2xl font-normal mb-3"
                style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.86 0.018 70)" }}
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3
                className="text-lg font-normal mb-2"
                style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)" }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.45 0.030 55)", fontFamily: "'Barlow', sans-serif", lineHeight: "1.65" }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ backgroundColor: "oklch(0.38 0.055 210)" }}
        >
          <div>
            <h3
              className="text-xl font-normal text-white mb-2"
              style={{ fontFamily: "'Bellefair', Georgia, serif" }}
            >
              Not sure which service you need?
            </h3>
            <p className="text-sm" style={{ color: "oklch(0.80 0.020 210)", fontFamily: "'Barlow', sans-serif" }}>
              Don gives free estimates. Describe your project and he&apos;ll tell you exactly what it needs.
            </p>
          </div>
          <a
            href="tel:2099698974"
            className="flex-shrink-0 flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-200 active:scale-[0.97]"
            style={{
              backgroundColor: "oklch(0.52 0.090 42)",
              fontFamily: "'Barlow', sans-serif",
              transition: "background-color 200ms cubic-bezier(0.23, 1, 0.32, 1), transform 160ms ease-out",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.38 0.075 42)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.52 0.090 42)")}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.56 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.79A16 16 0 0 0 15.2 16.1l.9-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.68 2.02z" />
            </svg>
            Call for a Free Estimate
          </a>
        </div>
      </div>
    </section>
  );
}
