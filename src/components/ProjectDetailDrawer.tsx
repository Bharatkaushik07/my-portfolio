"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  X,
} from "lucide-react";
import type { Project } from "@/lib/data";
import { GithubIcon } from "@/components/Icons";

interface DrawerProps {
  project: Project;
  allProjects: Project[];
  onClose: () => void;
  onSelectProject: (p: Project) => void;
}

type DrawerTab = "overview" | "modules" | "stack";

const BREAKDOWN_STYLES: Record<
  "sky" | "emerald" | "violet" | "amber",
  { wrap: string; label: string; pill: string }
> = {
  sky: {
    wrap: "border-sky-400/35 bg-sky-500/[0.08]",
    label: "text-sky-300",
    pill: "border-sky-400/35 bg-sky-500/15 text-sky-100",
  },
  emerald: {
    wrap: "border-emerald-400/35 bg-emerald-500/[0.08]",
    label: "text-emerald-300",
    pill: "border-emerald-400/35 bg-emerald-500/15 text-emerald-100",
  },
  violet: {
    wrap: "border-violet-400/35 bg-violet-500/[0.08]",
    label: "text-violet-300",
    pill: "border-violet-400/35 bg-violet-500/15 text-violet-100",
  },
  amber: {
    wrap: "border-amber-400/35 bg-amber-500/[0.08]",
    label: "text-amber-200",
    pill: "border-amber-400/35 bg-amber-500/15 text-amber-100",
  },
};

const THEME_TOP_BAR: Record<Project["theme"], string> = {
  healthcare: "from-teal-400 via-cyan-300 to-sky-400",
  impact: "from-fuchsia-400 via-violet-400 to-cyan-400",
  ecommerce: "from-amber-300 via-orange-400 to-rose-400",
  security: "from-emerald-400 via-green-300 to-cyan-400",
};

const THEME_BADGE: Record<Project["theme"], string> = {
  healthcare: "border-teal-400/45 bg-teal-500/15 text-teal-200",
  impact: "border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-200",
  ecommerce: "border-amber-400/45 bg-amber-500/15 text-amber-200",
  security: "border-emerald-400/45 bg-emerald-500/15 text-emerald-200",
};

const DRAWER_TABS: { key: DrawerTab; label: string; color: string }[] = [
  { key: "overview", label: "Overview & Impact", color: "text-sky-300" },
  { key: "modules", label: "Modules & Features", color: "text-emerald-300" },
  { key: "stack", label: "Tech Stack", color: "text-fuchsia-300" },
];

