"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  Download,
  Eye,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Server,
  Terminal,
} from "lucide-react";
import {
  HERO_STATS,
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  PROFILE,
} from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { useSlideNavigation } from "@/components/TransitionContext";

type TabKey = "frontend" | "backend" | "stack";

// STRICT ORDER: Frontend FIRST -> Backend & DB -> Complete Resume Stack
const TAB_ORDER: TabKey[] = ["frontend", "backend", "stack"];

const CODE_SCRIPTS: Record<
  TabKey,
  {
    label: string;
    color: string;
    badgeBg: string;
    code: string;
  }
> = {
  frontend: {
    label: "frontend.jsx",
    color: "text-sky-300",
    badgeBg: "border-sky-400/40 bg-sky-500/15 text-sky-300",
    code: `// Bharat Kaushik — Frontend Layer
import { configureStore } from "@reduxjs/toolkit";
import { BrowserRouter } from "react-router-dom";

export const skills = [
  "HTML5", "CSS3", "JavaScript (ES6+)",
  "React.js", "Next.js", "GSAP", "Vite",
  "Redux Toolkit", "React Router DOM",
  "Tailwind CSS", "Bootstrap"
];

export default function App() {
  return <FullStackPortfolio author="Bharat" />;
}`,
  },
  backend: {
    label: "main.py",
    color: "text-emerald-300",
    badgeBg: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
    code: `from fastapi import FastAPI

app = FastAPI(title="MedCore · Full Stack API")

@app.get("/api/developer")
async def get_profile():
    return {
        "name": "Bharat Kaushik",
        "education": "MCA from MDU Rohtak",
        "backend": ["Python", "FastAPI", "JWT"],
        "database": ["SQL", "PostgreSQL"],
        "ai": "Google Gemini AI + OAuth 2.0"
    }`,
  },
  stack: {
    label: "resume.json",
    color: "text-fuchsia-300",
    badgeBg: "border-fuchsia-400/40 bg-fuchsia-500/15 text-fuchsia-300",
    code: `{
  "frontend": ["HTML5", "CSS3", "JS", "React.js",
               "Next.js", "GSAP", "Redux Toolkit"],
  "backend":  ["Python", "FastAPI", "JWT", "REST"],
  "database": ["SQL", "PostgreSQL"],
  "tools":    ["SEO", "Canva", "Git/GitHub",
               "OAuth 2.0", "Gemini AI"],
  "status":   "Fresher · Ready to Contribute"
}`,
  },
};

const SERVER_LOGS = [
  { text: "VITE v5 ready · React.js + Redux Toolkit ✓", color: "text-sky-300" },
  { text: "INFO: FastAPI running on http://0.0.0.0:8000", color: "text-emerald-300" },
  { text: "GET /api/developer → 200 OK · 8ms", color: "text-cyan-300" },
  { text: "DB: SQL & PostgreSQL connected ✓", color: "text-violet-300" },
  { text: "AUTH: Google OAuth 2.0 + Gemini AI ready", color: "text-pink-300" },
];

const MARQUEE_COLORS = [
  "border-sky-400/45 bg-sky-500/15 text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.2)]",
  "border-emerald-400/45 bg-emerald-500/15 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.2)]",
  "border-violet-400/45 bg-violet-500/15 text-violet-200 shadow-[0_0_16px_rgba(139,92,246,0.2)]",
  "border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-200 shadow-[0_0_16px_rgba(217,70,239,0.2)]",
  "border-amber-400/45 bg-amber-500/15 text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.2)]",
];

