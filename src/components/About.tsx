"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Award,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Globe,
  GraduationCap,
  MapPin,
  Server,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  ABOUT_HIGHLIGHTS,
  JOURNEY_TIMELINE,
  PRINCIPLES,
  PROFILE,
} from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

const SNAPSHOT_ICONS = [
  GraduationCap,
  Award,
  Zap,
  MapPin,
  Code2,
  Server,
  Sparkles,
  Globe,
];

const PRINCIPLE_STYLES: Record<
  string,
  { icon: typeof Server; iconBox: string; cardHover: string }
> = {
  sky: {
    icon: Code2,
    iconBox: "border-sky-400/35 bg-sky-500/15 text-sky-300",
    cardHover: "hover:border-sky-400/50 hover:shadow-[0_14px_38px_rgba(56,189,248,0.18)]",
  },
  emerald: {
    icon: Server,
    iconBox: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
    cardHover: "hover:border-emerald-400/50 hover:shadow-[0_14px_38px_rgba(16,185,129,0.18)]",
  },
  violet: {
    icon: Database,
    iconBox: "border-violet-400/35 bg-violet-500/15 text-violet-300",
    cardHover: "hover:border-violet-400/50 hover:shadow-[0_14px_38px_rgba(168,85,247,0.18)]",
  },
  amber: {
    icon: Sparkles,
    iconBox: "border-amber-400/35 bg-amber-500/15 text-amber-200",
    cardHover: "hover:border-amber-400/50 hover:shadow-[0_14px_38px_rgba(245,158,11,0.18)]",
  },
};