export function ProjectDetailDrawer({
  project,
  allProjects,
  onClose,
  onSelectProject,
}: DrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>("overview");
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [imgIdx, setImgIdx] = useState(0);

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  useEffect(() => {
    setActiveTab("overview");
    setImgIdx(0);
  }, [project.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleTabSwitch = (nextTab: DrawerTab) => {
    const curOrder = DRAWER_TABS.findIndex((t) => t.key === activeTab);
    const nextOrder = DRAWER_TABS.findIndex((t) => t.key === nextTab);
    setSlideDir(nextOrder >= curOrder ? "next" : "prev");
    setActiveTab(nextTab);
  };

  const hasMultipleImgs = project.images.length > 1;
  const tabIndex = DRAWER_TABS.findIndex((t) => t.key === activeTab);

  return (
    <div
      className="fixed inset-0 z-[150] flex justify-end bg-black/82 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} detailed view`}
    >
      <div
        key={project.id}
        onClick={(e) => e.stopPropagation()}
        className="animate-drawer-in relative flex h-full w-full max-w-3xl flex-col overflow-hidden border-l border-white/15 bg-[#070b15] shadow-[-24px_0_90px_rgba(0,0,0,0.9)]"
      >
        {/* Top neon accent bar */}
        <div
          className={`h-[4px] w-full shrink-0 bg-gradient-to-r ${THEME_TOP_BAR[project.theme]}`}
          aria-hidden="true"
        />

        {/* Sticky Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#0b1020]/95 px-5 py-4 backdrop-blur-xl sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <span className="font-mono text-xs font-extrabold text-sky-400">
              {project.index}
            </span>
            <span
              className={`truncate rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${THEME_BADGE[project.theme]}`}
            >
              {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-zinc-200 transition-all hover:rotate-90 hover:border-white/35 hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Details Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
          {/* Title */}
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              <span className="text-gradient-animated">{project.title}</span>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-200 sm:text-base">
              {project.tagline}
            </p>
          </div>

          {/* Interactive Screenshot Media Slider */}
          {project.images.length > 0 && (
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  key={project.images[imgIdx].src}
                  src={project.images[imgIdx].src}
                  alt={project.images[imgIdx].alt}
                  className="animate-slide-next h-full w-full object-cover object-top"
                />

                {hasMultipleImgs && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setImgIdx(
                          (prev) =>
                            (prev - 1 + project.images.length) %
                            project.images.length
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur transition-all hover:scale-110 hover:bg-black"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setImgIdx((prev) => (prev + 1) % project.images.length)
                      }
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white backdrop-blur transition-all hover:scale-110 hover:bg-black"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-2.5 py-1.5 backdrop-blur">
                      {project.images.map((im, i) => (
                        <button
                          key={im.src}
                          type="button"
                          onClick={() => setImgIdx(i)}
                          aria-label={`Slide ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === imgIdx ? "w-5 bg-sky-400" : "w-1.5 bg-white/40"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
              {project.images[imgIdx]?.caption && (
                <div className="flex items-center justify-between border-t border-white/10 bg-[#0b1020] px-4 py-2 font-mono text-[11px] text-zinc-300">
                  <span className="truncate">{project.images[imgIdx].caption}</span>
                  {hasMultipleImgs && (
                    <span className="ml-3 shrink-0 text-sky-300">
                      {imgIdx + 1}/{project.images.length}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Smooth Sliding Segmented Tab Bar */}
          <div className="relative grid grid-cols-3 rounded-2xl border border-white/15 bg-[#0b1020] p-1">
            {/* Sliding active pill indicator */}
            <div
              className="pointer-events-none absolute bottom-1 top-1 w-[calc(33.333%-3px)] rounded-xl bg-gradient-to-r from-sky-500/25 via-emerald-500/25 to-fuchsia-500/25 shadow-[0_0_20px_rgba(56,189,248,0.22)] ring-1 ring-white/25 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(calc(${tabIndex * 100}% + ${tabIndex * 2}px))`,
              }}
              aria-hidden="true"
            />
            {DRAWER_TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => handleTabSwitch(t.key)}
                className={`relative z-10 rounded-xl px-2 py-2.5 font-mono text-[11px] font-bold transition-colors sm:text-xs ${
                  activeTab === t.key
                    ? "text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {t.key === "modules"
                  ? `Modules (${project.modules.length})`
                  : t.label}
              </button>
            ))}
          </div>

          {/* Animated Sliding Tab Panel */}
          <div
            key={`${project.id}-${activeTab}`}
            className={
              slideDir === "next" ? "animate-slide-next" : "animate-slide-prev"
            }
          >
            {activeTab === "overview" && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-sky-400/25 bg-sky-500/[0.05] p-5">
                  <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
                    <Sparkles className="h-4 w-4" />
                    Project Overview
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-200">
                    {project.overview}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.06] p-5">
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
                      <Target className="h-4 w-4" />
                      Problem Solved
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-200">
                      {project.problemSolved}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-violet-400/25 bg-violet-500/[0.06] p-5">
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-violet-300">
                      <UserCheck className="h-4 w-4" />
                      My Role
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-200">
                      {project.myRole}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "modules" && (
              <div className="grid gap-3 sm:grid-cols-2">
                {project.modules.map((mod, idx) => (
                  <div
                    key={mod.name}
                    className="group rounded-xl border border-white/10 bg-[#0b1121] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-[0_10px_28px_rgba(16,185,129,0.18)]"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <div>
                        <p className="text-sm font-bold text-white">
                          <span className="mr-1.5 font-mono text-[10px] text-sky-400">
                            0{idx + 1}
                          </span>
                          {mod.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-300/85">
                          {mod.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "stack" && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-fuchsia-300">
                  <Cpu className="h-4 w-4" />
                  Layered Technology Stack
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.stackBreakdown.map((group) => {
                    const st = BREAKDOWN_STYLES[group.accent];
                    return (
                      <div
                        key={group.label}
                        className={`rounded-2xl border p-4 ${st.wrap}`}
                      >
                        <p
                          className={`font-mono text-[11px] font-bold uppercase tracking-wider ${st.label}`}
                        >
                          {group.label}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold ${st.pill}`}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Action CTA */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
            <div className="flex items-center gap-2.5 text-sm text-zinc-200">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <span>Want to explore the source or talk about {project.title}?</span>
            </div>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-emerald-400 px-4 py-2 text-xs font-bold text-zinc-950 transition-transform hover:-translate-y-0.5"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub Profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Bottom Prev/Next Project Switcher */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-white/10 bg-[#0b1020]/95 px-5 py-3.5 backdrop-blur-xl sm:px-7">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex min-w-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-all hover:border-sky-400/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span className="truncate">{prevProject.title}</span>
          </button>
          <span className="hidden font-mono text-[11px] text-zinc-400 sm:inline">
            <Layers className="mr-1 inline h-3 w-3 text-sky-400" />
            {currentIdx + 1} / {allProjects.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex min-w-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-all hover:border-emerald-400/50 hover:text-white"
          >
            <span className="truncate">{nextProject.title}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
