"use client";
import { useState } from "react";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className="sticky top-0 z-50 w-full border-b"
      style={{ backgroundColor: "oklch(0.96 0.012 72)", borderColor: "oklch(0.86 0.018 70)" }}
    >
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex flex-col" aria-label="Don Grosbeier Painting homepage">
          <span className="text-2xl font-normal" style={{ fontFamily: "'Bellefair', Georgia, serif", color: "oklch(0.18 0.025 45)" }}>
            Don Grosbeier Painting
          </span>
          <span className="text-xs tracking-widest uppercase font-medium" style={{ color: "oklch(0.52 0.090 42)", fontFamily: "'Barlow', sans-serif" }}>
            Stockton, CA · Est. 1991
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "oklch(0.45 0.030 55)", fontFamily: "'Barlow', sans-serif" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "oklch(0.52 0.090 42)")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "oklch(0.45 0.030 55)")}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:2099698974"
          className="hidden md:flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-all duration-200"
          style={{ backgroundColor: "oklch(0.52 0.090 42)", fontFamily: "'Barlow', sans-serif" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.38 0.075 42)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.52 0.090 42)")}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.56 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.79A16 16 0 0 0 15.2 16.1l.9-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.68 2.02z" />
          </svg>
          (209) 969-8974
        </a>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="block w-6 h-0.5 transition-all duration-200" style={{ backgroundColor: "oklch(0.18 0.025 45)" }} />
          <span className="block w-6 h-0.5 transition-all duration-200" style={{ backgroundColor: "oklch(0.18 0.025 45)", opacity: open ? 0 : 1 }} />
          <span className="block w-6 h-0.5 transition-all duration-200" style={{ backgroundColor: "oklch(0.18 0.025 45)" }} />
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t px-6 py-4 flex flex-col gap-4" style={{ borderColor: "oklch(0.86 0.018 70)" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-base font-medium py-1" style={{ color: "oklch(0.18 0.025 45)", fontFamily: "'Barlow', sans-serif" }} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="tel:2099698974" className="flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-white mt-2" style={{ backgroundColor: "oklch(0.52 0.090 42)", fontFamily: "'Barlow', sans-serif" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.6 3.42 2 2 0 0 1 3.56 1.25h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.79A16 16 0 0 0 15.2 16.1l.9-.9a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.68 2.02z" />
            </svg>
            Call (209) 969-8974
          </a>
        </div>
      )}
    </header>
  );
}
