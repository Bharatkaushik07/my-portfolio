"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Copy,
  Download,
  FolderGit2,
  Hash,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS, type Project } from "@/lib/data";
import { useSlideNavigation } from "@/components/TransitionContext";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onReplayIntro: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  sublabel: string;
  group: "Navigate" | "Projects (10+)" | "Quick Actions";
  action: () => void;
  icon: "hash" | "project" | "download" | "copy" | "replay";
}

export function CommandPalette({
  open,
  onClose,
  onReplayIntro,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const { navigateWithSlide } = useSlideNavigation();

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      { id: "nav-top", label: "Home / Hero", sublabel: "Back to top", group: "Navigate", icon: "hash", action: () => navigateWithSlide("#top", "Home") },
      { id: "nav-about", label: "About Me & Snapshot", sublabel: "Education & Journey", group: "Navigate", icon: "hash", action: () => navigateWithSlide("#about", "About") },
      { id: "nav-flow", label: "Full Stack Flow", sublabel: "Frontend → Backend → DB", group: "Navigate", icon: "hash", action: () => navigateWithSlide("#architecture", "Flow") },
      { id: "nav-skills", label: "Technical Skills", sublabel: "19+ resume skills", group: "Navigate", icon: "hash", action: () => navigateWithSlide("#skills", "Skills") },
      { id: "nav-projects", label: "Projects (10+ Builds)", sublabel: "Flagship & lab builds", group: "Navigate", icon: "hash", action: () => navigateWithSlide("#projects", "Projects") },
      { id: "nav-services", label: "What I Build & Strengths", sublabel: "Capabilities & hiring slider", group: "Navigate", icon: "hash", action: () => navigateWithSlide("#capabilities", "Services") },
      { id: "nav-api", label: "Live API Lab & GitHub Stats", sublabel: "Test endpoints & repos", group: "Navigate", icon: "hash", action: () => navigateWithSlide("#api-lab", "API Lab") },
      { id: "nav-contact", label: "Contact Bharat", sublabel: PROFILE.email, group: "Navigate", icon: "hash", action: () => navigateWithSlide("#contact", "Contact") },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p: Project) => ({
      id: `proj-${p.id}`,
      label: `${p.index} · ${p.title}`,
      sublabel: p.category,
      group: "Projects (10+)",
      icon: "project",
      action: () => {
        navigateWithSlide("#projects", p.title);
        window.setTimeout(() => {
          window.dispatchEvent(
            new CustomEvent("portfolio:open-project", { detail: p.id })
          );
        }, 360);
      },
    }));

    const quickItems: CommandItem[] = [
      {
        id: "act-ai",
        label: "Open Ask Bharat AI Assistant",
        sublabel: "Ask about skills, MCA, MedCore & more",
        group: "Quick Actions",
        icon: "replay",
        action: () => window.dispatchEvent(new CustomEvent("portfolio:open-ai")),
      },
      {
        id: "act-resume-preview",
        label: "Preview Resume Modal",
        sublabel: "View summary or PDF inline",
        group: "Quick Actions",
        icon: "download",
        action: () =>
          window.dispatchEvent(new CustomEvent("portfolio:open-resume")),
      },
      {
        id: "act-resume",
        label: "Download Resume PDF",
        sublabel: "Bharat-Kaushik-Resume.pdf",
        group: "Quick Actions",
        icon: "download",
        action: () => {
          const a = document.createElement("a");
          a.href = PROFILE.resumeUrl;
          a.download = "Bharat-Kaushik-Resume.pdf";
          a.click();
        },
      },
      {
        id: "act-email",
        label: "Copy Email Address",
        sublabel: PROFILE.email,
        group: "Quick Actions",
        icon: "copy",
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
        },
      },
      {
        id: "act-replay",
        label: "Replay Intro Animation",
        sublabel: "5-panel neon shutter reveal",
        group: "Quick Actions",
        icon: "replay",
        action: onReplayIntro,
      },
    ];

    return [...navItems, ...projectItems, ...quickItems];
  }, [navigateWithSlide, onReplayIntro]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (i) =>
          i.label.toLowerCase().includes(q) ||
          i.sublabel.toLowerCase().includes(q) ||
          i.group.toLowerCase().includes(q)
      )
    : items;

  const groups: CommandItem["group"][] = [
    "Navigate",
    "Projects (10+)",
    "Quick Actions",
  ];

  const renderIcon = (kind: CommandItem["icon"]) => {
    switch (kind) {
      case "project":
        return <FolderGit2 className="h-4 w-4 text-emerald-400" />;
      case "download":
        return <Download className="h-4 w-4 text-sky-400" />;
      case "copy":
        return <Copy className="h-4 w-4 text-amber-300" />;
      case "replay":
        return <RotateCcw className="h-4 w-4 text-fuchsia-400" />;
      default:
        return <Hash className="h-4 w-4 text-violet-400" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-[210] flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-md sm:pt-28"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette quick launcher"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-kinetic-up glow-card-border w-full max-w-xl overflow-hidden rounded-2xl border border-white/20 bg-[#080d1a]/95 shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-sky-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, 10+ projects, or actions..."
            className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-zinc-300 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[56vh] overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-zinc-500">
              No matches for &quot;{query}&quot;
            </div>
          ) : (
            groups.map((group) => {
              const list = filtered.filter((i) => i.group === group);
              if (list.length === 0) return null;
              return (
                <div key={group} className="mb-3 last:mb-0">
                  <p className="px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    {group}
                  </p>
                  <div className="space-y-1">
                    {list.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          item.action();
                        }}
                        className="group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-all hover:bg-gradient-to-r hover:from-sky-500/15 hover:to-emerald-500/10"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                            {renderIcon(item.icon)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-zinc-100 group-hover:text-white">
                              {item.label}
                            </p>
                            <p className="truncate text-xs text-zinc-500">
                              {item.sublabel}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-300" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer tip */}
        <div className="flex items-center justify-between border-t border-white/10 bg-black/40 px-4 py-2 font-mono text-[10px] text-zinc-500">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-sky-400" />
            Quick Jump Launcher
          </span>
          <span>ESC to close · Ctrl+K to open</span>
        </div>
      </div>
    </div>
  );
}
