"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function TeachingSection() {
  return (
    <section
      className="py-20 px-6 md:px-16 lg:px-24"
      style={{ backgroundColor: "#f7f4ee" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

        {/* ── Left: overlapping images ── */}
        <ScrollReveal animation="slide-left" className="relative flex-shrink-0 w-full lg:w-[480px]" style={{ height: "500px" }}>
          {/* Large main image — bottom-right */}
          <div
            className="absolute"
            style={{
              top: "60px",
              left: "170px",
              right: 0,
              bottom: 0,
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <Image
              src="/One 1600x1200.jpeg"
              alt="The Glory Today Show"
              fill
              className="object-cover"
            />
          </div>

          {/* Small image — top-left, overlapping */}
          <div
            className="absolute z-10"
            style={{
              top: 0,
              left: 0,
              width: "210px",
              height: "320px",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: "4px 4px 24px rgba(0,0,0,0.12)",
            }}
          >
            <Image
              src="/Two 1500x500.jpeg"
              alt="Ministry"
              fill
              className="object-cover"
            />
          </div>
        </ScrollReveal>

        {/* ── Right: text content ── */}
        <ScrollReveal animation="slide-right" delay={150} className="flex-1 max-w-xl">

          {/* Heading */}
          <h2
            className="font-black leading-tight mb-3"
            style={{
              fontFamily: "var(--font-antonio), sans-serif",
              fontSize: "clamp(2.6rem, 4.5vw, 3.8rem)",
              color: "#111111",
              letterSpacing: "-0.01em",
            }}
          >
            Bringing the Gospel<br />
            to Every{" "}
            <span className="relative inline-block">
              Nation
              <span
                className="absolute left-0 right-0"
                style={{
                  bottom: "-5px",
                  height: "4px",
                  backgroundColor: "#0099aa",
                  borderRadius: "2px",
                }}
              />
            </span>
          </h2>

          <div className="mt-7" />

          {/* Body */}
          <p
            className="text-base leading-relaxed mb-10"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              color: "#555555",
            }}
          >
            As we are refreshed by the power of God's Word, we become a
            movement that transforms lives around the world. We believe in
            bold, honest media filled with purpose — pointing people toward
            faith, freedom, and the fullness of God's Kingdom. Discover what
            The Glory Today Show is all about.
          </p>

          {/* CTA */}
          <a
            href="#about"
            className="inline-flex items-center gap-3 font-bold text-sm"
            style={{
              fontFamily: "var(--font-poppins), sans-serif",
              color: "#111111",
            }}
          >
            About Us
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2"
              style={{ borderColor: "#111111" }}
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </a>

        </ScrollReveal>
      </div>
    </section>
  );
}
