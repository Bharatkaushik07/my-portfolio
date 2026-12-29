"use client";

import { useEffect, useState } from "react";
import { Code2, Sparkles } from "lucide-react";

const PANELS = [
  { gradient: "from-[#061527] via-[#081d33] to-[#050811]", glow: "bg-sky-400" },
  { gradient: "from-[#051d16] via-[#07261c] to-[#050811]", glow: "bg-emerald-400" },
  { gradient: "from-[#140b2a] via-[#1c1038] to-[#050811]", glow: "bg-violet-400" },
  { gradient: "from-[#220a24] via-[#2b0d2d] to-[#050811]", glow: "bg-fuchsia-400" },
  { gradient: "from-[#201406] via-[#291a08] to-[#050811]", glow: "bg-amber-400" },
];

const BOOT_MESSAGES = [
  "Initializing Frontend · React.js & Next.js...",
  "Loading Redux Toolkit & Tailwind CSS...",
  "Starting Python · FastAPI & PostgreSQL API...",
  "Ready — Welcome to Bharat Kaushik's Portfolio!",
];

export function IntroCurtain({ replayKey = 0 }: { replayKey?: number }) {
  const [phase, setPhase] = useState<"loading" | "opening" | "done">("loading");
  const [progress, setProgress] = useState(0);
  const [msgIdx, setMsgIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setPhase("done");
      return;
    }

    setPhase("loading");
    setProgress(0);
    setMsgIdx(0);
    document.body.style.overflow = "hidden";

    const start = performance.now();
    const duration = 2250;
    let rafId = 0;

    const tick = (now: number) => {
      const pct = Math.min(((now - start) / duration) * 100, 100);
      setProgress(pct);
      const nextMsg = Math.min(
        Math.floor((pct / 100) * BOOT_MESSAGES.length),
        BOOT_MESSAGES.length - 1
      );
      setMsgIdx(nextMsg);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const openTimer = window.setTimeout(() => {
      setPhase("opening");
      document.body.style.overflow = "";
    }, 2400);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 3450);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = "";
    };
  }, [replayKey]);

  const handleSkip = () => {
    setPhase("opening");
    document.body.style.overflow = "";
    window.setTimeout(() => setPhase("done"), 950);
  };

  if (phase === "done") return null;

  return (
    <div
      key={replayKey}
      className={`fixed inset-0 z-[200] flex items-center justify-center ${
        phase === "opening" ? "pointer-events-none" : ""
      }`}
      aria-label="Opening portfolio animation"
    >
      {/* 5 staggered neon shutter panels */}
      <div className="absolute inset-0 grid grid-cols-5">
        {PANELS.map((panel, idx) => {
          const slideUp = idx % 2 === 0;
          return (
            <div
              key={idx}
              style={{ transitionDelay: `${idx * 85}ms` }}
              className={`relative h-full w-full border-r border-white/[0.06] bg-gradient-to-b ${panel.gradient} transition-transform duration-[920ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
                phase === "opening"
                  ? slideUp
                    ? "-translate-y-full"
                    : "translate-y-full"
                  : "translate-y-0"
              }`}
            >
              <div
                className={`absolute inset-x-0 h-[3.5px] ${panel.glow} shadow-[0_0_28px_currentColor] ${
                  slideUp ? "bottom-0" : "top-0"
                }`}
              />
              <div
                className={`pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 ${panel.glow} opacity-20`}
              />
            </div>
          );
        })}
      </div>

      {/* Staggered Kinetic Slide Sequence: BK -> BHARAT KAUSHIK (from left) -> FULL STACK DEVELOPER (from right) -> Qualification (from up) */}
      <div
        className={`relative z-10 flex flex-col items-center px-6 text-center transition-all duration-500 ease-out ${
          phase === "opening"
            ? "scale-110 opacity-0 blur-sm"
            : "scale-100 opacity-100"
        }`}
      >
        {/* 1. Spinning neon monogram ring */}
        <div
          className="animate-kinetic-up relative mb-6 flex h-24 w-24 items-center justify-center"
          style={{ animationDelay: "60ms" }}
        >
          <div className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#38bdf8,#10b981,#a855f7,#ec4899,#f59e0b,#38bdf8)] p-[3px] shadow-[0_0_50px_rgba(56,189,248,0.5)]">
            <div className="h-full w-full rounded-full bg-[#070a14]" />
          </div>
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#0b101e] font-mono text-2xl font-extrabold text-gradient-animated">
            BK
          </div>
        </div>

        {/* 2. BHARAT KAUSHIK slides in sharply from LEFT */}
        <div className="overflow-hidden py-1">
          <h1
            className="animate-kinetic-left text-3xl font-extrabold tracking-tight sm:text-6xl md:text-7xl"
            style={{ animationDelay: "380ms" }}
          >
            <span className="text-gradient-animated">Bharat Kaushik</span>
          </h1>
        </div>

        {/* 3. FULL STACK DEVELOPER slides in sharply from RIGHT */}
        <div className="mt-4 overflow-hidden py-1">
          <div
            className="animate-kinetic-right inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-gradient-to-r from-sky-500/20 via-emerald-500/20 to-violet-500/20 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-200 shadow-[0_0_28px_rgba(16,185,129,0.28)] sm:gap-2.5 sm:px-5 sm:text-sm sm:tracking-[0.22em]"
            style={{ animationDelay: "820ms" }}
          >
            <Code2 className="h-4 w-4 text-sky-300" />
            <span>Full Stack Developer</span>
            <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
          </div>
        </div>

        {/* 4. Qualification slides UP */}
        <p
          className="animate-kinetic-up mt-3.5 font-mono text-xs uppercase tracking-[0.24em] text-zinc-200 sm:text-sm"
          style={{ animationDelay: "1180ms" }}
        >
          MCA from MDU Rohtak (2024–2026)
        </p>

        {/* 5. Progress bar */}
        <div
          className="animate-kinetic-up mt-7 w-64 sm:w-80"
          style={{ animationDelay: "1320ms" }}
        >
          <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
            <span className="truncate text-sky-300">{BOOT_MESSAGES[msgIdx]}</span>
            <span className="ml-2 shrink-0 font-bold text-emerald-300">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full border border-white/15 bg-black/50">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 via-violet-400 to-amber-300 shadow-[0_0_20px_rgba(56,189,248,0.85)] transition-[width] duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-6 rounded-full border border-white/20 bg-white/[0.07] px-4 py-1.5 font-mono text-[11px] text-zinc-200 backdrop-blur transition-colors hover:border-white/40 hover:text-white"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
}
