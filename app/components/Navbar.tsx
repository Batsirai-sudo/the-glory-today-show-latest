"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "About Us", href: "#about", hasDropdown: true },
  { label: "Teaching", href: "#teaching", hasDropdown: false },
  { label: "Shop", href: "#shop", hasDropdown: false },
  { label: "God of Prosperity", href: "#god-of-prosperity", hasDropdown: false },
  { label: "Agenda", href: "#agenda", hasDropdown: false },
];

const ListIcon = () => (
  <span
    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
    style={{ backgroundColor: "#e0e0e0" }}
  >
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#555">
      <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
    </svg>
  </span>
);

const ExternalIcon = () => (
  <svg className="w-3.5 h-3.5 flex-shrink-0 opacity-50" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" />
  </svg>
);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handler = () => setLoaded(true);
    window.addEventListener("app-loaded", handler);
    return () => window.removeEventListener("app-loaded", handler);
  }, []);

  const openQuick  = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setQuickOpen(true);
  };
  const closeQuick = () => {
    closeTimer.current = setTimeout(() => setQuickOpen(false), 200);
  };

  return (
    <>
      {/* ── Navbar pill ── */}
      <header
        className="fixed top-4 left-4 right-4 md:top-[28px] md:left-[28px] md:right-[28px] z-50 flex items-stretch h-[68px] overflow-hidden"
        style={{
          background: "linear-gradient(135deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.52) 100%)",
          borderRadius: "40px",
          border: "1px solid rgba(255,255,255,0.07)",
          opacity: loaded ? undefined : 0,
          animation: loaded ? "navSlideIn 0.7s cubic-bezier(0.16,1,0.3,1) 0.05s both" : "none",
        }}
      >
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center pl-6 pr-8 flex-shrink-0">
          <Image
            src="/Logo 4273x1185.png"
            alt="Frontrunners"
            width={148}
            height={41}
            className="object-contain"
            priority
          />
        </Link>

        {/* ── Desktop nav links ── */}
        <nav className="hidden lg:flex items-center flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center gap-1.5 px-4 h-full text-white text-[11px] font-bold uppercase tracking-widest hover:text-gray-300 transition-colors whitespace-nowrap"
            >
              {link.label}
              {link.hasDropdown && (
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </Link>
          ))}
        </nav>

        {/* ── Right panel ── */}
        <div className="hidden lg:flex items-stretch ml-auto">

          {/* Quick Links button — triggers the dropdown that lives outside this header */}
          <div
            className="relative flex items-stretch"
            style={{ marginLeft: "-22px" }}
            onMouseEnter={openQuick}
            onMouseLeave={closeQuick}
          >
            <div
              className="flex items-center gap-2 pl-12 pr-7 h-full cursor-pointer select-none font-black text-[11px] uppercase tracking-widest"
              style={{
                backgroundColor: "#e2e2e2",
                color: "#102E4B",
                clipPath: "polygon(22px 0%, 100% 0%, 100% 100%, 0% 100%)",
              }}
            >
              Quick Links
              <svg
                className={`w-3 h-3 flex-shrink-0 transition-transform duration-200 ${quickOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Giving */}
          <Link
            href="#giving"
            className="flex items-center gap-2.5 pl-12 pr-8 h-full font-black text-sm uppercase tracking-widest text-white hover:brightness-90 transition-all"
            style={{
              background: "linear-gradient(135deg, #7b3587 0%, #3d0a44 100%)",
              clipPath: "polygon(22px 0%, 100% 0%, 100% 100%, 0% 100%)",
              marginLeft: "-22px",
            }}
          >
            <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11 5.5C11 4.12 12.12 3 13.5 3S16 4.12 16 5.5V12h1.5c.28 0 .5.22.5.5v.5h1c.28 0 .5.22.5.5V15c0 2.76-2.24 5-5 5H9c-1.66 0-3-1.34-3-3v-5.5c0-.83.67-1.5 1.5-1.5S9 10.67 9 11.5V5.5c0-.83.67-1.5 1.5-1.5S11 4.67 11 5.5z" />
            </svg>
            Giving
          </Link>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          className="lg:hidden ml-auto mr-5 flex flex-col gap-1.5 justify-center cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>

        {/* ── Mobile menu ── */}
        {menuOpen && (
          <div
            className="absolute top-full left-0 right-0 flex flex-col lg:hidden border-t border-white/10 mt-1"
            style={{ backgroundColor: "rgba(10,10,14,0.97)", borderRadius: "0 0 10px 10px" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-6 py-4 text-white text-xs font-bold uppercase tracking-widest border-b border-white/10 hover:bg-white/5 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#events"
              className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest border-b border-white/10 flex items-center gap-3"
              style={{ color: "#102E4B", backgroundColor: "#e2e2e2" }}
              onClick={() => setMenuOpen(false)}
            >
              <ListIcon /> Events
            </Link>
            <Link
              href="#giving"
              className="px-6 py-4 text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2"
              style={{ background: "linear-gradient(135deg, #7b3587 0%, #3d0a44 100%)" }}
              onClick={() => setMenuOpen(false)}
            >
              Giving
            </Link>
          </div>
        )}
      </header>

      {/* ── Quick Links dropdown — rendered OUTSIDE <header> so the header's
           CSS transform animation doesn't break fixed positioning ── */}
      <div
        onMouseEnter={openQuick}
        onMouseLeave={closeQuick}
        className={`fixed top-[95px] right-4 w-80 z-50 shadow-2xl transition-all duration-150 origin-top ${
          quickOpen
            ? "opacity-100 scale-y-100 pointer-events-auto"
            : "opacity-0 scale-y-95 pointer-events-none"
        }`}
        style={{ backgroundColor: "#f2f2f2" }}
      >
        <div className="py-3">
          <Link
            href="#events"
            className="flex items-center gap-3 px-5 py-3 text-sm font-semibold hover:bg-gray-200 transition-colors"
            style={{ color: "#102E4B" }}
          >
            <ListIcon />
            Events
          </Link>
          <Link
            href="#watch-live"
            className="flex items-center gap-3 px-5 py-3 text-sm font-semibold hover:bg-gray-200 transition-colors"
            style={{ color: "#102E4B" }}
          >
            <ListIcon />
            Watch Live
            <ExternalIcon />
          </Link>
          <Link
            href="#bible-school"
            className="flex items-center gap-3 px-5 py-3 text-sm font-semibold hover:bg-gray-200 transition-colors"
            style={{ color: "#102E4B" }}
          >
            <ListIcon />
            Part-Time Bible School
            <ExternalIcon />
          </Link>
        </div>

        <div className="px-5 pb-2">
          <span
            className="inline-block px-5 py-2 text-white text-[11px] font-black uppercase tracking-widest"
            style={{ background: "linear-gradient(135deg, #7b3587 0%, #3d0a44 100%)" }}
          >
            Books
          </span>
        </div>

        <div className="pb-6">
          <Link
            href="#free-books"
            className="flex items-center px-5 py-3 text-base font-bold hover:bg-gray-200 transition-colors"
            style={{ color: "#102E4B" }}
          >
            Order free books
          </Link>
        </div>
      </div>
    </>
  );
}
