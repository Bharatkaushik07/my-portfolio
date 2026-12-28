"use client";

import { useEffect, useState, useCallback } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Laptop,
  Lock,
  Maximize2,
  Pause,
  Play,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Watch,
  X,
} from "lucide-react";
import { PROJECTS, type Project, type ProjectImage } from "@/lib/data";
import { GithubIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";
import { ProjectDetailDrawer } from "@/components/ProjectDetailDrawer";

interface LightboxState {
  images: ProjectImage[];
  index: number;
  title: string;
}

type ProjectFilter =
  | "All"
  | "Full Stack"
  | "Cybersecurity"
  | "Social Impact"
  | "E-Commerce";

const FILTERS: ProjectFilter[] = [
  "All",
  "Full Stack",
  "Cybersecurity",
  "Social Impact",
  "E-Commerce",
];

const THEME_ACCENTS: Record<
  Project["theme"],
  {
    badge: string;
    glow: string;
    dot: string;
    topBar: string;
    borderHover: string;
    buttonGradient: string;
  }
> = {
  healthcare: {
    badge: "border-teal-400/45 bg-teal-500/15 text-teal-200",
    glow: "from-teal-500/28 via-sky-500/15 to-transparent",
    dot: "bg-teal-400",
    topBar: "from-teal-400 via-cyan-300 to-sky-400",
    borderHover: "border-teal-400/25 hover:border-teal-300/65 hover:shadow-[0_20px_55px_rgba(45,212,191,0.22)]",
    buttonGradient: "from-teal-400 to-sky-400",
  },
  security: {
    badge: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200",
    glow: "from-emerald-500/30 via-cyan-500/15 to-transparent",
    dot: "bg-emerald-400",
    topBar: "from-emerald-400 via-green-300 to-cyan-400",
    borderHover: "border-emerald-400/25 hover:border-emerald-300/65 hover:shadow-[0_20px_55px_rgba(16,185,129,0.25)]",
    buttonGradient: "from-emerald-400 to-cyan-400",
  },
  impact: {
    badge: "border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-200",
    glow: "from-fuchsia-500/28 via-violet-500/15 to-transparent",
    dot: "bg-fuchsia-400",
    topBar: "from-fuchsia-400 via-violet-400 to-cyan-400",
    borderHover: "border-fuchsia-400/25 hover:border-fuchsia-300/65 hover:shadow-[0_20px_55px_rgba(217,70,239,0.24)]",
    buttonGradient: "from-fuchsia-400 to-cyan-400",
  },
  ecommerce: {
    badge: "border-amber-400/45 bg-amber-500/15 text-amber-200",
    glow: "from-amber-500/28 via-orange-500/15 to-transparent",
    dot: "bg-amber-400",
    topBar: "from-amber-300 via-orange-400 to-rose-400",
    borderHover: "border-amber-400/25 hover:border-amber-300/65 hover:shadow-[0_20px_55px_rgba(245,158,11,0.22)]",
    buttonGradient: "from-amber-300 to-orange-400",
  },
};

const CYBER_LOGS = [
  { msg: "[OK] Network Defense Layer Active", cls: "text-emerald-300" },
  { msg: "[SCAN] Threat Detection: 0 Breaches", cls: "text-cyan-300" },
  { msg: "[AUTH] Google OAuth 2.0 & RBAC Enabled", cls: "text-violet-300" },
  { msg: "[PASS] System Security Hardening Clean", cls: "text-emerald-200" },
];

function CyberDefenseLivePreview() {
  const [logIdx, setLogIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLogIdx((p) => (p + 1) % CYBER_LOGS.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, []);

  const activeLog = CYBER_LOGS[logIdx];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#021412] via-[#041d26] to-[#06091a] p-4 sm:p-5">
      {/* Animated glowing grid */}
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="animate-aurora-1 pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="animate-aurora-2 pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full bg-cyan-400/25 blur-3xl"
        aria-hidden="true"
      />

      {/* Top HUD bar */}
      <div className="relative flex items-center justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-200">
          <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400" />
          SOC ACTIVE · SHIELD ON
        </div>
        <div className="inline-flex items-center gap-1 rounded-md border border-cyan-400/30 bg-black/40 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
          <Lock className="h-3 w-3" />
          TLS 1.3
        </div>
      </div>

      {/* Center Radar + Shield showcase */}
      <div className="relative my-auto grid grid-cols-12 items-center gap-3 py-2">
        {/* Spinning Radar */}
        <div className="col-span-5 flex items-center justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
            <div className="absolute inset-0 rounded-full border border-emerald-400/35 bg-emerald-500/[0.06]" />
            <div className="absolute inset-3 rounded-full border border-cyan-400/30" />
            <div className="absolute inset-6 rounded-full border border-emerald-400/25" />
            {/* Spinning sweep wedge */}
            <div className="animate-spin-slow absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(16,185,129,0.55)_0deg,rgba(6,182,212,0.18)_55deg,transparent_90deg,transparent_360deg)]" />
            {/* Threat blip dots */}
            <span className="absolute right-6 top-6 h-2 w-2 animate-ping rounded-full bg-cyan-300" />
            <span className="absolute bottom-7 left-7 h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
            {/* Central shield */}
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-300/60 bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 text-emerald-200 shadow-[0_0_28px_rgba(16,185,129,0.65)]">
              <ShieldCheck className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Right telemetry bars */}
        <div className="col-span-7 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-emerald-400/25 bg-black/45 p-2 backdrop-blur">
              <p className="font-mono text-[9px] uppercase text-emerald-300/80">
                Protection
              </p>
              <p className="font-mono text-sm font-extrabold text-white">
                99.9%
              </p>
            </div>
            <div className="rounded-lg border border-cyan-400/25 bg-black/45 p-2 backdrop-blur">
              <p className="font-mono text-[9px] uppercase text-cyan-300/80">
                Threats
              </p>
              <p className="font-mono text-sm font-extrabold text-emerald-300">
                0 Active
              </p>
            </div>
          </div>

          <div className="space-y-1.5 rounded-lg border border-white/10 bg-black/45 p-2.5 backdrop-blur">
            {[
              { label: "Firewall", val: "96%", cls: "from-emerald-400 to-teal-300" },
              { label: "API Auth", val: "92%", cls: "from-cyan-400 to-sky-400" },
              { label: "SQL Guard", val: "98%", cls: "from-violet-400 to-fuchsia-400" },
            ].map((bar) => (
              <div key={bar.label} className="flex items-center gap-2">
                <span className="w-14 font-mono text-[9px] text-zinc-300">
                  {bar.label}
                </span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`skill-bar-shimmer relative h-full rounded-full bg-gradient-to-r ${bar.cls}`}
                    style={{ width: bar.val }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom live scrolling security log */}
      <div className="relative flex items-center justify-between rounded-lg border border-emerald-400/25 bg-black/60 px-3 py-1.5 font-mono text-[10px] backdrop-blur">
        <span key={logIdx} className={`animate-tab-in truncate font-medium ${activeLog.cls}`}>
          {activeLog.msg}
        </span>
        <span className="ml-2 shrink-0 text-[9px] text-zinc-500">LIVE</span>
      </div>
    </div>
  );
}

const DEMO_PRODUCTS = [
  { name: "Pro Studio ANC", price: "₹4,999", rating: "4.8", icon: Headphones, accent: "from-amber-400/25 to-orange-500/20 text-amber-200" },
  { name: "UltraBook M3", price: "₹64,990", rating: "4.9", icon: Laptop, accent: "from-sky-400/25 to-indigo-500/20 text-sky-200" },
  { name: "Pulse Watch X", price: "₹2,799", rating: "4.7", icon: Watch, accent: "from-emerald-400/25 to-teal-500/20 text-emerald-200" },
  { name: "Prime Bundle", price: "₹1,499", rating: "4.6", icon: ShoppingBag, accent: "from-fuchsia-400/25 to-pink-500/20 text-fuchsia-200" },
];

function AmazonCloneLivePreview() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#13192b] to-[#1f1308]">
      {/* Storefront top bar */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#131921] px-3 py-2">
        <div className="flex items-center gap-1 font-sans text-xs font-extrabold tracking-tight text-white">
          <span className="text-amber-400">amz</span>
          <span>store</span>
        </div>
        <div className="flex flex-1 items-center rounded-md bg-white px-2 py-1 text-[10px] text-zinc-500">
          <span className="truncate">Search laptops, audio, fashion...</span>
          <Search className="ml-auto h-3 w-3 shrink-0 text-amber-600" />
        </div>
        <div className="relative flex h-6 w-6 items-center justify-center rounded-md bg-amber-400/20 text-amber-300">
          <ShoppingCart className="h-3.5 w-3.5" />
          <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-black">
            3
          </span>
        </div>
      </div>

      {/* Hero Deals Banner */}
      <div className="relative mx-3 mt-2.5 overflow-hidden rounded-xl border border-amber-400/30 bg-gradient-to-r from-[#1e1b4b] via-[#312e81] to-[#7c2d12] px-4 py-3">
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-amber-400/35 blur-2xl" />
        <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-zinc-950">
          Mega Sale · Live Deals
        </span>
        <p className="mt-1.5 text-sm font-extrabold text-white sm:text-base">
          Up to <span className="text-amber-300">60% Off</span> Tech &amp; Essentials
        </p>
        <p className="text-[10px] text-indigo-100/80">
          Fast delivery · Interactive cart &amp; multi-category storefront UI
        </p>
      </div>

      {/* Crisp 4-card product grid */}
      <div className="grid flex-1 grid-cols-2 gap-2 p-3 sm:grid-cols-4">
        {DEMO_PRODUCTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.05] p-2 backdrop-blur transition-transform duration-300 hover:-translate-y-0.5 hover:border-amber-300/50"
            >
              <div
                className={`flex h-12 items-center justify-center rounded-lg bg-gradient-to-br ${item.accent}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="mt-1.5">
                <p className="truncate text-[10px] font-bold text-white">
                  {item.name}
                </p>
                <div className="mt-0.5 flex items-center gap-0.5 text-[9px] text-amber-300">
                  <Star className="h-2.5 w-2.5 fill-amber-300" />
                  <span>{item.rating}</span>
                </div>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-[10px] font-extrabold text-white">
                    {item.price}
                  </span>
                  <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[8px] font-bold text-zinc-950">
                    +Cart
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProjectPreviewFrame({
  project,
  onOpenLightbox,
}: {
  project: Project;
  onOpenLightbox: (state: LightboxState) => void;
}) {
  const images = project.images;
  const totalSlides = project.livePreview ? images.length + 1 : images.length;
  const hasMultiple = totalSlides > 1;
  const [slideIdx, setSlideIdx] = useState(0);
  const accent = THEME_ACCENTS[project.theme];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  };

  const showingLiveMock = Boolean(project.livePreview && slideIdx === 0);
  const imageIdx = project.livePreview ? slideIdx - 1 : slideIdx;

  return (
    <div className="group/frame overflow-hidden rounded-2xl border border-white/15 bg-[#090d16] shadow-[0_24px_65px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-white/35">
      {/* Browser chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
        </div>
        <div className="rounded-md border border-white/[0.08] bg-black/45 px-3 py-0.5 font-mono text-[11px] text-zinc-200">
          {project.previewHost}
        </div>
        <div className="flex w-10 items-center justify-end">
          {hasMultiple && (
            <span className="font-mono text-[10px] text-zinc-400">
              {slideIdx + 1}/{totalSlides}
            </span>
          )}
        </div>
      </div>

      {/* 16:10 animated showcase / screenshot slider */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060910]">
        {showingLiveMock ? (
          project.livePreview === "cyber" ? (
            <CyberDefenseLivePreview />
          ) : (
            <AmazonCloneLivePreview />
          )
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                images,
                index: Math.max(0, imageIdx),
                title: project.title,
              })
            }
            className="relative block h-full w-full cursor-zoom-in text-left focus:outline-none"
            aria-label={`Inspect ${project.title} screenshot fullscreen`}
          >
            <img
              src={images[Math.max(0, imageIdx)].src}
              alt={images[Math.max(0, imageIdx)].alt}
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/frame:scale-[1.04]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/65 px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover/frame:opacity-100">
              <Maximize2 className="h-3.5 w-3.5 text-sky-300" />
              Full View
            </span>
            {images[Math.max(0, imageIdx)]?.caption && (
              <span className="pointer-events-none absolute bottom-3 left-3 inline-flex max-w-[75%] items-center gap-2 truncate rounded-md border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] text-zinc-100 backdrop-blur-md">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
                <span className="truncate">{images[Math.max(0, imageIdx)].caption}</span>
              </span>
            )}
          </button>
        )}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-black"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-black"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-1.5 backdrop-blur-md">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlideIdx(i);
                  }}
                  aria-label={`Show slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === slideIdx
                      ? "w-5 bg-white"
                      : "w-1.5 bg-white/40 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function FeaturedSlider({
  projects,
  onOpenLightbox,
  onExploreProject,
}: {
  projects: Project[];
  onOpenLightbox: (state: LightboxState) => void;
  onExploreProject: (project: Project) => void;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % projects.length);
  }, [projects.length]);

  const prevSlide = useCallback(() => {
    setActive((prev) => (prev - 1 + projects.length) % projects.length);
  }, [projects.length]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(nextSlide, 5000);
    return () => window.clearInterval(id);
  }, [paused, nextSlide, active]);

  const current = projects[active];
  const accent = THEME_ACCENTS[current.theme];

  return (
    <Reveal direction="scale" className="mb-12">
      <div
        className="glow-card-border overflow-hidden rounded-3xl border border-white/15 bg-[#090e1a]/90 shadow-[0_28px_90px_rgba(0,0,0,0.75)] backdrop-blur-xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Top selector bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-100">
            <Sparkles className="h-4 w-4 animate-pulse text-sky-400" />
            <span className="font-mono uppercase tracking-wider">
              Live Showcase Reel ({active + 1}/{projects.length})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActive(idx)}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-all duration-300 ${
                  idx === active
                    ? "border border-white/30 bg-white/15 text-white shadow-[0_0_20px_rgba(56,189,248,0.22)]"
                    : "border border-transparent text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200"
                }`}
              >
                {p.index} {p.title.split(" ")[0]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous featured project"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next featured project"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Animated slide stage */}
        <div className="relative grid items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${accent.glow} opacity-80 transition-all duration-700`}
            aria-hidden="true"
          />

          <div className="relative lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#060910] shadow-2xl">
              <div key={current.id} className="animate-tab-in h-full w-full">
                {current.livePreview === "cyber" ? (
                  <CyberDefenseLivePreview />
                ) : current.livePreview === "amazon" ? (
                  <AmazonCloneLivePreview />
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        images: current.images,
                        index: 0,
                        title: current.title,
                      })
                    }
                    className="block h-full w-full cursor-zoom-in"
                    aria-label={`Open ${current.title} screenshot`}
                  >
                    <img
                      src={current.images[0].src}
                      alt={current.images[0].alt}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div
            key={current.id}
            className="animate-tab-in relative flex flex-col justify-center lg:col-span-5"
          >
            <span
              className={`w-fit rounded-full border px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${accent.badge}`}
            >
              {current.category}
            </span>
            <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
              {current.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {current.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[11px] font-semibold text-white"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onExploreProject(current)}
                className={`btn-shine inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r px-4 py-2.5 text-sm font-bold text-zinc-950 transition-transform hover:-translate-y-0.5 ${accent.buttonGradient}`}
              >
                Explore Details
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    images: current.images,
                    index: 0,
                    title: current.title,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/12"
              >
                <Maximize2 className="h-3.5 w-3.5 text-sky-300" />
                View Image
              </button>
            </div>
          </div>
        </div>

        {/* Auto-advance progress bar */}
        <div className="h-[3.5px] w-full bg-white/[0.08]">
          {!paused && (
            <div
              key={`${active}-${paused}`}
              className="animate-slide-progress h-full w-full bg-gradient-to-r from-sky-400 via-emerald-300 to-fuchsia-400"
            />
          )}
        </div>
      </div>
    </Reveal>
  );
}

