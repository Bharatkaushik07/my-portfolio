"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Globe,
  Pause,
  Play,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ARCHITECTURE_SLIDES } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

// STRICT ORDER: 1. Frontend -> 2. Backend -> 3. Database & AI/Auth
const TIERS = [
  {
    title: "Frontend Layer",
    subtitle: "UI, Routing & State",
    icon: Globe,
    topBar: "from-sky-400 via-cyan-300 to-indigo-400",
    glow: "from-sky-500/20 via-indigo-500/10 to-transparent",
    color: "text-sky-200 border-sky-400/45 bg-sky-500/20 shadow-[0_0_20px_rgba(56,189,248,0.3)]",
    cardStyle:
      "border-sky-400/35 hover:border-cyan-300/70 hover:shadow-[0_18px_48px_rgba(56,189,248,0.25)]",
    items: ["HTML5 · CSS3 · JS (ES6+)", "React.js · Next.js · GSAP", "Redux Toolkit · Router · Tailwind"],
    pillClass: "border-sky-400/35 bg-sky-500/15 text-sky-100",
  },
  {
    title: "Backend Layer",
    subtitle: "Python APIs & Auth",
    icon: Server,
    topBar: "from-emerald-400 via-green-300 to-teal-400",
    glow: "from-emerald-500/20 via-teal-500/10 to-transparent",
    color: "text-emerald-200 border-emerald-400/45 bg-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.3)]",
    cardStyle:
      "border-emerald-400/35 hover:border-emerald-300/70 hover:shadow-[0_18px_48px_rgba(16,185,129,0.25)]",
    items: ["Python & FastAPI", "REST APIs · JWT · Axios", "Google OAuth 2.0 · Gemini AI"],
    pillClass: "border-emerald-400/35 bg-emerald-500/15 text-emerald-100",
  },
  {
    title: "Database & Security",
    subtitle: "Storage & Hardening",
    icon: Database,
    topBar: "from-violet-400 via-fuchsia-400 to-pink-400",
    glow: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    color: "text-violet-200 border-violet-400/45 bg-violet-500/20 shadow-[0_0_20px_rgba(168,85,247,0.3)]",
    cardStyle:
      "border-violet-400/35 hover:border-fuchsia-300/70 hover:shadow-[0_18px_48px_rgba(168,85,247,0.25)]",
    items: ["SQL & PostgreSQL", "RBAC & Access Control", "SEO · Canva · Git/GitHub"],
    pillClass: "border-violet-400/35 bg-violet-500/15 text-violet-100",
  },
];

function DataConnector() {
  return (
    <div className="flex items-center justify-center py-2 lg:py-0">
      <div className="relative hidden h-1 w-full overflow-hidden rounded-full bg-white/15 lg:block">
        <div className="animate-flow-packet absolute inset-y-0 w-12 rounded-full bg-gradient-to-r from-sky-400 via-emerald-300 to-fuchsia-400 shadow-[0_0_16px_rgba(56,189,248,1)]" />
      </div>
      <div className="relative h-9 w-1 overflow-hidden rounded-full bg-white/15 lg:hidden">
        <div className="animate-flow-packet-y absolute inset-x-0 h-5 rounded-full bg-gradient-to-b from-sky-400 via-emerald-300 to-fuchsia-400 shadow-[0_0_16px_rgba(56,189,248,1)]" />
      </div>
    </div>
  );
}

export function Architecture() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setActive((prev) => (prev + 1) % ARCHITECTURE_SLIDES.length),
      4800
    );
    return () => window.clearInterval(id);
  }, [paused, active]);

  const current = ARCHITECTURE_SLIDES[active];

  return (
    <section
      id="architecture"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              02 / Full Stack Flow
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <span className="text-gradient-animated">Frontend → Backend → Database</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
            Connecting{" "}
            <span className="font-semibold text-sky-300">React &amp; Redux Toolkit</span>{" "}
            UIs to{" "}
            <span className="font-semibold text-emerald-300">Python &amp; FastAPI</span>{" "}
            REST APIs backed by{" "}
            <span className="font-semibold text-fuchsia-300">SQL &amp; PostgreSQL</span>.
          </p>
        </Reveal>

        {/* Animated 3-tier Full Stack Flow Diagram */}
        <Reveal direction="scale">
          <div className="grid items-center gap-2 lg:grid-cols-[1fr_58px_1fr_58px_1fr] lg:gap-0">
            {TIERS.map((tier, idx) => {
              const Icon = tier.icon;
              return (
                <div key={tier.title} className="contents">
                  <div
                    className={`group relative h-full overflow-hidden rounded-2xl border bg-[#090f1d]/90 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 ${tier.cardStyle}`}
                  >
                    <div
                      className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${tier.topBar}`}
                      aria-hidden="true"
                    />
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${tier.glow}`}
                      aria-hidden="true"
                    />
                    <div className="relative flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${tier.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          Step 0{idx + 1}
                        </p>
                        <h3 className="text-base font-extrabold text-white">
                          {tier.title}
                        </h3>
                        <p className="text-xs text-zinc-300/80">{tier.subtitle}</p>
                      </div>
                    </div>

                    <ul className="relative mt-5 space-y-2.5">
                      {tier.items.map((item) => (
                        <li
                          key={item}
                          className={`flex items-center gap-2 rounded-lg border px-3 py-2 font-mono text-xs font-semibold ${tier.pillClass}`}
                        >
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {idx < TIERS.length - 1 && <DataConnector />}
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Interactive 3-slide Focus Reel */}
        <Reveal direction="up" delay={120} className="mt-10">
          <div
            className="glow-card-border overflow-hidden rounded-3xl border border-white/15 bg-[#090f1d]/90 backdrop-blur-xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-200">
                <Sparkles className="h-4 w-4 animate-pulse text-sky-400" />
                Stack Layer Slides
              </div>

              <div className="flex items-center gap-1.5">
                {ARCHITECTURE_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition-all ${
                      idx === active
                        ? "border border-white/30 bg-white/15 text-white"
                        : "text-zinc-500 hover:text-zinc-200"
                    }`}
                  >
                    {s.index}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Resume focus slides" : "Pause focus slides"}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35 hover:text-white"
                >
                  {paused ? (
                    <Play className="h-3.5 w-3.5" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActive(
                      (prev) =>
                        (prev - 1 + ARCHITECTURE_SLIDES.length) %
                        ARCHITECTURE_SLIDES.length
                    )
                  }
                  aria-label="Previous focus slide"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActive((prev) => (prev + 1) % ARCHITECTURE_SLIDES.length)
                  }
                  aria-label="Next focus slide"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative overflow-hidden p-6 sm:p-8">
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${current.gradient} opacity-90 transition-all duration-700`}
                aria-hidden="true"
              />
              <div
                key={current.id}
                className="animate-tab-in relative flex flex-col justify-between gap-6 md:flex-row md:items-center"
              >
                <div className="max-w-2xl">
                  <span
                    className={`inline-flex rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${current.badgeClass}`}
                  >
                    {current.index} · {current.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
                    {current.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/20 bg-black/45 px-3 py-1.5 font-mono text-xs font-semibold text-white backdrop-blur"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-[3.5px] w-full bg-white/[0.08]">
              {!paused && (
                <div
                  key={`${active}-${paused}`}
                  className="animate-slide-progress h-full w-full bg-gradient-to-r from-sky-400 via-emerald-400 to-fuchsia-400"
                />
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
