"use client";

import { useEffect, useRef, useState } from "react";

type Animation = "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale-up";

interface Props {
  children: React.ReactNode;
  animation?: Animation;
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  style?: React.CSSProperties;
}

const initial: Record<Animation, React.CSSProperties> = {
  "fade-up":     { opacity: 0, transform: "translateY(48px)" },
  "fade-in":     { opacity: 0 },
  "slide-left":  { opacity: 0, transform: "translateX(-56px)" },
  "slide-right": { opacity: 0, transform: "translateX(56px)" },
  "scale-up":    { opacity: 0, transform: "scale(0.90)" },
};

export default function ScrollReveal({
  children,
  animation = "fade-up",
  delay = 0,
  duration = 750,
  threshold = 0.12,
  className = "",
  style = {},
}: Props) {
  const ref  = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          obs.unobserve(el);
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  const combined: React.CSSProperties = {
    ...(seen ? { opacity: 1, transform: "none" } : initial[animation]),
    transition: `opacity ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    willChange: "opacity, transform",
    ...style,
  };

  return (
    <div ref={ref} className={className} style={combined}>
      {children}
    </div>
  );
}
