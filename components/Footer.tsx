"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer
      className="py-10 border-t"
      style={{ backgroundColor: "oklch(0.96 0.012 72)", borderColor: "oklch(0.86 0.018 70)" }}
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <p className="text-lg font-normal" style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)" }}>
            Don Grosbeier Painting
          </p>
          <p className="text-xs mt-1" style={{ color: "oklch(0.55 0.030 55)", fontFamily: "'Barlow', sans-serif" }}>
            Stockton, CA · CSLB #640271 · Est. 1991 · (209) 969-8974
          </p>
        </div>
        <div className="flex items-center gap-6">
          {[
            { href: "#services", label: "Services" },
            { href: "#about", label: "About" },
            { href: "#contact", label: "Contact" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs transition-colors duration-200"
              style={{ color: "oklch(0.50 0.030 55)", fontFamily: "'Barlow', sans-serif" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "oklch(0.52 0.090 42)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "oklch(0.50 0.030 55)")}
            >
              {l.label}
            </a>
          ))}
        </div>
        <p className="text-xs" style={{ color: "oklch(0.60 0.020 55)", fontFamily: "'Barlow', sans-serif" }}>
          © {currentYear} Don Grosbeier Painting
        </p>
      </div>
    </footer>
  );
}
