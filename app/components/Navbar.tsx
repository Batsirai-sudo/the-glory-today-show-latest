"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "About Us", href: "#about", hasDropdown: false },
  { label: "Activities", href: "#activities", hasDropdown: true },
  { label: "Teaching", href: "#teaching", hasDropdown: false },
  { label: "Shop", href: "#shop", hasDropdown: false },
  { label: "Agenda", href: "#agenda", hasDropdown: false },
];

const activitiesColumns = [
  {
    heading: "Services",
    items: [
      { label: "Sunday Service", href: "/events/sunday-service", desc: "Every Sunday, 9am & 11am" },
      { label: "Wednesday Service", href: "/events/wednesday-service", desc: "Every Wednesday, 6:30pm" },
      { label: "Prayer Night", href: "/events/youth-night", desc: "Fridays, 7pm" },
    ],
  },
  {
    heading: "Ministries",
    items: [
      { label: "Youth Ministry", href: "#youth", desc: "Ages 13–25" },
      { label: "Women's Ministry", href: "#womens", desc: "Empowering women of faith" },
      { label: "Men's Ministry", href: "#mens", desc: "Iron sharpens iron" },
      { label: "Children's Ministry", href: "#childrens", desc: "Ages 3–12" },
    ],
  },
  {
    heading: "Events",
    items: [
      { label: "Conferences", href: "#conferences", desc: "Annual & special gatherings" },
      { label: "Outreach Programs", href: "#outreach", desc: "Community impact initiatives" },
      { label: "Worship Nights", href: "#worship-nights", desc: "Intimate praise evenings" },
      { label: "Bible School", href: "#bible-school", desc: "Part-time biblical training" },
    ],
  },
];

type ActivityPreview = { badge: string; headline: string; body: string; cta: string; ctaHref: string };

const activityPreviewMap: Record<string, ActivityPreview> = {
  "Sunday Service":      { badge: "Every Sunday", headline: "Join Us This Sunday", body: "Experience powerful worship and life-changing teaching. Two sessions at 9am & 11am — all are welcome.", cta: "Plan Your Visit", ctaHref: "#sunday-service" },
  "Wednesday Service":   { badge: "Every Wednesday", headline: "Midweek Power Hour", body: "Recharge mid-week with focused prayer and anointed teaching every Wednesday at 6:30pm.", cta: "Learn More", ctaHref: "#wednesday-service" },
  "Prayer Night":        { badge: "Every Friday", headline: "Friday Prayer Night", body: "Intimate evenings of intercession and worship. Come encounter His presence every Friday at 7pm.", cta: "Join Us", ctaHref: "#prayer-night" },
  "Youth Ministry":      { badge: "Ages 13–25", headline: "Youth Ministry", body: "A vibrant community for the next generation — growing in faith, friendship, and God-given purpose.", cta: "Get Involved", ctaHref: "#youth" },
  "Women's Ministry":    { badge: "Ministry", headline: "Women's Ministry", body: "Empowering women to walk boldly in their God-given identity, gifts, and calling.", cta: "Join Us", ctaHref: "#womens" },
  "Men's Ministry":      { badge: "Ministry", headline: "Men's Ministry", body: "Iron sharpens iron. Building men of unshakeable faith, godly character, and kingdom vision.", cta: "Join Us", ctaHref: "#mens" },
  "Children's Ministry": { badge: "Ages 3–12", headline: "Children's Ministry", body: "A safe, fun, and Spirit-filled environment where children discover their identity in Christ.", cta: "Learn More", ctaHref: "#childrens" },
  "Conferences":         { badge: "Special Events", headline: "Conferences", body: "Annual and special gatherings that bring believers together for revival, equipping, and transformation.", cta: "See Schedule", ctaHref: "#conferences" },
  "Outreach Programs":   { badge: "Community", headline: "Community Outreach", body: "Taking the love and power of God beyond the walls of the church into the heart of the community.", cta: "Get Involved", ctaHref: "#outreach" },
  "Worship Nights":      { badge: "Events", headline: "Worship Nights", body: "Intimate evenings of pure praise — no agenda, just His presence. Come as you are and encounter God.", cta: "Find Out More", ctaHref: "#worship-nights" },
  "Bible School":        { badge: "Education", headline: "Part-Time Bible School", body: "Deepen your understanding of the Word with structured, flexible, and Spirit-led biblical training.", cta: "Apply Now", ctaHref: "#bible-school" },
};

