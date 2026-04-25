"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ── YouTube IFrame API types ── */
declare global {
  interface Window {
    YT: {
      Player: new (el: HTMLElement | string, opts: object) => YTPlayer;
      PlayerState: { PLAYING: number; PAUSED: number; ENDED: number; BUFFERING: number; CUED: number };
      loaded: number;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(s: number, allowSeek: boolean): void;
  mute(): void;
  unMute(): void;
  isMuted(): boolean;
  setVolume(v: number): void;
  getVolume(): number;
  getCurrentTime(): number;
  getDuration(): number;
  getVideoLoadedFraction(): number;
  loadVideoById(id: string): void;
  destroy(): void;
}

interface Props {
  videoId: string;
}

function formatTime(s: number) {
  if (!isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

let ytApiLoading = false;
let ytApiReady = false;
const ytReadyCallbacks: (() => void)[] = [];

function loadYTApi(cb: () => void) {
  if (ytApiReady) { cb(); return; }
  ytReadyCallbacks.push(cb);
  if (ytApiLoading) return;
  ytApiLoading = true;
  const s = document.createElement("script");
  s.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(s);
  window.onYouTubeIframeAPIReady = () => {
    ytApiReady = true;
    ytReadyCallbacks.forEach((fn) => fn());
    ytReadyCallbacks.length = 0;
  };
}

export default function CustomYTPlayer({ videoId }: Props) {
  const mountRef   = useRef<HTMLDivElement>(null);
  const playerRef  = useRef<YTPlayer | null>(null);
  const rafRef     = useRef<number>(0);
  const barRef     = useRef<HTMLDivElement>(null);
  const wrapRef    = useRef<HTMLDivElement>(null);
  const hideTimer  = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [playing,  setPlaying]  = useState(false);
  const [current,  setCurrent]  = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [muted,    setMuted]    = useState(false);
  const [volume,   setVolume]   = useState(100);
  const [showCtrl, setShowCtrl] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [seeking,  setSeeking]  = useState(false);

  /* ── tick: update timeline via rAF ── */
  const startTick = useCallback(() => {
    const tick = () => {
      const p = playerRef.current;
      if (p) {
        setCurrent(p.getCurrentTime());
        setBuffered(p.getVideoLoadedFraction() * p.getDuration());
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const stopTick = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
  }, []);

  /* ── Init YT player ── */
  useEffect(() => {
    let player: YTPlayer;

    loadYTApi(() => {
      if (!mountRef.current) return;
      player = new window.YT.Player(mountRef.current, {
        videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          fs: 0,
          playsinline: 1,
        },
        events: {
          onReady(e: { target: YTPlayer }) {
            playerRef.current = e.target;
            e.target.playVideo();
            setDuration(e.target.getDuration());
            setVolume(e.target.getVolume());
          },
          onStateChange(e: { data: number; target: YTPlayer }) {
            const S = window.YT.PlayerState;
            if (e.data === S.PLAYING) {
              setPlaying(true);
              setDuration(e.target.getDuration());
              startTick();
            } else if (e.data === S.PAUSED || e.data === S.ENDED) {
              setPlaying(false);
              stopTick();
            }
          },
        },
      });
    });

    return () => {
      stopTick();
      if (playerRef.current) {
        try { playerRef.current.destroy(); } catch {}
        playerRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Switch video without destroying player ── */
  useEffect(() => {
    if (playerRef.current) {
      playerRef.current.loadVideoById(videoId);
      setCurrent(0);
      setPlaying(true);
      startTick();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoId]);

  /* ── Fullscreen change listener ── */
  useEffect(() => {
    const handler = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  /* ── Controls auto-hide ── */
  const revealControls = useCallback(() => {
    setShowCtrl(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (playerRef.current) setShowCtrl(false);
    }, 3000);
  }, []);

  /* ── Playback controls ── */
  const togglePlay = () => {
    const p = playerRef.current; if (!p) return;
    playing ? p.pauseVideo() : p.playVideo();
  };

  const toggleMute = () => {
    const p = playerRef.current; if (!p) return;
    if (muted) { p.unMute(); setMuted(false); }
    else        { p.mute();  setMuted(true);  }
  };

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    playerRef.current?.setVolume(v);
    setVolume(v);
    if (v === 0) setMuted(true);
    else if (muted) { playerRef.current?.unMute(); setMuted(false); }
  };

  const toggleFullscreen = () => {
    if (!wrapRef.current) return;
    if (!document.fullscreenElement) wrapRef.current.requestFullscreen();
    else document.exitFullscreen();
  };

  /* ── Seek bar ── */
  const seekFromEvent = (clientX: number) => {
    const bar = barRef.current; if (!bar || !playerRef.current) return;
    const { left, width } = bar.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (clientX - left) / width));
    const t = pct * duration;
    playerRef.current.seekTo(t, true);
    setCurrent(t);
  };

  const onBarClick = (e: React.MouseEvent) => seekFromEvent(e.clientX);

  const onBarMouseDown = (e: React.MouseEvent) => {
    setSeeking(true);
    seekFromEvent(e.clientX);
    const move = (mv: MouseEvent) => seekFromEvent(mv.clientX);
    const up   = () => { setSeeking(false); window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  const progress    = duration > 0 ? (current  / duration) * 100 : 0;
  const bufferedPct = duration > 0 ? (buffered / duration) * 100 : 0;

  return (
    <div
      ref={wrapRef}
      className="relative w-full h-full bg-black overflow-hidden rounded-2xl"
      onMouseMove={revealControls}
      onMouseLeave={() => playing && setShowCtrl(false)}
      style={{ cursor: showCtrl ? "default" : "none" }}
    >
      {/* YouTube iframe target */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full [&>iframe]:w-full [&>iframe]:h-full" />

      {/* ── Click center to play / pause ── */}
      <div
        className="absolute inset-0 z-10"
        onClick={togglePlay}
        style={{ cursor: showCtrl ? "pointer" : "none" }}
      />

      {/* ── Controls overlay ── */}
      <div
        className="absolute inset-x-0 bottom-0 z-20 flex flex-col"
        style={{
          background: "linear-gradient(to top, rgba(5,2,10,1) 0%, rgba(5,2,10,0.6) 55%, transparent 100%)",
          paddingTop: "60px",
          opacity: showCtrl || !playing ? 1 : 0,
          transition: "opacity 0.4s ease",
          pointerEvents: showCtrl || !playing ? "auto" : "none",
        }}
      >
        {/* ── Progress bar ── */}
        <div className="px-5 pb-3">
          <div
            ref={barRef}
            className="relative h-1 rounded-full cursor-pointer group"
            style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
            onClick={onBarClick}
            onMouseDown={onBarMouseDown}
          >
            {/* Buffered */}
            <div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ width: `${bufferedPct}%`, backgroundColor: "rgba(255,255,255,0.2)" }}
            />
            {/* Played */}
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-100"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(to right, #b98c48, #d4a855)",
              }}
            />
            {/* Thumb */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow-lg transition-transform duration-100 hover:scale-125"
              style={{
                left: `${progress}%`,
                transform: `translate(-50%, -50%) scale(${seeking ? 1.4 : 1})`,
                boxShadow: "0 0 8px rgba(185,140,72,0.8)",
              }}
            />
          </div>
        </div>

        {/* ── Bottom controls row ── */}
        <div className="flex items-center gap-3 px-5 pb-4">

          {/* Play / Pause */}
          <button
            onClick={togglePlay}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-white/15 flex-shrink-0"
            style={{ border: "1px solid rgba(255,255,255,0.2)" }}
          >
            {playing ? (
              <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-white translate-x-[1px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Time */}
          <span
            className="text-white/60 text-[11px] tabular-nums flex-shrink-0"
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
          >
            {formatTime(current)}
            <span className="text-white/30 mx-1">/</span>
            {formatTime(duration)}
          </span>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Volume group */}
          <div className="flex items-center gap-2 group/vol">
            <button onClick={toggleMute} className="text-white/50 hover:text-white transition-colors flex-shrink-0">
              {muted || volume === 0 ? (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                </svg>
              ) : volume < 50 ? (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                </svg>
              )}
            </button>

            {/* Volume slider */}
            <div className="w-0 overflow-hidden group-hover/vol:w-20 transition-all duration-300">
              <input
                type="range"
                min={0}
                max={100}
                value={muted ? 0 : volume}
                onChange={handleVolume}
                className="w-20 h-1 appearance-none rounded-full cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #b98c48 ${muted ? 0 : volume}%, rgba(255,255,255,0.2) ${muted ? 0 : volume}%)`,
                  accentColor: "#b98c48",
                }}
              />
            </div>
          </div>

          {/* Fullscreen */}
          <button onClick={toggleFullscreen} className="text-white/50 hover:text-white transition-colors flex-shrink-0">
            {fullscreen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ── Center big play button (shown when paused) ── */}
      {!playing && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
          style={{ opacity: showCtrl || !playing ? 1 : 0, transition: "opacity 0.3s" }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1.5px solid rgba(255,255,255,0.3)",
              backdropFilter: "blur(12px)",
              boxShadow: "0 0 40px rgba(185,140,72,0.3)",
            }}
          >
            <svg className="w-8 h-8 text-white translate-x-1" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
