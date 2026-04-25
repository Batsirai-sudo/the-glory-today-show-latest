"use client";

import { useEffect, useRef, useState } from "react";

export default function Loader() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [count, setCount] = useState(0);
  const [hiding, setHiding] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Animate counter 0 → 100 over ~2.8s
    const DURATION = 2800;
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / DURATION, 1);
      // Ease-out curve so it slows near 100
      const eased = 1 - Math.pow(1 - progress, 2);
      setCount(Math.floor(eased * 100));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        // Small pause at 100, then fade out, then signal page is ready
        setTimeout(() => {
          setHiding(true);
          setTimeout(() => {
            setGone(true);
            document.body.classList.add("page-loaded");
            window.dispatchEvent(new CustomEvent("app-loaded"));
          }, 700);
        }, 300);
      }
    };

    requestAnimationFrame(tick);

    // Switch background colour based on video timestamp
    let lastBg = "";
    const handleTimeUpdate = () => {
      const newBg = video.currentTime > 1.2 ? "#ffffff" : "#602a66";
      if (newBg !== lastBg) {
        document.documentElement.style.setProperty("--loader-bg", newBg);
        lastBg = newBg;
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, []);

  if (gone) return null;

  return (
    <div className={`loader-wrapper${hiding ? " loader-hiding" : ""}`}>

      {/* Circular video */}
      <div className="loader-circle">
        <video
          ref={videoRef}
          className="loader-video"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/videos/glory-today.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Counter — below the circle */}
      <div className="loader-count">
        <span>{count}</span>
        <span className="loader-pct">%</span>
      </div>

    </div>
  );
}
