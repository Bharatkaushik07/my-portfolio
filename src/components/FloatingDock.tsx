"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  Code2,
  FolderGit2,
  Home,
  Layers,
  Mail,
  Terminal,
  User,
} from "lucide-react";
import { useSlideNavigation } from "@/components/TransitionContext";

const DOCK_ITEMS = [
  { id: "top", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "architecture", label: "Flow", icon: Layers },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "projects", label: "10+ Projects", icon: FolderGit2 },
  { id: "capabilities", label: "Services", icon: Briefcase },
  { id: "api-lab", label: "API Lab", icon: Terminal },
  { id: "contact", label: "Contact", icon: Mail },
];

export function FloatingDock() {
  const [activeId, setActiveId] = useState("top");
  const [visible, setVisible] = useState(false);
  const { navigateWithSlide } = useSlideNavigation();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 220);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = "top";
      for (const item of DOCK_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Quick section dock"
      className={`fixed bottom-5 left-1/2 z-50 hidden -translate-x-1/2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:block ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-12 opacity-0"
      }`}
    >
      <div className="glass-dock flex items-center gap-1 rounded-2xl px-2 py-2">
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateWithSlide(`#${item.id}`, item.label)}
              title={item.label}
              className={`group relative flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-semibold transition-all duration-300 ${
                active
                  ? "bg-gradient-to-r from-sky-500/25 via-emerald-500/20 to-violet-500/25 text-white ring-1 ring-white/25"
                  : "text-zinc-400 hover:bg-white/[0.07] hover:text-zinc-100"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110 ${
                  active ? "text-sky-300" : ""
                }`}
              />
              {active && <span>{item.label}</span>}
              {active && (
                <span
                  className="animate-pulse-soft absolute -top-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
