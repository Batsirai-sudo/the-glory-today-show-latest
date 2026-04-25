"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import CustomYTPlayer from "./CustomYTPlayer";
import ScrollReveal from "./ScrollReveal";

const videos = [
  {
    id: "2SicMJlXtB4",
    title: "A Journey of Faith and Redemption",
    subtitle: "From Darkness — to Light",
    episode: "01",
  },
  {
    id: "r8YVhZIB_4I",
    title: "Absolute Faith",
    subtitle: "Triumph Over Trials",
    episode: "02",
  },
  {
    id: "-rANGPr95rk",
    title: "Choices & Consequences",
    subtitle: "The Future of Our Children",
    episode: "03",
  },
  {
    id: "JWea9k8kkuo",
    title: "Coming Revival in Holland",
    subtitle: "Revival — A New Wave",
    episode: "04",
  },
  {
    id: "7ekGSW60U8w",
    title: "The Glory Today Show",
    subtitle: "Faith · Power · Kingdom",
    episode: "05",
  },
];

export default function VideoSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [featured, ...rest] = videos;

  const activeVideo = videos.find((v) => v.id === activeId) ?? null;
  const activeIndex = videos.findIndex((v) => v.id === activeId);

  function openVideo(id: string) {
    setActiveId(id);
    setTimeout(() => setVisible(true), 10);
    document.body.style.overflow = "hidden";
  }

  function closeVideo() {
    setVisible(false);
    setTimeout(() => {
      setActiveId(null);
      document.body.style.overflow = "";
    }, 350);
  }

  function navigate(dir: 1 | -1) {
    const next = videos[(activeIndex + dir + videos.length) % videos.length];
    setActiveId(next.id);
  }

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!activeId) return;
      if (e.key === "Escape") closeVideo();
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowLeft") navigate(-1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeId, activeIndex]);

  const active = activeId; // keep grid code unchanged

  return (
    <section
      className="relative py-20 px-4 md:px-8"
      style={{ background: "linear-gradient(160deg, #1a0520 0%, #0b0212 40%, #050c14 100%)" }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow */}
      <div className="absolute top-20 left-20 w-96 h-96 rounded-full blur-[140px] pointer-events-none" style={{ backgroundColor: "rgba(96,42,102,0.18)" }} />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full blur-[120px] pointer-events-none" style={{ backgroundColor: "rgba(185,140,72,0.06)" }} />

      <div className="relative max-w-7xl mx-auto">

        {/* ── Header ── */}
        <ScrollReveal animation="fade-up" className="flex items-center justify-between mb-12 pb-6 border-b border-white/[0.07]">
          <div>
            <span
              className="inline-block text-[10px] font-bold tracking-[0.35em] uppercase mb-3 px-3 py-1"
              style={{
                color: "#b98c48",
                border: "1px solid rgba(185,140,72,0.35)",
                fontFamily: "var(--font-poppins), sans-serif",
              }}
            >
              Watch Now
            </span>
            <h2
              className="font-black uppercase leading-none"
              style={{
                fontFamily: "var(--font-antonio), sans-serif",
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                letterSpacing: "0.03em",
                color: "#ffffff",
              }}
            >
              Latest{" "}
              <span style={{ color: "#b98c48" }}>Episodes</span>
            </h2>
          </div>

          <a
            href="https://www.youtube.com/@Theglorytodayshow"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 hover:bg-white/10 group"
            style={{
              border: "1px solid rgba(255,255,255,0.15)",
              fontFamily: "var(--font-poppins), sans-serif",
            }}
          >
            <span
              className="flex items-center justify-center w-7 h-7 rounded-full flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #7b3587 0%, #3d0a44 100%)" }}
            >
              <svg className="w-3.5 h-3.5 text-white translate-x-[1px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="text-white text-xs font-bold uppercase tracking-[0.2em] group-hover:text-white/80 transition-colors">
              All Episodes
            </span>
          </a>
        </ScrollReveal>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

          {/* Featured card — large */}
          <ScrollReveal animation="fade-up" delay={100} className="lg:col-span-7">
          <button
            onClick={() => openVideo(featured.id)}
            className="group relative w-full rounded-2xl overflow-hidden text-left cursor-pointer"
            style={{ aspectRatio: "16/10" }}
          >
            <Image
              src={`https://img.youtube.com/vi/${featured.id}/maxresdefault.jpg`}
              alt={featured.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Dark vignette */}
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(5,2,10,0.95) 0%, rgba(5,2,10,0.4) 45%, rgba(5,2,10,0.1) 100%)" }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to right, rgba(5,2,10,0.5) 0%, transparent 60%)" }}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300" />

            {/* Episode number ghost */}
            <span
              className="absolute top-4 right-5 font-black leading-none select-none pointer-events-none"
              style={{
                fontFamily: "var(--font-antonio), sans-serif",
                fontSize: "clamp(5rem, 10vw, 8rem)",
                color: "rgba(255,255,255,0.05)",
                lineHeight: 1,
              }}
            >
              {featured.episode}
            </span>

            {/* Episode pill */}
            <div className="absolute top-5 left-5">
              <span
                className="text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1.5 rounded-full"
                style={{
                  background: "linear-gradient(135deg, rgba(185,140,72,0.25), rgba(185,140,72,0.1))",
                  border: "1px solid rgba(185,140,72,0.4)",
                  color: "#b98c48",
                  fontFamily: "var(--font-poppins), sans-serif",
                  backdropFilter: "blur(8px)",
                }}
              >
                Episode {featured.episode}
              </span>
            </div>

            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: "rgba(255,255,255,0.12)",
                  border: "1.5px solid rgba(255,255,255,0.35)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <svg className="w-6 h-6 text-white translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p
                className="text-[10px] font-semibold uppercase tracking-[0.28em] mb-2"
                style={{ fontFamily: "var(--font-poppins), sans-serif", color: "rgba(185,140,72,0.8)" }}
              >
                {featured.subtitle}
              </p>
              <h3
                className="text-white font-black uppercase leading-tight"
                style={{
                  fontFamily: "var(--font-antonio), sans-serif",
                  fontSize: "clamp(1.4rem, 2.8vw, 2rem)",
                  letterSpacing: "0.03em",
                }}
              >
                {featured.title}
              </h3>
            </div>
          </button>
          </ScrollReveal>

          {/* Side cards — 2×2 grid */}
          <ScrollReveal animation="fade-up" delay={220} className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            {rest.map((video) => (
              <button
                key={video.id}
                onClick={() => openVideo(video.id)}
                className="group relative rounded-xl overflow-hidden text-left cursor-pointer"
                style={{ aspectRatio: "4/3" }}
              >
                <Image
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(5,2,10,0.95) 0%, rgba(5,2,10,0.3) 55%, transparent 100%)" }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                {/* Ghost episode number */}
                <span
                  className="absolute top-1 right-2 font-black leading-none select-none pointer-events-none"
                  style={{
                    fontFamily: "var(--font-antonio), sans-serif",
                    fontSize: "3.5rem",
                    color: "rgba(255,255,255,0.06)",
                    lineHeight: 1,
                  }}
                >
                  {video.episode}
                </span>

                {/* Play button */}
                <div className="absolute top-3 left-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.3)",
                      backdropFilter: "blur(6px)",
                    }}
                  >
                    <svg className="w-3 h-3 text-white translate-x-[1px]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p
                    className="text-[9px] font-semibold uppercase tracking-[0.2em] mb-1 truncate"
                    style={{ fontFamily: "var(--font-poppins), sans-serif", color: "rgba(185,140,72,0.75)" }}
                  >
                    Ep. {video.episode}
                  </p>
                  <h4
                    className="text-white font-black uppercase leading-tight line-clamp-2"
                    style={{
                      fontFamily: "var(--font-antonio), sans-serif",
                      fontSize: "clamp(0.75rem, 1.2vw, 0.95rem)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {video.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
          </ScrollReveal>
        </div>

        {/* Mobile all episodes */}
        <div className="mt-8 flex md:hidden justify-center">
          <a
            href="https://www.youtube.com/@Theglorytodayshow"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/20 text-white text-xs font-bold uppercase tracking-widest"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            View All on YouTube
          </a>
        </div>
      </div>

      {/* ── Cinematic Lightbox ── */}
      {activeId && activeVideo && (
        <div
          className="fixed inset-0 z-[200] flex flex-col"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.35s ease",
          }}
        >
          {/* Blurred thumbnail backdrop */}
          <div className="absolute inset-0">
            <Image
              src={`https://img.youtube.com/vi/${activeVideo.id}/maxresdefault.jpg`}
              alt=""
              fill
              className="object-cover scale-110"
              style={{ filter: "blur(28px)", transform: "scale(1.15)" }}
            />
            {/* Dark purple-black overlay */}
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(160deg, rgba(20,4,28,0.93) 0%, rgba(5,2,10,0.97) 100%)" }}
            />
          </div>

          {/* ── Top bar ── */}
          <div
            className="relative z-10 flex items-center justify-between px-6 md:px-10 py-5 flex-shrink-0"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
          >
            {/* Left: series label + episode info */}
            <div className="flex items-center gap-4">
              <span
                className="text-[10px] font-bold uppercase tracking-[0.35em] px-3 py-1"
                style={{
                  color: "#b98c48",
                  border: "1px solid rgba(185,140,72,0.3)",
                  fontFamily: "var(--font-poppins), sans-serif",
                }}
              >
                The Glory Today Show
              </span>
              <span
                className="hidden md:block text-white/30 text-[11px] font-semibold uppercase tracking-widest"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                Episode {activeVideo.episode}
              </span>
            </div>

            {/* Right: episode counter + close */}
            <div className="flex items-center gap-5">
              <span
                className="text-white/30 text-[11px] font-semibold"
                style={{ fontFamily: "var(--font-poppins), sans-serif" }}
              >
                {activeIndex + 1} / {videos.length}
              </span>
              <button
                onClick={closeVideo}
                className="flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-200 group"
              >
                <span
                  className="text-[11px] font-bold uppercase tracking-widest hidden md:block"
                  style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                >
                  Close
                </span>
                <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/50 transition-colors">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
              </button>
            </div>
          </div>

          {/* ── Center: custom player ── */}
          <div className="relative z-10 flex-1 flex items-center justify-center px-4 md:px-10 py-4">
            <div className="w-full max-w-5xl">
              {/* Glow behind player */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(96,42,102,0.2) 0%, transparent 70%)" }}
              />
              {/* Player frame */}
              <div
                className="relative w-full"
                style={{
                  aspectRatio: "16/9",
                  boxShadow: "0 0 80px rgba(96,42,102,0.3), 0 40px 80px rgba(0,0,0,0.6)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <CustomYTPlayer key={activeId} videoId={activeId} />
              </div>
            </div>
          </div>

          {/* ── Bottom bar ── */}
          <div
            className="relative z-10 flex-shrink-0 px-6 md:px-10 py-5"
            style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
          >
            <div className="max-w-5xl mx-auto flex items-center justify-between gap-6">

              {/* Episode info */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-[10px] font-bold uppercase tracking-[0.28em] mb-1"
                  style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#b98c48" }}
                >
                  {activeVideo.subtitle}
                </p>
                <h3
                  className="text-white font-black uppercase leading-tight truncate"
                  style={{
                    fontFamily: "var(--font-antonio), sans-serif",
                    fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)",
                    letterSpacing: "0.03em",
                  }}
                >
                  {activeVideo.title}
                </h3>
              </div>

              {/* Prev / Next */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <button
                  onClick={() => navigate(-1)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/5 transition-all duration-200 group"
                >
                  <svg className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                  </svg>
                  <span
                    className="hidden md:block text-white/50 group-hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Prev
                  </span>
                </button>

                {/* Episode dots */}
                <div className="hidden md:flex items-center gap-1.5">
                  {videos.map((v, i) => (
                    <button
                      key={v.id}
                      onClick={() => setActiveId(v.id)}
                      className="transition-all duration-200 rounded-full"
                      style={{
                        width: i === activeIndex ? "20px" : "6px",
                        height: "6px",
                        backgroundColor: i === activeIndex ? "#b98c48" : "rgba(255,255,255,0.2)",
                      }}
                    />
                  ))}
                </div>

                <button
                  onClick={() => navigate(1)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 hover:border-white/40 hover:bg-white/5 transition-all duration-200 group"
                >
                  <span
                    className="hidden md:block text-white/50 group-hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors"
                    style={{ fontFamily: "var(--font-poppins), sans-serif" }}
                  >
                    Next
                  </span>
                  <svg className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
