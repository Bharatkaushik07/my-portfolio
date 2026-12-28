"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ArrowUp, Palette, RotateCcw } from "lucide-react";
import { IntroCurtain } from "@/components/IntroCurtain";
import { CustomCursor } from "@/components/CustomCursor";
import { FloatingDock } from "@/components/FloatingDock";
import { CommandPalette } from "@/components/CommandPalette";
import { AskBharatAI } from "@/components/AskBharatAI";
import { ResumeModal } from "@/components/ResumeModal";
import {
  SlideTransitionProvider,
  useSlideNavigation,
} from "@/components/TransitionContext";

type AccentMood = "aurora" | "emerald" | "sunset" | "cyber";

const MOODS: { key: AccentMood; label: string; dot: string }[] = [
  { key: "aurora", label: "Aurora", dot: "bg-sky-400" },
  { key: "emerald", label: "Emerald", dot: "bg-emerald-400" },
  { key: "sunset", label: "Sunset", dot: "bg-orange-400" },
  { key: "cyber", label: "Cyber", dot: "bg-fuchsia-400" },
];

function ShellInner({ children }: { children: ReactNode }) {
  const [replayKey, setReplayKey] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mood, setMood] = useState<AccentMood>("aurora");
  const [moodOpen, setMoodOpen] = useState(false);
  const { navigateWithSlide } = useSlideNavigation();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    const onCustom = () => setCmdOpen(true);
    const onOpenResume = () => setResumeOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("portfolio:open-cmd", onCustom);
    window.addEventListener("portfolio:open-resume", onOpenResume);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("portfolio:open-cmd", onCustom);
      window.removeEventListener("portfolio:open-resume", onOpenResume);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", mood);
  }, [mood]);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setReplayKey((k) => k + 1);
  };

  return (
    <>
      <IntroCurtain replayKey={replayKey} />
      <CustomCursor />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onReplayIntro={handleReplay}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <AskBharatAI />

      {children}

      {/* macOS-style floating active section dock */}
      <FloatingDock />

      {/* Bottom-left Theme Accent Mood Switcher + Replay Intro */}
      <div className="fixed bottom-5 left-5 z-50 hidden flex-col items-start gap-2 sm:flex">
        {moodOpen && (
          <div className="glass-dock animate-kinetic-up flex flex-col gap-1 rounded-2xl p-2">
            {MOODS.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => {
                  setMood(m.key);
                  setMoodOpen(false);
                }}
                className={`flex items-center gap-2 rounded-xl px-3 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                  mood === m.key
                    ? "bg-white/15 text-white"
                    : "text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100"
                }`}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${m.dot}`} />
                {m.label}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMoodOpen((o) => !o)}
            title="Switch glow accent theme"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0b1020]/90 px-3 py-2 font-mono text-[11px] font-semibold text-zinc-200 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-sky-400/50"
          >
            <Palette className="h-3.5 w-3.5 text-sky-400" />
            <span className="capitalize">{mood}</span>
          </button>
          <button
            type="button"
            onClick={handleReplay}
            title="Replay opening slider animation"
            className="inline-flex items-center gap-1.5 rounded-full border border-fuchsia-400/45 bg-[#0b1020]/90 px-3 py-2 font-mono text-[11px] font-semibold text-fuchsia-200 shadow-[0_8px_28px_rgba(168,85,247,0.3)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-fuchsia-300/75 hover:bg-fuchsia-500/20"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Intro</span>
          </button>
        </div>
      </div>

      {/* Bottom-right Back to Top (above sits Ask Bharat AI) */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={() => navigateWithSlide("#top", "Top")}
            aria-label="Scroll back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/50 bg-gradient-to-br from-sky-500/30 to-emerald-400/30 text-white shadow-[0_8px_28px_rgba(56,189,248,0.4)] backdrop-blur-md transition-all hover:-translate-y-1 hover:scale-105"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>
    </>
  );
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <SlideTransitionProvider>
      <ShellInner>{children}</ShellInner>
    </SlideTransitionProvider>
  );
}
