import ScrollReveal from "./ScrollReveal";

const items = [
  {
    number: "01",
    label: "Our Mission",
    accent: "#602a66",
    heading: "Proclaim the Gospel to Every Nation",
    body: "We exist to carry the uncompromising truth of God's Word to every corner of the earth — through bold media, live teaching, and a community grounded in faith. Every episode, every message, and every resource is crafted with one purpose: to see lives transformed by the power of Jesus Christ.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
      </svg>
    ),
  },
  {
    number: "02",
    label: "Our Values",
    accent: "#b98c48",
    heading: "Faith. Integrity. Purpose.",
    body: "Everything we do is rooted in authentic faith — not performance. We value radical honesty with God's Word, excellence in all we create, and a deep commitment to community. We believe that truth, delivered with love and courage, is the most powerful force for lasting change.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    number: "03",
    label: "Our Vision",
    accent: "#0079E1",
    heading: "A Generation Walking in God's Glory",
    body: "We envision a worldwide movement of believers who walk in the fullness of God's Kingdom — healed, free, and on fire. Through The Glory Today Show and every ministry outreach, we are calling a generation to rise up and carry the glory of God into every sphere of society.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
];

export default function MissionSection() {
  return (
    <section
      className="py-24 px-6 md:px-12"
      style={{ backgroundColor: "#f7f4ee" }}
    >
      <div className="max-w-6xl mx-auto">

        {/* ── Header ── */}
        <ScrollReveal animation="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span
              className="inline-block text-[11px] font-semibold tracking-[0.3em] uppercase mb-4 px-4 py-1.5"
              style={{
                color: "#602a66",
                border: "1px solid rgba(96,42,102,0.3)",
                fontFamily: "var(--font-poppins), sans-serif",
              }}
            >
              Who We Are
            </span>
            <h2
              className="font-black uppercase leading-none"
              style={{
                fontFamily: "var(--font-antonio), sans-serif",
                fontSize: "clamp(2.6rem, 5vw, 4.2rem)",
                color: "#111111",
                letterSpacing: "0.02em",
              }}
            >
              Built on Purpose.<br />
              <span style={{ color: "#602a66" }}>Driven by Faith.</span>
            </h2>
          </div>
          <p
            className="text-sm leading-relaxed max-w-xs"
            style={{ fontFamily: "var(--font-poppins), sans-serif", color: "#888888" }}
          >
            Three pillars that define everything The Glory Today Show stands for — from the first episode to the last.
          </p>
        </ScrollReveal>

        {/* ── Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <ScrollReveal key={item.number} animation="fade-up" delay={i * 120} className="relative flex flex-col overflow-hidden"
              style={{
                background: i === 0 ? "linear-gradient(145deg, #1e0626 0%, #0d0d0d 100%)" : "#ffffff",
                borderRadius: "16px",
                padding: "40px 36px 36px",
              }}
            >
              {/* Top row: number + icon */}
              <div className="flex items-start justify-between mb-8">
                {/* Ghost number */}
                <span
                  className="font-black leading-none select-none"
                  style={{
                    fontFamily: "var(--font-antonio), sans-serif",
                    fontSize: "5rem",
                    color: i === 0 ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)",
                    lineHeight: 1,
                  }}
                >
                  {item.number}
                </span>

                {/* Icon circle */}
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-full flex-shrink-0"
                  style={{
                    backgroundColor: `${item.accent}18`,
                    color: item.accent,
                  }}
                >
                  <div className="w-6 h-6">{item.icon}</div>
                </div>
              </div>

              {/* Accent line + label */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="h-[2px] w-8 flex-shrink-0 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.22em]"
                  style={{
                    fontFamily: "var(--font-poppins), sans-serif",
                    color: item.accent,
                  }}
                >
                  {item.label}
                </span>
              </div>

              {/* Heading */}
              <h3
                className="font-black uppercase leading-tight mb-4"
                style={{
                  fontFamily: "var(--font-antonio), sans-serif",
                  fontSize: "clamp(1.3rem, 2vw, 1.65rem)",
                  letterSpacing: "0.03em",
                  color: i === 0 ? "#ffffff" : "#111111",
                }}
              >
                {item.heading}
              </h3>

              {/* Body */}
              <p
                className="text-sm leading-relaxed mt-auto"
                style={{
                  fontFamily: "var(--font-poppins), sans-serif",
                  color: i === 0 ? "rgba(255,255,255,0.5)" : "#777777",
                }}
              >
                {item.body}
              </p>

              {/* Bottom accent bar */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[3px]"
                style={{ backgroundColor: item.accent }}
              />
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
