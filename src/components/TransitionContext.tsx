"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface TransitionContextValue {
  navigateWithSlide: (href: string, label?: string) => void;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateWithSlide: (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  },
});

export function useSlideNavigation() {
  return useContext(TransitionContext);
}

export function SlideTransitionProvider({ children }: { children: ReactNode }) {
  const [wipe, setWipe] = useState<{ key: number; label: string } | null>(null);

  const navigateWithSlide = useCallback((href: string, label?: string) => {
    if (!href.startsWith("#")) return;
    const id = href.slice(1);
    const prettyLabel =
      label || (id === "top" ? "Home" : id.charAt(0).toUpperCase() + id.slice(1));

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "auto" });
      return;
    }

    const key = Date.now();
    setWipe({ key, label: prettyLabel });

    // Scroll right behind the peak of the neon slide curtain
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "instant" });
      }
    }, 300);

    window.setTimeout(() => {
      setWipe((prev) => (prev && prev.key === key ? null : prev));
    }, 660);
  }, []);

  return (
    <TransitionContext.Provider value={{ navigateWithSlide }}>
      {children}
      {wipe && (
        <div
          key={wipe.key}
          className="pointer-events-none fixed inset-0 z-[180] overflow-hidden"
          aria-hidden="true"
        >
          <div className="animate-wipe-sweep absolute -inset-x-[15%] inset-y-0 flex items-center justify-center bg-gradient-to-r from-sky-500 via-violet-600 to-emerald-500 shadow-[0_0_80px_rgba(56,189,248,0.6)]">
            <div className="absolute inset-0 bg-[#070b15]/82" />
            <div className="relative skew-x-[12deg] text-center">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-sky-300">
                Sliding To
              </span>
              <p className="mt-1 text-3xl font-extrabold tracking-tight text-gradient-animated sm:text-5xl">
                {wipe.label}
              </p>
            </div>
          </div>
        </div>
      )}
    </TransitionContext.Provider>
  );
}
