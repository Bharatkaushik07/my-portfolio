"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Code2, Database, Server, Sparkles, Wrench } from "lucide-react";
import {
  SKILL_GROUPS,
  type SkillCategoryKey,
  type SkillItem,
} from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

// STRICT ORDER: Frontend -> Backend -> Database -> Tools & AI
const CATEGORIES: SkillCategoryKey[] = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Tools & AI",
];

const GROUP_ICONS: Record<Exclude<SkillCategoryKey, "All">, typeof Server> = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  "Tools & AI": Wrench,
};

const GROUP_STYLES: Record<
  Exclude<SkillCategoryKey, "All">,
  {
    card: string;
    topBar: string;
    glow: string;
    icon: string;
    badge: string;
  }
> = {
  Frontend: {
    card: "border-sky-400/35 hover:border-cyan-300/70 hover:shadow-[0_18px_50px_rgba(56,189,248,0.24)]",
    topBar: "from-sky-400 via-cyan-300 to-indigo-400",
    glow: "from-sky-500/25 via-indigo-500/10 to-transparent",
    icon: "border-sky-400/45 bg-sky-500/20 text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.35)]",
    badge: "border-sky-400/35 bg-sky-500/15 text-sky-200",
  },
  Backend: {
    card: "border-emerald-400/35 hover:border-emerald-300/70 hover:shadow-[0_18px_50px_rgba(16,185,129,0.24)]",
    topBar: "from-emerald-400 via-green-300 to-teal-400",
    glow: "from-emerald-500/25 via-teal-500/10 to-transparent",
    icon: "border-emerald-400/45 bg-emerald-500/20 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.35)]",
    badge: "border-emerald-400/35 bg-emerald-500/15 text-emerald-200",
  },
  Database: {
    card: "border-violet-400/35 hover:border-fuchsia-300/70 hover:shadow-[0_18px_50px_rgba(168,85,247,0.24)]",
    topBar: "from-violet-400 via-fuchsia-400 to-pink-400",
    glow: "from-violet-500/25 via-fuchsia-500/10 to-transparent",
    icon: "border-violet-400/45 bg-violet-500/20 text-violet-300 shadow-[0_0_20px_rgba(168,85,247,0.35)]",
    badge: "border-violet-400/35 bg-violet-500/15 text-violet-200",
  },
  "Tools & AI": {
    card: "border-amber-400/35 hover:border-orange-300/70 hover:shadow-[0_18px_50px_rgba(245,158,11,0.24)]",
    topBar: "from-amber-300 via-orange-400 to-rose-400",
    glow: "from-amber-500/25 via-orange-500/10 to-transparent",
    icon: "border-amber-400/45 bg-amber-500/20 text-amber-200 shadow-[0_0_20px_rgba(245,158,11,0.35)]",
    badge: "border-amber-400/35 bg-amber-500/15 text-amber-200",
  },
};

const BAR_COLORS: Record<SkillItem["accent"], string> = {
  sky: "from-sky-400 via-cyan-300 to-indigo-400 shadow-[0_0_16px_rgba(56,189,248,0.65)]",
  emerald: "from-emerald-400 via-green-300 to-cyan-300 shadow-[0_0_16px_rgba(16,185,129,0.65)]",
  violet: "from-violet-400 via-purple-400 to-fuchsia-400 shadow-[0_0_16px_rgba(168,85,247,0.65)]",
  amber: "from-amber-300 via-orange-400 to-rose-400 shadow-[0_0_16px_rgba(245,158,11,0.65)]",
  pink: "from-pink-400 via-fuchsia-400 to-violet-400 shadow-[0_0_16px_rgba(236,72,153,0.65)]",
};

const DOT_COLORS: Record<SkillItem["accent"], string> = {
  sky: "bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]",
  emerald: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]",
  violet: "bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.9)]",
  amber: "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]",
  pink: "bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.9)]",
};