function CountUpStat({
  value,
  suffix,
  label,
  color,
}: {
  value: number;
  suffix: string;
  label: string;
  color: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setCount(value);
      return;
    }

    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          const duration = 1200;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="glow-card-border group rounded-2xl border border-white/15 bg-[#0a0f1d]/85 px-5 py-4 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5"
    >
      <p className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${color}`}>
        {count}
        <span>{suffix}</span>
      </p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
        {label}
      </p>
    </div>
  );
}

function LiveAutoTypingTerminal() {
  const [tab, setTab] = useState<TabKey>("frontend");
  const [typedLen, setTypedLen] = useState(0);
  const [logIdx, setLogIdx] = useState(0);

  const currentScript = CODE_SCRIPTS[tab];
  const fullCode = currentScript.code;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setTypedLen(fullCode.length);
      return;
    }

    if (typedLen < fullCode.length) {
      const ch = fullCode[typedLen];
      const speed = ch === "\n" ? 40 : ch === " " ? 10 : 20;
      const timer = window.setTimeout(() => {
        setTypedLen((prev) => prev + 1);
      }, speed);
      return () => window.clearTimeout(timer);
    }

    const nextTimer = window.setTimeout(() => {
      const nextIdx = (TAB_ORDER.indexOf(tab) + 1) % TAB_ORDER.length;
      setTab(TAB_ORDER[nextIdx]);
      setTypedLen(0);
    }, 2500);
    return () => window.clearTimeout(nextTimer);
  }, [typedLen, fullCode, tab]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLogIdx((prev) => (prev + 1) % SERVER_LOGS.length);
    }, 2100);
    return () => window.clearInterval(id);
  }, []);

  const handleSelectTab = (next: TabKey) => {
    setTab(next);
    setTypedLen(0);
  };

  const displayed = fullCode.slice(0, typedLen);
  const activeLog = SERVER_LOGS[logIdx];

  return (
    <div className="animate-float-slow relative">
      {/* Rotating futuristic orbital glow ring */}
      <div
        className="animate-orbit-pulse pointer-events-none absolute -inset-8 rounded-full border border-dashed border-sky-400/20"
        aria-hidden="true"
      />
      <div
        className="animate-glow-pulse pointer-events-none absolute -inset-5 rounded-3xl bg-gradient-to-tr from-sky-500/30 via-fuchsia-500/20 to-emerald-400/30 blur-2xl"
        aria-hidden="true"
      />

      <div className="glow-card-border relative overflow-hidden rounded-2xl border border-white/20 bg-[#070b15]/95 shadow-[0_30px_90px_rgba(0,0,0,0.8)] backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.8)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.25)]">
            <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
            AUTO-CODING · LIVE
          </span>
        </div>

        <div className="flex border-b border-white/10 bg-black/30 px-2 pt-2">
          {TAB_ORDER.map((key) => {
            const item = CODE_SCRIPTS[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectTab(key)}
                className={`inline-flex items-center gap-1.5 rounded-t-lg px-3.5 py-2 font-mono text-[11px] transition-all ${
                  tab === key
                    ? `border-x border-t border-white/15 bg-[#0c1222] font-bold ${item.color}`
                    : "text-zinc-500 hover:text-zinc-200"
                }`}
              >
                <Terminal className="h-3 w-3 opacity-80" />
                {item.label}
              </button>
            );
          })}
        </div>

        <pre
          className={`min-h-[295px] overflow-x-auto bg-[#0c1222]/90 p-5 font-mono text-[12px] leading-6 sm:text-[12.5px] ${currentScript.color}`}
        >
          <code>
            {displayed}
            <span
              className="animate-cursor ml-0.5 inline-block h-4 w-[7px] translate-y-[2px] bg-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.95)]"
              aria-hidden="true"
            />
          </code>
        </pre>

        <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-black/50 px-4 py-2.5 font-mono text-[11px]">
          <div className="flex min-w-0 items-center gap-2">
            <Server className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span
              key={logIdx}
              className={`animate-tab-in truncate font-medium ${activeLog.color}`}
            >
              {activeLog.text}
            </span>
          </div>
          <span
            className={`shrink-0 rounded border px-2 py-0.5 text-[10px] font-semibold ${currentScript.badgeBg}`}
          >
            {Math.round((typedLen / fullCode.length) * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const { navigateWithSlide } = useSlideNavigation();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(PROFILE.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const currentRole = PROFILE.roles[roleIndex];
    const delay = isDeleting
      ? 28
      : displayText === currentRole
      ? 2000
      : 55;

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setIsDeleting(true);
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
      } else if (isDeleting) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const row1 = [...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE];
  const row2 = [...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO];

  return (
    <section
      id="top"
      className="relative overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-36"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-500/[0.2] via-fuchsia-500/[0.15] to-emerald-400/[0.18] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div
              className="animate-hero-in mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-semibold text-emerald-200 shadow-[0_0_28px_rgba(16,185,129,0.28)] backdrop-blur"
              style={{ animationDelay: "50ms" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-90" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </div>

            <h1
              className="animate-hero-in text-[2.35rem] font-extrabold tracking-tight sm:text-6xl sm:leading-[1.06] lg:text-[4.2rem]"
              style={{ animationDelay: "130ms" }}
            >
              <span className="text-gradient-animated">{PROFILE.name}</span>
            </h1>

            <p
              className="animate-hero-in mt-3.5 flex min-h-[2.2rem] items-center gap-1.5 text-xl font-bold tracking-tight text-sky-300 sm:text-2xl"
              style={{ animationDelay: "210ms" }}
            >
              <span>{displayText}</span>
              <span
                className="animate-cursor inline-block h-6 w-[3px] rounded-full bg-gradient-to-b from-sky-400 via-emerald-400 to-fuchsia-400 shadow-[0_0_14px_rgba(56,189,248,0.95)]"
                aria-hidden="true"
              />
            </p>

            <p
              className="animate-hero-in mt-5 max-w-xl text-base leading-relaxed text-zinc-200/95 sm:text-lg"
              style={{ animationDelay: "290ms" }}
            >
              {PROFILE.shortBio}
            </p>

            <div
              className="animate-hero-in mt-6 flex flex-wrap items-center gap-2.5 text-sm font-medium"
              style={{ animationDelay: "350ms" }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/15 px-3 py-1.5 text-sky-200 shadow-[0_0_18px_rgba(56,189,248,0.16)]">
                <GraduationCap className="h-4 w-4 text-sky-300" />
                MCA from MDU Rohtak
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 text-emerald-200 shadow-[0_0_18px_rgba(16,185,129,0.16)]">
                <MapPin className="h-4 w-4 text-emerald-300" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-fuchsia-400/35 bg-fuchsia-500/15 px-3 py-1.5 text-fuchsia-200 shadow-[0_0_18px_rgba(217,70,239,0.16)]">
                <Layers className="h-4 w-4 text-fuchsia-300" />
                React.js · FastAPI · PostgreSQL
              </span>
            </div>

            <div
              className="animate-hero-in mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: "420ms" }}
            >
              <a
                href={PROFILE.resumeUrl}
                download="Bharat-Kaushik-Resume.pdf"
                className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-emerald-400 to-teal-300 px-5 py-3 text-sm font-bold text-zinc-950 shadow-[0_10px_36px_rgba(16,185,129,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_45px_rgba(56,189,248,0.5)] active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("portfolio:open-resume"))
                }
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-200 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/75 hover:bg-emerald-500/25"
              >
                <Eye className="h-4 w-4" />
                Preview Resume
              </button>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithSlide("#projects", "Projects");
                }}
                className="group inline-flex items-center gap-2 rounded-xl border border-fuchsia-400/45 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 px-5 py-3 text-sm font-bold text-white shadow-[0_8px_28px_rgba(168,85,247,0.22)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-fuchsia-300/70"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4 text-fuchsia-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#architecture"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithSlide("#architecture", "Full Stack Flow");
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/15 px-4 py-3 text-sm font-semibold text-amber-200 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-300/70 hover:bg-amber-500/25"
              >
                <Server className="h-4 w-4 text-amber-300" />
                Full Stack Flow
              </a>
            </div>

            <div
              className="animate-hero-in mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-6 sm:gap-3"
              style={{ animationDelay: "490ms" }}
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-200 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/60 hover:bg-sky-500/20 sm:px-3.5"
              >
                <GithubIcon className="h-4 w-4 shrink-0" />
                <span>{PROFILE.githubHandle}</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-violet-400/30 bg-violet-500/10 px-3 py-2 text-xs font-semibold text-violet-200 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-300/60 hover:bg-violet-500/20 sm:px-3.5"
              >
                <LinkedinIcon className="h-4 w-4 shrink-0" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex max-w-full items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-200 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-emerald-500/20 sm:px-3.5"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
            </div>
          </div>

          <div
            className="animate-hero-in lg:col-span-5"
            style={{ animationDelay: "300ms" }}
          >
            <LiveAutoTypingTerminal />
          </div>
        </div>

        <div
          className="animate-hero-in mt-14 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4"
          style={{ animationDelay: "540ms" }}
        >
          {HERO_STATS.map((stat) => (
            <CountUpStat key={stat.label} {...stat} />
          ))}
        </div>

        <div
          className="animate-hero-in marquee-wrapper relative mt-10 space-y-3 overflow-hidden rounded-2xl border border-white/15 bg-[#080d1a]/75 py-4 backdrop-blur-md"
          style={{ animationDelay: "620ms" }}
          aria-label="Full stack technologies marquee"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#05070e] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#05070e] to-transparent" />

          {/* Row 1: Frontend */}
          <div className="animate-marquee-left items-center gap-3 px-4">
            {row1.map((skill, i) => (
              <span
                key={`r1-${skill}-${i}`}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold ${
                  MARQUEE_COLORS[i % MARQUEE_COLORS.length]
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {skill}
              </span>
            ))}
          </div>

          {/* Row 2: Backend, Database & Tools/AI */}
          <div className="animate-marquee-right items-center gap-3 px-4">
            {row2.map((skill, i) => (
              <span
                key={`r2-${skill}-${i}`}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold ${
                  MARQUEE_COLORS[(i + 2) % MARQUEE_COLORS.length]
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
