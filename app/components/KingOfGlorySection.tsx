import ScrollReveal from "./ScrollReveal";

export default function KingOfGlorySection() {
  return (
    <section className="pb-16" style={{ backgroundColor: "#f7f4ee" }}>

      {/* ── Main content ── */}
      <div className="flex flex-col items-center text-center px-6 pt-28 pb-28">

        {/* Giant headline — single line, full width */}
        <ScrollReveal animation="fade-up" duration={900}>
          <h2
            className="font-black uppercase leading-none w-full"
            style={{
              fontFamily: "var(--font-antonio), sans-serif",
              fontSize: "clamp(4rem, 13.5vw, 13rem)",
              letterSpacing: "-0.01em",
              color: "#111111",
              lineHeight: 0.9,
            }}
          >
            King of Glory
          </h2>
        </ScrollReveal>

        {/* Quote */}
        <ScrollReveal animation="fade-up" delay={200}>
          <p
            className="mt-16 max-w-xl text-sm md:text-base leading-relaxed"
            style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#555555" }}
          >
            Lift up your heads, you gates; lift them up, you ancient doors, that the King of glory may come in.
            Who is he, this King of glory? The Lord Almighty—he is the King of glory.
          </p>
          <p
            className="mt-4 text-xs font-bold uppercase tracking-[0.25em]"
            style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#111111" }}
          >
            Psalm 24:7–8
          </p>
        </ScrollReveal>

      </div>

      {/* ── Image panel — placeholder, replace src later ── */}
      <ScrollReveal animation="fade-up" delay={100} className="w-full">
      <div
        className="relative w-full overflow-hidden"
        style={{ height: "clamp(260px, 38vw, 520px)" }}
      >
        {/* Placeholder — swap this <div> for <Image fill … /> when ready */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: "linear-gradient(160deg, #1a0520 0%, #0b0212 40%, #050c14 100%)",
          }}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Placeholder label */}
          <div className="relative z-10 flex flex-col items-center gap-3 opacity-40">
            <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span
              className="text-[11px] font-bold uppercase tracking-[0.3em] text-white"
              style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            >
              Image coming soon
            </span>
          </div>
        </div>
      </div>
      </ScrollReveal>

    </section>
  );
}
