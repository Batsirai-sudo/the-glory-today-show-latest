"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

const links = {
  Ministry: [
    { label: "Teaching", href: "#teaching" },
    { label: "Shop", href: "#shop" },
    { label: "God of Prosperity", href: "#god-of-prosperity" },
    { label: "Agenda", href: "#agenda" },
  ],
  Resources: [
    { label: "Free Books", href: "#books" },
    { label: "Watch Live", href: "#watch-live" },
    { label: "Bible School", href: "#bible-school" },
    { label: "Events", href: "#events" },
  ],
  Connect: [
    { label: "About Us", href: "#about" },
    { label: "Giving", href: "#giving" },
    { label: "YouTube", href: "https://www.youtube.com/@Theglorytodayshow" },
    { label: "Contact", href: "#contact" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="px-4 md:px-6 pb-0 overflow-hidden"
      style={{
        backgroundColor: "#f7f4ee",
        position: "sticky",
        bottom: 0,
        zIndex: 0,
      }}
    >
      {/* ── Footer card ── */}
      <div
        className="rounded-[18px] px-8 md:px-12 pt-12 pb-8"
        style={{ backgroundColor: "#ffffff" }}
      >
        {/* Top row */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 mb-10">

          {/* Left — logo + desc + socials */}
          <ScrollReveal animation="fade-up" className="max-w-xs flex-shrink-0">
            <Image
              src="/Logo 4273x1185.png"
              alt="The Glory Today Show"
              width={148}
              height={41}
              className="object-contain mb-5"
            />
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#666666" }}
            >
              Bold, honest, and purpose-filled media — building a new kind of
              movement that transforms lives through faith in God&apos;s Word.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              <a href="https://www.youtube.com/@Theglorytodayshow" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="#instagram" className="text-gray-400 hover:text-black transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#facebook" className="text-gray-400 hover:text-black transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>
          </ScrollReveal>

          {/* Right — link columns + newsletter */}
          <ScrollReveal animation="fade-up" delay={150} className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(links).map(([category, items]) => (
              <div key={category}>
                <h4
                  className="font-bold text-xs uppercase tracking-widest mb-4"
                  style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#111111" }}
                >
                  {category}
                </h4>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-sm transition-colors duration-200 hover:text-black"
                        style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#888888" }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </ScrollReveal>
        </div>

        {/* ── Newsletter ── */}
        <ScrollReveal animation="fade-up" delay={100}>
        <div
          className="rounded-[14px] px-8 py-7 mb-6 flex flex-col md:flex-row items-center gap-6"
          style={{ backgroundColor: "#f7f4ee" }}
        >
          <div className="flex-1 min-w-0">
            <p
              className="font-bold text-sm mb-1"
              style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#111111" }}
            >
              Stay inspired every week
            </p>
            <p
              className="text-xs"
              style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#888888" }}
            >
              Get faith-filled updates, new episodes and ministry news straight to your inbox.
            </p>
          </div>

          <form
            className="flex items-center gap-2 w-full md:w-auto flex-shrink-0"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 md:w-64 px-4 py-3 text-sm outline-none border rounded-full"
              style={{
                fontFamily: "var(--font-poppins), sans-serif",
                borderColor: "#dddddd",
                backgroundColor: "#ffffff",
                color: "#111111",
              }}
            />
            <button
              type="submit"
              className="flex-shrink-0 px-6 py-3 text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-300 hover:brightness-90"
              style={{
                background: "linear-gradient(135deg, #7b3587 0%, #3d0a44 100%)",
                fontFamily: "var(--font-poppins), sans-serif",
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
        </ScrollReveal>

        {/* Divider */}
        <div className="border-t" style={{ borderColor: "#eeeeee" }} />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6">
          <p className="text-xs" style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#aaaaaa" }}>
            © {new Date().getFullYear()} The Glory Today Show. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((label) => (
              <Link
                key={label}
                href="#"
                className="text-xs transition-colors hover:text-black"
                style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#aaaaaa" }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Ghost brand text ── */}
      <div
        className="relative flex items-end justify-center overflow-hidden select-none pointer-events-none"
        style={{ height: "clamp(80px, 14vw, 180px)" }}
      >
        <span
          className="absolute bottom-[-8%] whitespace-nowrap font-black uppercase leading-none"
          style={{
            fontFamily: "var(--font-antonio), sans-serif",
            fontSize: "clamp(60px, 12vw, 160px)",
            letterSpacing: "0.02em",
            color: "rgba(0,0,0,0.1)",
          }}
        >
          THE GLORY TODAY SHOW
        </span>
        {/* Gradient rising from bottom — white fading upward */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: "linear-gradient(to top, #f7f4ee 0%, transparent 55%)",
          }}
        />
      </div>
    </footer>
  );
}