function ImageLightbox({
  lightbox,
  onClose,
  onChangeIndex,
}: {
  lightbox: LightboxState;
  onClose: () => void;
  onChangeIndex: (idx: number) => void;
}) {
  const { images, index, title } = lightbox;
  const current = images[index];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (hasMultiple && e.key === "ArrowRight") {
        onChangeIndex((index + 1) % images.length);
      }
      if (hasMultiple && e.key === "ArrowLeft") {
        onChangeIndex((index - 1 + images.length) % images.length);
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onChangeIndex, hasMultiple, index, images.length]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshot viewer`}
    >
      <div
        className="animate-tab-in relative w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-base font-bold text-white">{title}</p>
            {current?.caption && (
              <p className="text-xs text-zinc-400">{current.caption}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {hasMultiple && (
              <span className="font-mono text-xs text-zinc-300">
                {index + 1} / {images.length}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close fullscreen preview"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#05070e] shadow-2xl">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[78vh] w-full object-contain"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((index - 1 + images.length) % images.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur transition-all hover:bg-black/95"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((index + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur transition-all hover:bg-black/95"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [detailProject, setDetailProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const moreProjects = PROJECTS.filter((p) => !p.featured);
  const visibleFeatured =
    filter === "All"
      ? featuredProjects
      : featuredProjects.filter((p) => p.filterTag === filter);
  const visibleMore =
    filter === "All"
      ? moreProjects
      : moreProjects.filter((p) => p.filterTag === filter);

  // Allow Command Palette (Ctrl+K) to directly open any project's drawer
  useEffect(() => {
    const onOpenProject = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = PROJECTS.find((p) => p.id === id);
      if (found) setDetailProject(found);
    };
    window.addEventListener("portfolio:open-project", onOpenProject);
    return () =>
      window.removeEventListener("portfolio:open-project", onOpenProject);
  }, []);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              04 / Featured Projects · 10+ Builds
            </span>
            <h2 className="heading-underline text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <span className="text-gradient-animated">10+ Projects Built</span>{" "}
              across Full Stack &amp; AI.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
            4 flagship showcases plus 6 additional mini builds &amp; utilities.
            Click <span className="font-semibold text-white">Explore Details</span>{" "}
            on any card to open its full slide-over breakdown.
          </p>
        </Reveal>

        {/* Auto-sliding 4-project Featured Showcase Reel */}
        <FeaturedSlider
          projects={featuredProjects}
          onOpenLightbox={setLightbox}
          onExploreProject={setDetailProject}
        />

        {/* Project filter pills */}
        <Reveal delay={60} className="mb-10 flex flex-wrap gap-2.5">
          {FILTERS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setFilter(tag)}
              className={`rounded-xl px-4 py-2 font-mono text-xs font-semibold transition-all duration-300 ${
                filter === tag
                  ? "border border-emerald-400/60 bg-gradient-to-r from-emerald-500/25 via-sky-500/25 to-violet-500/25 text-white shadow-[0_0_24px_rgba(16,185,129,0.28)]"
                  : "border border-white/15 bg-white/[0.04] text-zinc-300 hover:border-white/30 hover:text-white"
              }`}
            >
              {tag}
            </button>
          ))}
        </Reveal>

        {/* Detailed alternating featured project cards (01–04) */}
        <div key={filter} className="animate-tab-in space-y-10 sm:space-y-14">
          {visibleFeatured.map((project, idx) => {
            const reversed = idx % 2 === 1;
            const accent = THEME_ACCENTS[project.theme];

            return (
              <Reveal
                key={project.id}
                direction={reversed ? "right" : "left"}
                delay={60}
              >
                <article
                  id={project.id}
                  className={`relative scroll-mt-24 overflow-hidden rounded-3xl border bg-[#090e1a]/90 p-5 backdrop-blur-xl transition-all duration-300 sm:p-8 ${accent.borderHover}`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accent.topBar}`}
                    aria-hidden="true"
                  />
                  <div
                    className={`pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br ${accent.glow} blur-3xl opacity-75`}
                    aria-hidden="true"
                  />

                  <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    <div
                      className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                    >
                      <ProjectPreviewFrame
                        project={project}
                        onOpenLightbox={setLightbox}
                      />
                    </div>

                    <div
                      className={`flex flex-col lg:col-span-6 ${
                        reversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-extrabold text-sky-400">
                          {project.index}
                        </span>
                        <span
                          className="h-px w-6 bg-white/25"
                          aria-hidden="true"
                        />
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${accent.badge}`}
                        >
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-200 sm:text-base">
                        {project.tagline}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      <ul className="mt-5 space-y-2">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-zinc-100"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-xs font-semibold text-zinc-100 transition-colors hover:border-sky-400/50 hover:text-sky-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                        <button
                          type="button"
                          onClick={() => setDetailProject(project)}
                          className={`btn-shine inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r px-4 py-2.5 text-sm font-bold text-zinc-950 transition-transform hover:-translate-y-0.5 ${accent.buttonGradient}`}
                        >
                          Explore Details
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn-shine inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r px-4 py-2.5 text-sm font-bold text-zinc-950 transition-transform hover:-translate-y-0.5 ${accent.buttonGradient}`}
                          >
                            Live Demo
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-zinc-100 transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/15"
                          >
                            <GithubIcon className="h-4 w-4" />
                            View on GitHub
                            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-300" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Stylish Archive / Lab Grid (Projects 05–10 -> 10+ Projects!) */}
        {visibleMore.length > 0 && (
          <Reveal delay={80} className="mt-16">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-12">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-300">
                  More Builds &amp; Lab Projects (05 – 10)
                </span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Additional tools, APIs &amp; practice builds
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 font-mono text-xs font-bold text-emerald-200">
                <Sparkles className="h-3.5 w-3.5" />
                {PROJECTS.length}+ Total Projects
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleMore.map((project) => {
                const accent = THEME_ACCENTS[project.theme];
                return (
                  <SpotlightCard key={project.id} maxTilt={6} className="h-full">
                    <article
                      id={project.id}
                      onClick={() => setDetailProject(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setDetailProject(project);
                        }
                      }}
                      className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[#090e1a]/90 p-5 backdrop-blur-xl transition-all duration-300 ${accent.borderHover}`}
                    >
                      <div
                        className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${accent.topBar}`}
                        aria-hidden="true"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-extrabold text-sky-400">
                          {project.index}
                        </span>
                        <span
                          className={`truncate rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${accent.badge}`}
                        >
                          {project.filterTag}
                        </span>
                      </div>

                      <h4 className="mt-4 text-lg font-extrabold text-white transition-colors group-hover:text-sky-300">
                        {project.title}
                      </h4>
                      <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-zinc-300/90">
                        {project.tagline}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] font-semibold text-zinc-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] font-semibold text-sky-300">
                        <span>Explore Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </article>
                  </SpotlightCard>
                );
              })}
            </div>
          </Reveal>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <ImageLightbox
          lightbox={lightbox}
          onClose={() => setLightbox(null)}
          onChangeIndex={(nextIdx) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIdx } : null))
          }
        />
      )}

      {/* Full Slide-Over Project Detail Drawer */}
      {detailProject && (
        <ProjectDetailDrawer
          project={detailProject}
          allProjects={PROJECTS}
          onClose={() => setDetailProject(null)}
          onSelectProject={setDetailProject}
        />
      )}
    </section>
  );
}