function AnimatedDeveloperSnapshot() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ABOUT_HIGHLIGHTS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <SpotlightCard glowColor="rgba(56, 189, 248, 0.22)" maxTilt={5}>
      <div className="relative">
        {/* Pulsing ambient aura behind snapshot */}
        <div
          className="animate-glow-pulse pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-sky-500/25 via-fuchsia-500/15 to-emerald-400/25 blur-2xl"
          aria-hidden="true"
        />

        <div className="glow-card-border relative overflow-hidden rounded-2xl border border-white/15 bg-[#090e1c]/95 shadow-[0_24px_70px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        {/* Continuous vertical scanning beam */}
        <div
          className="animate-snapshot-scan pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-sky-400/15 to-transparent"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="relative flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 animate-pulse text-emerald-400" />
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
              Developer Snapshot
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
            LIVE
          </span>
        </div>

        {/* Animated cycling rows */}
        <dl className="relative space-y-1.5 p-4 sm:p-5">
          {ABOUT_HIGHLIGHTS.map((item, idx) => {
            const Icon = SNAPSHOT_ICONS[idx] ?? Sparkles;
            const isActive = idx === activeIdx;

            return (
              <div
                key={item.label}
                onMouseEnter={() => setActiveIdx(idx)}
                className={`group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-all duration-500 ${
                  isActive
                    ? "translate-x-1 border-sky-400/45 bg-gradient-to-r from-sky-500/15 via-violet-500/10 to-emerald-500/10 shadow-[0_0_24px_rgba(56,189,248,0.16)]"
                    : "border-white/[0.05] bg-white/[0.015] hover:border-white/15"
                }`}
              >
                <dt className="flex shrink-0 items-center gap-2.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-lg border transition-all duration-300 ${
                      isActive
                        ? "scale-110 border-sky-400/50 bg-sky-500/20 text-sky-300"
                        : "border-white/10 bg-white/[0.04] text-zinc-500"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {item.label}
                </dt>
                <dd
                  className={`text-right text-xs font-semibold transition-colors sm:text-[13px] ${
                    isActive ? item.color : "text-zinc-200"
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            );
          })}
        </dl>

        {/* Bottom live ticker */}
        <div className="relative flex items-center justify-between border-t border-white/10 bg-black/45 px-5 py-2.5 font-mono text-[10.5px]">
          <span className="inline-flex items-center gap-2 text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Ready for Full Stack Opportunities
          </span>
          <span className="text-zinc-500">
            0{activeIdx + 1}/0{ABOUT_HIGHLIGHTS.length}
          </span>
        </div>
      </div>
    </div>
    </SpotlightCard>
  );
}

function JourneySpotlightSlider() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setDir("next");
      setIdx((p) => (p + 1) % JOURNEY_TIMELINE.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, idx]);

  const item = JOURNEY_TIMELINE[idx];

  return (
    <div
      className="glow-card-border mb-8 overflow-hidden rounded-3xl border border-white/15 bg-[#090f1d]/90 backdrop-blur-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-violet-300">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          Journey Slide ({idx + 1}/{JOURNEY_TIMELINE.length})
        </span>
        <div className="flex items-center gap-1.5">
          {JOURNEY_TIMELINE.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => {
                setDir(i >= idx ? "next" : "prev");
                setIdx(i);
              }}
              aria-label={`Journey slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === idx ? "w-6 bg-sky-400" : "w-1.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
          <button
            type="button"
            onClick={() => {
              setDir("prev");
              setIdx((p) => (p - 1 + JOURNEY_TIMELINE.length) % JOURNEY_TIMELINE.length);
            }}
            aria-label="Previous journey slide"
            className="ml-2 flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35 hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setDir("next");
              setIdx((p) => (p + 1) % JOURNEY_TIMELINE.length);
            }}
            aria-label="Next journey slide"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35 hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="relative overflow-hidden p-6 sm:p-7">
        <div
          key={item.title}
          className={dir === "next" ? "animate-slide-next" : "animate-slide-prev"}
        >
          <span
            className={`bg-gradient-to-r bg-clip-text font-mono text-xs font-bold uppercase tracking-wider text-transparent ${item.accent}`}
          >
            {item.period}
          </span>
          <h4 className="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">
            {item.title}
          </h4>
          <p className="mt-0.5 text-xs font-medium text-zinc-400">
            {item.subtitle}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-200 sm:text-base">
            {item.description}
          </p>
        </div>
      </div>

      <div className="h-[3px] w-full bg-white/[0.06]">
        {!paused && (
          <div
            key={`${idx}-${paused}`}
            className="animate-slide-progress h-full w-full bg-gradient-to-r from-amber-300 via-sky-400 to-emerald-400"
          />
        )}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-12 flex flex-col gap-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            01 / About Me
          </span>
          <h2 className="heading-underline text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Passionate{" "}
            <span className="text-gradient-violet">Full Stack Developer</span>{" "}
            turning ideas into real web apps.
          </h2>
        </Reveal>

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal
            direction="left"
            className="space-y-5 text-base leading-relaxed text-zinc-200/95 lg:col-span-7"
          >
            <p>
              Hi, I&apos;m{" "}
              <span className="font-bold text-white">{PROFILE.name}</span> — an{" "}
              <span className="font-semibold text-sky-300">
                MCA Post Graduate (2024–2026)
              </span>{" "}
              from{" "}
              <span className="font-semibold text-white">
                {PROFILE.university}
              </span>{" "}
              based in Faridabad, Haryana. I also hold a{" "}
              <span className="font-semibold text-amber-200">
                B.Com (Vocational)
              </span>{" "}
              degree from Aggarwal College (2021–2023).
            </p>
            <p>
              As a Full Stack Developer, I love owning the complete journey of an
              application — from crafting sleek, mobile-first{" "}
              <span className="font-semibold text-sky-300">
                Frontend interfaces
              </span>{" "}
              with{" "}
              <span className="text-white">
                HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Vite, Redux
                Toolkit, React Router DOM, Tailwind CSS &amp; Bootstrap
              </span>{" "}
              to engineering fast{" "}
              <span className="font-semibold text-emerald-300">
                Backend REST APIs
              </span>{" "}
              with <span className="text-white">Python &amp; FastAPI</span>,
              managing structured data in{" "}
              <span className="font-semibold text-violet-300">SQLite</span>, and
              plugging in real-world features like{" "}
              <span className="font-semibold text-fuchsia-300">
                Google OAuth 2.0 &amp; Google Gemini AI
              </span>
              .
            </p>
            <p>
              I believe great software balances{" "}
              <span className="font-semibold text-white">clean architecture</span>,{" "}
              <span className="font-semibold text-white">smooth user experience</span>,
              and{" "}
              <span className="font-semibold text-white">real problem solving</span>.
              As a motivated fresher, I&apos;ve proven that mindset across{" "}
              <span className="font-semibold text-teal-300">MedCore</span>{" "}
              (Smart Hospital Management System),{" "}
              <span className="font-semibold text-fuchsia-300">
                Nirnay Foundation
              </span>{" "}
              (Social Impact Web App),{" "}
              <span className="font-semibold text-amber-200">Amazon Clone</span>,
              and{" "}
              <span className="font-semibold text-emerald-300">
                Cyber Security Defense Network
              </span>
              .
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-sky-200">
                Clean, Modular Code
              </span>
              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-200">
                Continuous Learner
              </span>
              <span className="rounded-full border border-fuchsia-400/35 bg-fuchsia-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold text-fuchsia-200">
                AI &amp; Security Curious
              </span>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100} className="lg:col-span-5">
            <AnimatedDeveloperSnapshot />
          </Reveal>
        </div>

        {/* Glowing Full-Stack Journey Timeline */}
        <Reveal delay={80} className="mt-16">
          <h3 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-violet-300">
            Education &amp; Journey
          </h3>
          <JourneySpotlightSlider />
          <div className="relative space-y-6 border-l border-white/10 pl-7 sm:pl-9">
            <div
              className="pointer-events-none absolute bottom-0 left-[-1px] top-0 w-[2px] bg-gradient-to-b from-amber-400 via-sky-400 to-emerald-400 opacity-85"
              aria-hidden="true"
            />
            {JOURNEY_TIMELINE.map((step, i) => (
              <Reveal key={step.title} direction="left" delay={i * 100}>
                <div className="relative rounded-2xl border border-white/10 bg-[#0b101b]/85 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/25 sm:p-6">
                  <span
                    className={`absolute -left-[35px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#05070e] sm:-left-[43px] ${step.dot}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`bg-gradient-to-r bg-clip-text font-mono text-xs font-bold uppercase tracking-wider text-transparent ${step.accent}`}
                  >
                    {step.period}
                  </span>
                  <h4 className="mt-1.5 text-lg font-extrabold text-white">
                    {step.title}
                  </h4>
                  <p className="text-xs font-medium text-zinc-400">
                    {step.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300/95">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* 4 Core Pillars */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item, idx) => {
            const style = PRINCIPLE_STYLES[item.accent] ?? PRINCIPLE_STYLES.sky;
            const Icon = style.icon;
            return (
              <Reveal key={item.title} direction="up" delay={idx * 80}>
                <div
                  className={`group h-full rounded-2xl border border-white/10 bg-[#0b101b]/85 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 ${style.cardHover}`}
                >
                  <div
                    className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${style.iconBox}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300/85">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