function SkillMeter({ skill }: { skill: SkillItem }) {
  const [fill, setFill] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFill(skill.level);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [skill.level]);

  return (
    <div
      ref={ref}
      className="group rounded-xl border border-white/10 bg-[#080d18]/90 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-[#0e1629]"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT_COLORS[skill.accent]}`}
            aria-hidden="true"
          />
          <p className="text-sm font-bold text-white">{skill.name}</p>
        </div>
        <span className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] font-bold text-zinc-200">
          {skill.level}%
        </span>
      </div>
      <p className="mt-1.5 text-xs text-zinc-300/80">{skill.detail}</p>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
        <div
          className={`skill-bar-shimmer relative h-full rounded-full bg-gradient-to-r transition-all duration-1000 ease-out ${BAR_COLORS[skill.accent]}`}
          style={{ width: `${fill}%` }}
        />
      </div>
    </div>
  );
}

const SPOTLIGHT_SKILLS: {
  name: string;
  layer: string;
  detail: string;
  level: number;
  gradient: string;
  badge: string;
}[] = [
  { name: "React.js", layer: "Frontend", detail: "Hooks, reusable UI components & SPA architecture across MedCore & Nirnay Foundation.", level: 90, gradient: "from-sky-400 via-cyan-300 to-indigo-400", badge: "border-sky-400/45 bg-sky-500/15 text-sky-200" },
  { name: "Next.js", layer: "Frontend", detail: "Modern App Router architecture, fast routing, SSR readiness & sleek dark UIs.", level: 84, gradient: "from-cyan-400 via-sky-300 to-violet-400", badge: "border-cyan-400/45 bg-cyan-500/15 text-cyan-200" },
  { name: "Redux Toolkit", layer: "Frontend State", detail: "Predictable global state slices powering multi-page calculators & dynamic flows.", level: 85, gradient: "from-violet-400 via-purple-400 to-fuchsia-400", badge: "border-violet-400/45 bg-violet-500/15 text-violet-200" },
  { name: "GSAP", layer: "Frontend Motion", detail: "ScrollTrigger, smooth timelines & 60fps UI transitions across web apps.", level: 82, gradient: "from-emerald-400 via-teal-300 to-sky-400", badge: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200" },
  { name: "Python, FastAPI & JWT", layer: "Backend & Auth", detail: "High-speed REST APIs secured with JWT bearer tokens, RBAC & AI routes.", level: 89, gradient: "from-emerald-400 via-green-300 to-teal-400", badge: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200" },
  { name: "SQL & PostgreSQL", layer: "Database", detail: "Structured relational tables, joins & production queries for patient, lab & auth records.", level: 88, gradient: "from-fuchsia-400 via-violet-400 to-sky-400", badge: "border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-200" },
  { name: "SEO, Canva & Gemini AI", layer: "Growth & AI", detail: "On-page SEO (sitemap/JSON-LD), Canva graphics, Google Gemini AI & OAuth 2.0.", level: 87, gradient: "from-amber-300 via-pink-400 to-violet-400", badge: "border-amber-400/45 bg-amber-500/15 text-amber-200" },
];

function SkillSpotlightSlider() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setDir("next");
      setIdx((p) => (p + 1) % SPOTLIGHT_SKILLS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [paused, idx]);

  const item = SPOTLIGHT_SKILLS[idx];

  return (
    <div
      className="glow-card-border mb-9 overflow-hidden rounded-3xl border border-white/15 bg-[#090f1d]/90 backdrop-blur-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-5 py-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">
          <Sparkles className="h-3.5 w-3.5 animate-pulse text-fuchsia-400" />
          Skill Spotlight Slider ({idx + 1}/{SPOTLIGHT_SKILLS.length})
        </span>
        <div className="flex items-center gap-1.5">
          {SPOTLIGHT_SKILLS.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => {
                setDir(i >= idx ? "next" : "prev");
                setIdx(i);
              }}
              aria-label={`Highlight ${s.name}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === idx ? "w-6 bg-emerald-400" : "w-1.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
          <button
            type="button"
            onClick={() => {
              setDir("prev");
              setIdx((p) => (p - 1 + SPOTLIGHT_SKILLS.length) % SPOTLIGHT_SKILLS.length);
            }}
            aria-label="Previous skill slide"
            className="ml-2 flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35 hover:text-white"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setDir("next");
              setIdx((p) => (p + 1) % SPOTLIGHT_SKILLS.length);
            }}
            aria-label="Next skill slide"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35 hover:text-white"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div
          key={item.name}
          className={`flex flex-col justify-between gap-5 sm:flex-row sm:items-center ${
            dir === "next" ? "animate-slide-next" : "animate-slide-prev"
          }`}
        >
          <div className="max-w-xl">
            <span className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${item.badge}`}>
              {item.layer}
            </span>
            <h3 className="mt-2.5 text-2xl font-extrabold text-white">
              {item.name}
            </h3>
            <p className="mt-1.5 text-sm text-zinc-300">{item.detail}</p>
          </div>
          <div className="w-full shrink-0 sm:w-52">
            <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
              <span className="text-zinc-400">Proficiency</span>
              <span className="font-bold text-white">{item.level}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`skill-bar-shimmer relative h-full rounded-full bg-gradient-to-r ${item.gradient}`}
                style={{ width: `${item.level}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryKey>("All");

  const visibleGroups =
    activeCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.tag === activeCategory);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-fuchsia-400">
              03 / Technical Skills
            </span>
            <h2 className="heading-underline text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <span className="text-gradient-animated">Frontend, Backend, DB &amp; AI</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
            Ordered straight from my resume:{" "}
            <span className="font-semibold text-sky-300">Frontend</span> →{" "}
            <span className="font-semibold text-emerald-300">Backend</span> →{" "}
            <span className="font-semibold text-violet-300">Database</span> →{" "}
            <span className="font-semibold text-amber-200">Tools &amp; AI</span>.
          </p>
        </Reveal>

        {/* Auto-sliding Skill Spotlight */}
        <Reveal delay={40}>
          <SkillSpotlightSlider />
        </Reveal>

        {/* Interactive Category Filter Pills */}
        <Reveal delay={60} className="mb-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-4 py-2 font-mono text-xs font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "border border-sky-300/60 bg-gradient-to-r from-sky-500/25 via-emerald-500/25 to-fuchsia-500/25 text-white shadow-[0_0_26px_rgba(56,189,248,0.28)]"
                  : "border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Vibrant Skill Cards: Frontend full-width first, then Backend/Database/Tools */}
        <div
          key={activeCategory}
          className={`animate-tab-in grid gap-6 ${
            visibleGroups.length === 1 ? "grid-cols-1" : "lg:grid-cols-2"
          }`}
        >
          {visibleGroups.map((group) => {
            const Icon = GROUP_ICONS[group.tag] ?? Server;
            const style = GROUP_STYLES[group.tag];
            const isFrontendFull =
              activeCategory === "All" && group.tag === "Frontend";
            const isToolsFull =
              activeCategory === "All" && group.tag === "Tools & AI";

            return (
              <SpotlightCard
                key={group.title}
                maxTilt={3.5}
                className={isFrontendFull || isToolsFull ? "lg:col-span-2" : ""}
              >
                <div
                  className={`relative h-full overflow-hidden rounded-3xl border bg-[#090e1a]/90 p-6 backdrop-blur-xl transition-all duration-300 sm:p-7 ${style.card}`}
                >
                <div
                  className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${style.topBar}`}
                  aria-hidden="true"
                />
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b ${style.glow}`}
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between gap-3.5">
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.icon}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-white">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-300/90">
                        {group.description}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`hidden shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase sm:inline-flex ${style.badge}`}
                  >
                    {group.skills.length} skills
                  </span>
                </div>

                <div
                  className={`relative mt-6 grid gap-3.5 ${
                    isFrontendFull || isToolsFull
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                      : "grid-cols-1 sm:grid-cols-2"
                  }`}
                >
                  {group.skills.map((skill) => (
                    <SkillMeter key={skill.name} skill={skill} />
                  ))}
                </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
