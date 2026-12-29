"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Layers,
  Pause,
  Play,
  Server,
  Sparkles,
} from "lucide-react";
import { CAPABILITIES, STRENGTHS } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

const CAP_STYLES: Record<
  string,
  { icon: typeof Layers; topBar: string; iconBox: string; cardHover: string; glow: string }
> = {
  sky: {
    icon: Layers,
    topBar: "from-sky-400 via-cyan-300 to-indigo-400",
    iconBox: "border-sky-400/45 bg-sky-500/20 text-sky-300",
    cardHover: "border-sky-400/25 hover:border-sky-300/65 hover:shadow-[0_18px_48px_rgba(56,189,248,0.22)]",
    glow: "rgba(56, 189, 248, 0.2)",
  },
  violet: {
    icon: Code2,
    topBar: "from-violet-400 via-fuchsia-400 to-pink-400",
    iconBox: "border-violet-400/45 bg-violet-500/20 text-violet-300",
    cardHover: "border-violet-400/25 hover:border-fuchsia-300/65 hover:shadow-[0_18px_48px_rgba(168,85,247,0.22)]",
    glow: "rgba(168, 85, 247, 0.2)",
  },
  emerald: {
    icon: Server,
    topBar: "from-emerald-400 via-green-300 to-teal-400",
    iconBox: "border-emerald-400/45 bg-emerald-500/20 text-emerald-300",
    cardHover: "border-emerald-400/25 hover:border-emerald-300/65 hover:shadow-[0_18px_48px_rgba(16,185,129,0.22)]",
    glow: "rgba(16, 185, 129, 0.2)",
  },
  amber: {
    icon: Sparkles,
    topBar: "from-amber-300 via-orange-400 to-rose-400",
    iconBox: "border-amber-400/45 bg-amber-500/20 text-amber-200",
    cardHover: "border-amber-400/25 hover:border-amber-300/65 hover:shadow-[0_18px_48px_rgba(245,158,11,0.22)]",
    glow: "rgba(245, 158, 11, 0.2)",
  },
};

const WHY_HIRE_SLIDES = [
  {
    index: "01",
    badge: "End-to-End Ownership",
    title: "From Pixel-Perfect UI to FastAPI Backend",
    detail:
      "I can build the complete vertical slice — React.js / Next.js interfaces, Redux Toolkit state, Python & FastAPI endpoints, and SQL / PostgreSQL persistence.",
    gradient: "from-sky-500/22 via-cyan-500/10 to-transparent",
    badgeCls: "border-sky-400/45 bg-sky-500/15 text-sky-200",
  },
  {
    index: "02",
    badge: "AI & Auth Integration",
    title: "Practical Modern Features Shipped",
    detail:
      "Already integrated real-world features like Google OAuth 2.0 sign-in, Google Gemini AI, text-to-speech, RBAC, and interactive health calculators.",
    gradient: "from-emerald-500/22 via-teal-500/10 to-transparent",
    badgeCls: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200",
  },
  {
    index: "03",
    badge: "Growth Mindset",
    title: "Fresher Energy, Disciplined Execution",
    detail:
      "MCA from MDU Rohtak (2024–2026) ready to contribute from day one, learn fast inside engineering teams, and communicate clearly in Hindi & English.",
    gradient: "from-fuchsia-500/22 via-violet-500/10 to-transparent",
    badgeCls: "border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-200",
  },
];

function WhyHireSlider() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setDir("next");
      setIdx((p) => (p + 1) % WHY_HIRE_SLIDES.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, [paused, idx]);

  const current = WHY_HIRE_SLIDES[idx];

  return (
    <div
      className="glow-card-border mb-10 overflow-hidden rounded-3xl border border-white/15 bg-[#090f1d]/90 backdrop-blur-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-5 py-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-200">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          Why Hire Me Slider ({idx + 1}/{WHY_HIRE_SLIDES.length})
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume slider" : "Pause slider"}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setDir("prev");
              setIdx((p) => (p - 1 + WHY_HIRE_SLIDES.length) % WHY_HIRE_SLIDES.length);
            }}
            aria-label="Previous reason"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setDir("next");
              setIdx((p) => (p + 1) % WHY_HIRE_SLIDES.length);
            }}
            aria-label="Next reason"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden p-6 sm:p-8">
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${current.gradient} transition-all duration-700`}
          aria-hidden="true"
        />
        <div
          key={current.index}
          className={`relative ${
            dir === "next" ? "animate-slide-next" : "animate-slide-prev"
          }`}
        >
          <span
            className={`inline-flex rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${current.badgeCls}`}
          >
            {current.index} · {current.badge}
          </span>
          <h3 className="mt-3.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {current.title}
          </h3>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
            {current.detail}
          </p>
        </div>
      </div>

      <div className="h-[3px] w-full bg-white/[0.06]">
        {!paused && (
          <div
            key={`${idx}-${paused}`}
            className="animate-slide-progress h-full w-full bg-gradient-to-r from-amber-300 via-sky-400 to-fuchsia-400"
          />
        )}
      </div>
    </div>
  );
}

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-300">
              05 / What I Build &amp; Strengths
            </span>
            <h2 className="heading-underline text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              How I add value to{" "}
              <span className="text-gradient-animated">your team</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
            Beyond code syntax, here&apos;s what I can ship from day one as a
            motivated Full Stack Developer fresher.
          </p>
        </Reveal>

        {/* Auto-Sliding "Why Hire Me" Highlights Carousel */}
        <Reveal delay={50}>
          <WhyHireSlider />
        </Reveal>

        {/* 3D Tilt Spotlight Capability Cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {CAPABILITIES.map((cap, idx) => {
            const style = CAP_STYLES[cap.accent] ?? CAP_STYLES.sky;
            const Icon = style.icon;
            return (
              <Reveal
                key={cap.title}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={idx * 80}
              >
                <SpotlightCard glowColor={style.glow} maxTilt={5} className="h-full">
                  <div
                    className={`group relative h-full overflow-hidden rounded-3xl border bg-[#090e1a]/90 p-6 backdrop-blur-xl transition-all duration-300 sm:p-7 ${style.cardHover}`}
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${style.topBar}`}
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${style.iconBox}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-zinc-500">
                        {cap.index}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-extrabold text-white">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300/90">
                      {cap.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {cap.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-xs font-semibold text-zinc-100"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        {/* Career Readiness strip */}
        <Reveal delay={140} className="mt-10">
          <div className="glow-card-border grid gap-4 rounded-3xl border border-white/15 bg-[#090e1a]/90 p-6 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4">
            {STRENGTHS.map((s) => (
              <div
                key={s.title}
                className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/45"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-sm font-bold text-white">{s.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {s.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
