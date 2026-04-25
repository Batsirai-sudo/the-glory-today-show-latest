"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

interface Slide {
  id: number;
  image: string;
  title: string;
  description: string;
  tags: string[];
  subtitle: string;
  episodeHref: string;
  showName: string;
  nextLabel: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: "/One 1600x1200.jpeg",
    title: "A Journey of Faith and Redemption",
    description:
      "We are building a new kind of media movement — bold, honest, and filled with purpose. Welcome to the journey.",
    tags: ["#FaithJourney", "#Transformation", "#GodsLove"],
    subtitle: "From Darkness – To Light",
    episodeHref: "#episode-1",
    showName: "The Glory Today - Show",
    nextLabel: "Absolute Faith",
  },
  {
    id: 2,
    image: "/Two 1500x500.jpeg",
    title: "Absolute Faith",
    description:
      "Step into a journey of unshakeable faith — where God moves and lives are transformed forever.",
    tags: ["#AbsoluteFaith", "#HolySpirit", "#Kingdom"],
    subtitle: "Where God Moves",
    episodeHref: "#episode-2",
    showName: "The Glory Today - Show",
    nextLabel: "A Journey of Faith",
  },
];

const SLIDE_DURATION = 7000;

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [progressKey, setProgressKey] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Wait for loader to finish before running entrance animations
  useEffect(() => {
    const handler = () => setLoaded(true);
    window.addEventListener("app-loaded", handler);
    return () => window.removeEventListener("app-loaded", handler);
  }, []);

  const goTo = useCallback((index: number) => {
    const next = (index + slides.length) % slides.length;
    setCurrent(next);
    setAnimKey((k) => k + 1);
    setProgressKey((k) => k + 1);
  }, []);

  const goNext = useCallback(() => goTo(current + 1), [current, goTo]);
  const goPrev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (slides.length <= 1) return;
    timerRef.current = setTimeout(goNext, SLIDE_DURATION);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, goNext]);

  const slide = slides[current];
  const prevSlide = slides[(current - 1 + slides.length) % slides.length];
  const nextSlide = slides[(current + 1) % slides.length];
  const slideNum  = String(current + 1).padStart(2, "0");
  const multiSlide = slides.length > 1;

  return (
    /* Outer shell — provides the gap from window edges, dark bg shows through */
    <section
      className="relative w-full md:p-4"
      style={{ height: "100svh", minHeight: "640px", backgroundColor: "#f7f4ee" }}
    >
      {/* ── Inner rounded card — everything clips to this ── */}
      <div
        className={`${loaded ? "hero-card-enter" : "opacity-0"} relative w-full h-full overflow-hidden rounded-none md:rounded-[18px]`}
      >

        {/* ── Full-screen background image ── */}
        <Image
          key={slide.image}
          src={slide.image}
          alt={slide.title}
          fill
          priority
          className="object-cover object-center"
        />

        {/* ── Base dark overlay across entire image ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundColor: "rgba(0,0,0,0.50)" }}
        />

        {/* ── Bottom gradient — heavier darkness for text readability ── */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: [
              "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 20%, rgba(0,0,0,0.15) 45%, transparent 65%)",
              "linear-gradient(to right, rgba(0,0,0,0.2) 0%, transparent 50%)",
            ].join(", "),
          }}
        />

        {/* ── Progress bar (very top) ── */}
        <div
          className={`${loaded ? "hero-nav-bar-enter" : "opacity-0"} absolute top-0 left-0 right-0 h-[3px] z-30`}
          style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
        >
          <div
            key={progressKey}
            className="h-full"
            style={{
              backgroundColor: "#602a66",
              animation: `progressBar ${SLIDE_DURATION}ms linear forwards`,
            }}
          />
        </div>

        {/* ── Slide counter — top left ── */}
        <div
          className={`${loaded ? "hero-nav-bar-enter" : "opacity-0"} absolute top-5 left-7 z-20 flex items-center gap-2 select-none`}
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          <span className="text-white/80 text-xs font-semibold tracking-[0.2em]">
            {String(current + 1).padStart(2, "0")}
          </span>
          <div className="w-10 h-[1px] bg-white/25" />
          <span className="text-white/30 text-xs font-light tracking-[0.2em]">
            {String(slides.length).padStart(2, "0")}
          </span>
        </div>

        {/* ── Ghost slide number — right edge ── */}
        <div
          className={`${loaded ? "hero-ghost-enter" : "opacity-0"} absolute right-4 bottom-[19%] pointer-events-none select-none z-10 leading-none`}
          style={{
            fontFamily: "var(--font-antonio), sans-serif",
            fontSize: "clamp(120px, 18vw, 240px)",
            fontWeight: 700,
            color: "rgba(255,255,255,0.05)",
            lineHeight: 1,
          }}
        >
          {slideNum}
        </div>

        {/* ── TITLE + INFO BAR — single container anchored above PREV/NEXT ── */}
        <div
          key={`content-${animKey}`}
          className="slide-enter absolute left-0 right-0 z-20"
          style={{ bottom: "145px" }}
        >
          {/* Title */}
          <div className="px-8 md:px-12 mb-3">
            <h1
              className="slide-title text-white font-bold uppercase"
              style={{
                fontFamily: "var(--font-antonio), sans-serif",
                fontSize: "clamp(1.8rem, 3.5vw, 4.5rem)",
                letterSpacing: "0.04em",
                lineHeight: 1.05,
              }}
            >
              {slide.title}
            </h1>
          </div>

          {/* Info row — description / tags / subtitle / VIEW EPISODE */}
          <div className="flex items-center gap-4 px-8 md:px-12 py-3 flex-wrap border-t border-white/10">
            {/* Description */}
            <p
              className="slide-desc text-white/55 text-xs font-light leading-snug flex-shrink-0 hidden md:block"
              style={{ fontFamily: "var(--font-poppins), sans-serif", maxWidth: "200px" }}
            >
              {slide.description}
            </p>

            {/* Vertical divider */}
            <div className="w-px h-8 bg-white/20 hidden md:block flex-shrink-0" />

            {/* Hashtag pills */}
            <div className="slide-tag flex flex-wrap gap-2 flex-shrink-0">
              {slide.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] text-white/75 px-3 py-1 font-medium tracking-wide"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Vertical divider */}
            <div className="w-px h-8 bg-white/20 hidden lg:block flex-shrink-0" />

            {/* Subtitle */}
            <span
              className="slide-sub text-white/45 text-[11px] font-light tracking-[0.2em] uppercase whitespace-nowrap hidden lg:block flex-shrink-0"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {slide.subtitle}
            </span>

            {/* VIEW EPISODE — far right */}
            <a
              href={slide.episodeHref}
              className="slide-cta group flex items-center gap-2 text-white text-[11px] font-semibold tracking-[0.18em] uppercase border border-white/35 px-5 py-3 hover:bg-white hover:text-black transition-all duration-300 whitespace-nowrap ml-auto flex-shrink-0"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              View Episode
              <svg
                className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                viewBox="0 0 24 24" fill="none" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>

        {/* ── PREV / NEXT bar — tall section at very bottom ── */}
        <div
          className="absolute bottom-0 left-0 right-0 z-20 flex items-stretch"
          style={{ height: "145px" }}
        >
          {/* PREV — left panel with prev slide image */}
          <button
            onClick={goPrev}
            className={`${loaded ? "hero-prev-enter" : "opacity-0"} group relative flex flex-col justify-center items-center w-[38%] text-center transition-all duration-200 border-t border-white/10 overflow-hidden`}
            disabled={!multiSlide}
          >
            {/* Prev slide image background */}
            <Image
              src={prevSlide.image}
              alt={prevSlide.title}
              fill
              className="object-cover object-center"
            />
            {/* Heavy dark overlay */}
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.72)" }} />

            {/* Text */}
            <span
              className="relative z-10 text-white/40 text-[10px] font-semibold tracking-[0.35em] uppercase mb-1.5"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Prev
            </span>
            <span
              className="relative z-10 text-white/80 text-xs font-semibold tracking-[0.15em] uppercase group-hover:text-white transition-colors"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              {prevSlide.showName}
            </span>
          </button>

          {/* NEXT — right panel with next slide image */}
          <button
            onClick={goNext}
            className={`${loaded ? "hero-next-enter" : "opacity-0"} group relative flex items-end justify-between px-8 md:px-12 pb-6 flex-1 transition-all duration-200 border-t border-l border-white/10 overflow-hidden`}
            disabled={!multiSlide}
          >
            {/* Next slide image background */}
            <Image
              src={nextSlide.image}
              alt={nextSlide.title}
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            {/* Dark overlay */}
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.58)" }} />

            {/* Label + NEXT text */}
            <div className="flex flex-col items-start relative z-10">
              <span
                className="text-white/40 text-[10px] font-semibold tracking-[0.3em] uppercase mb-1"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {nextSlide.nextLabel}
              </span>
              <span
                className="text-white font-bold uppercase leading-none group-hover:text-white/80 transition-colors"
                style={{
                  fontFamily: "var(--font-antonio), sans-serif",
                  fontSize: "clamp(3rem, 8vw, 7rem)",
                  letterSpacing: "0.04em",
                  lineHeight: 0.9,
                }}
              >
                NEXT
              </span>
            </div>

            {/* Arrow box */}
            <div className="relative z-10 self-end flex items-center justify-center w-9 h-9 border border-white/30 group-hover:border-white/80 transition-colors flex-shrink-0">
              <svg className="w-3.5 h-3.5 text-white/60 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M7 7h10v10" />
              </svg>
            </div>
          </button>
        </div>

      </div>
      {/* end inner card */}
    </section>
  );
}
