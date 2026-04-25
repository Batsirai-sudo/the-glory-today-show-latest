import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function CTASection() {
  return (
    <section
      className="px-4 md:px-6 pt-0 pb-4"
      style={{ backgroundColor: "#f7f4ee" }}
    >
      <ScrollReveal animation="scale-up">
      <div
        className="relative rounded-[18px] overflow-hidden flex flex-col items-center justify-center text-center px-8 py-24"
        style={{ background: "radial-gradient(ellipse at 50% -10%, #4a1555 0%, #1a0520 40%, #000000 100%)" }}
      >
        <div
          className="absolute inset-x-0 top-0 h-40 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, rgba(247,244,238,0.08), transparent)" }}
        />

        <h2
          className="text-white font-bold mb-4"
          style={{
            fontFamily: "var(--font-antonio), sans-serif",
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            letterSpacing: "0.02em",
          }}
        >
          Ready to Experience God&apos;s Glory?
        </h2>
        <p
          className="text-white/55 text-sm max-w-md mb-8 leading-relaxed"
          style={{ fontFamily: "var(--font-poppins), sans-serif" }}
        >
          Join thousands walking in faith, power, and the fullness of God&apos;s Kingdom —
          every week through The Glory Today Show.
        </p>
        <Link
          href="#watch"
          className="inline-flex items-center px-8 py-3.5 font-semibold text-sm rounded-full transition-all duration-300 hover:scale-105"
          style={{
            backgroundColor: "#ffffff",
            color: "#111111",
            fontFamily: "var(--font-poppins), sans-serif",
          }}
        >
          Watch Now
        </Link>
      </div>
      </ScrollReveal>
    </section>
  );
}