const defaultActivityPreview: ActivityPreview = {
  badge: "Get Involved",
  headline: "Find Your Place",
  body: "From Sunday services to outreach programs, there's a place for everyone in our community of faith. Hover over any item to learn more.",
  cta: "View All Activities",
  ctaHref: "#activities",
};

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
  const [activitiesOpen, setActivitiesOpen] = useState(false);
  const [activitiesMobileOpen, setActivitiesMobileOpen] = useState(false);
  const [hoveredActivity, setHoveredActivity] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activitiesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const openActivities = () => {
    if (activitiesTimer.current) clearTimeout(activitiesTimer.current);
    setActivitiesOpen(true);
  };
  const closeActivities = () => {
    activitiesTimer.current = setTimeout(() => setActivitiesOpen(false), 200);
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
          {navLinks.map((link) =>
            link.label === "Activities" ? (
              <div
                key={link.label}
                className="flex items-stretch h-full"
                onMouseEnter={openActivities}
                onMouseLeave={closeActivities}
              >
                <button
                  className={`flex items-center gap-1.5 px-4 h-full text-white text-[11px] font-bold uppercase tracking-widest hover:text-gray-300 transition-colors whitespace-nowrap bg-transparent border-0 cursor-pointer ${activitiesOpen ? "text-gray-300" : ""}`}
                >
                  {link.label}
                  <svg
                    className={`w-3 h-3 flex-shrink-0 transition-transform duration-200 ${activitiesOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            ) : (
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
            )
          )}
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
                backgroundColor: "#ffffff",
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

      </header>

      {/* ── Mobile menu — outside <header> so overflow-hidden doesn't clip it ── */}
      {menuOpen && (
        <div
          className="fixed left-4 right-4 z-40 flex flex-col lg:hidden shadow-2xl"
          style={{
            top: "calc(16px + 68px + 6px)",
            backgroundColor: "rgba(10,10,14,0.97)",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {navLinks.map((link) =>
            link.label === "Activities" ? (
              <div key={link.label} className="border-b border-white/10">
                <button
                  className="w-full flex items-center justify-between px-6 py-4 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-colors bg-transparent border-0 cursor-pointer"
                  onClick={() => setActivitiesMobileOpen(!activitiesMobileOpen)}
                >
                  Activities
                  <svg
                    className={`w-3 h-3 transition-transform duration-200 ${activitiesMobileOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activitiesMobileOpen && (
                  <div className="bg-white/5 pb-2">
                    {activitiesColumns.map((col) => (
                      <div key={col.heading} className="px-6 pt-3">
                        <p className="text-[10px] font-black uppercase tracking-widest mb-1" style={{ color: "#b07fc0" }}>
                          {col.heading}
                        </p>
                        {col.items.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="block py-2 text-[11px] font-semibold text-white/80 hover:text-white transition-colors"
                            onClick={() => setMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="px-6 py-4 text-white text-xs font-bold uppercase tracking-widest border-b border-white/10 hover:bg-white/5 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}
          <Link
            href="#giving"
            className="px-6 py-4 text-white text-xs font-bold uppercase tracking-widest rounded-b-2xl flex items-center gap-2"
            style={{ background: "linear-gradient(135deg, #7b3587 0%, #3d0a44 100%)" }}
            onClick={() => setMenuOpen(false)}
          >
            Giving
          </Link>
        </div>
      )}

      {/* ── Activities mega menu — rendered OUTSIDE <header> ── */}
      <div
        onMouseEnter={openActivities}
        onMouseLeave={closeActivities}
        className={`hidden lg:flex flex-col fixed top-[105px] left-4 right-4 md:left-[28px] md:right-[28px] z-50 shadow-2xl transition-all duration-200 origin-top ${
          activitiesOpen
            ? "opacity-100 scale-y-100 pointer-events-auto"
            : "opacity-0 scale-y-95 pointer-events-none"
        }`}
        style={{
          background: "#ffffff",
          border: "1px solid rgba(0,0,0,0.07)",
          borderRadius: "20px",
        }}
      >
        <div className="flex" style={{ minHeight: "280px" }}>
          {/* ── Left: activity columns ── */}
          <div className="flex-1 px-8 pt-7 pb-6 grid grid-cols-3 gap-6 content-start">
            {activitiesColumns.map((col) => (
              <div key={col.heading}>
                <p
                  className="text-[9px] font-black uppercase tracking-[0.22em] mb-3 pb-2 border-b"
                  style={{ color: "#7b3587", borderColor: "rgba(123,53,135,0.2)" }}
                >
                  {col.heading}
                </p>
                <ul className="space-y-0.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="group flex flex-col py-2 px-2.5 rounded-lg transition-colors duration-75"
                        style={{ backgroundColor: hoveredActivity === item.label ? "rgba(123,53,135,0.1)" : "transparent" }}
                        onMouseEnter={() => setHoveredActivity(item.label)}
                        onMouseLeave={() => setHoveredActivity(null)}
                        onClick={() => { setActivitiesOpen(false); setHoveredActivity(null); }}
                      >
                        <span
                          className="text-[12.5px] font-bold transition-colors duration-75"
                          style={{ color: hoveredActivity === item.label ? "#602a66" : "#1a1a2e" }}
                        >
                          {item.label}
                        </span>
                        <span className="text-[10.5px] mt-0.5 leading-snug" style={{ color: "rgba(0,0,0,0.4)" }}>{item.desc}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* ── Divider ── */}
          <div className="w-px my-6" style={{ backgroundColor: "rgba(0,0,0,0.08)" }} />

          {/* ── Right: preview panel — fixed height to prevent layout shift ── */}
          <div className="w-72 flex-shrink-0 p-6 flex flex-col" style={{ height: "280px" }}>
            {(() => {
              const preview: ActivityPreview = (hoveredActivity ? activityPreviewMap[hoveredActivity] : undefined) ?? defaultActivityPreview;
              return (
                <>
                  {/* Decorative glow card */}
                  <div
                    className="relative rounded-xl overflow-hidden mb-4 flex-shrink-0 flex items-end p-4"
                    style={{ height: "100px", background: "linear-gradient(135deg, #3d0a44 0%, #7b3587 60%, #b07fc0 100%)" }}
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
                    <div className="absolute bottom-0 left-0 w-16 h-16 rounded-full opacity-15" style={{ background: "radial-gradient(circle, #d4a8e0 0%, transparent 70%)", transform: "translate(-30%, 30%)" }} />
                    <span
                      className="relative z-10 text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded"
                      style={{ backgroundColor: "rgba(0,0,0,0.35)", color: "#f0d0f8" }}
                    >
                      {preview.badge}
                    </span>
                  </div>

                  <h3 className="text-[14px] font-black leading-snug mb-1.5 flex-shrink-0" style={{ color: "#1a1a2e" }}>
                    {preview.headline}
                  </h3>
                  <p
                    className="text-[11px] leading-relaxed overflow-hidden flex-shrink-0"
                    style={{ color: "rgba(0,0,0,0.45)", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical" } as React.CSSProperties}
                  >
                    {preview.body}
                  </p>
                  <Link
                    href={preview.ctaHref}
                    className="mt-auto flex items-center gap-1.5 text-[11px] font-black uppercase tracking-widest transition-colors duration-150 hover:opacity-75 flex-shrink-0"
                    style={{ color: "#602a66" }}
                    onClick={() => { setActivitiesOpen(false); setHoveredActivity(null); }}
                  >
                    {preview.cta}
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </>
              );
            })()}
          </div>
        </div>

        {/* ── Bottom CTA bar ── */}
        <div
          className="flex items-center justify-between px-8 py-3.5"
          style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}
        >
          <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: "rgba(0,0,0,0.3)" }}>
            Explore all that God has for you
          </p>
          <Link
            href="#activities"
            className="flex items-center gap-1.5 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-white hover:brightness-110 transition-all"
            style={{ background: "linear-gradient(135deg, #7b3587 0%, #3d0a44 100%)", borderRadius: "6px" }}
            onClick={() => { setActivitiesOpen(false); setHoveredActivity(null); }}
          >
            View All
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>

      {/* ── Quick Links dropdown — rendered OUTSIDE <header> so the header's
           CSS transform animation doesn't break fixed positioning ── */}
      <div
        onMouseEnter={openQuick}
        onMouseLeave={closeQuick}
        className={`hidden lg:block fixed top-[95px] right-4 w-80 z-50 shadow-2xl transition-all duration-150 origin-top ${
          quickOpen
            ? "opacity-100 scale-y-100 pointer-events-auto"
            : "opacity-0 scale-y-95 pointer-events-none"
        }`}
        style={{ backgroundColor: "#f2f2f2" }}
      >
        <div className="py-3">
          <Link
            href="/events"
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

      </div>
    </>
  );
}
