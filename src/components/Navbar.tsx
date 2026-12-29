"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download, Search, Clock } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { useSlideNavigation } from "@/components/TransitionContext";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Flow", href: "#architecture" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#capabilities" },
  { label: "API Lab", href: "#api-lab" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState("");
  const { navigateWithSlide } = useSlideNavigation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    navigateWithSlide(href, label);
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("portfolio:open-cmd"));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-white/[0.1] bg-[#05070e]/85 shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, "#top", "Home")}
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/35 bg-gradient-to-br from-sky-500/25 via-violet-500/20 to-emerald-400/25 font-mono text-xs font-bold text-sky-200 shadow-[0_0_20px_rgba(56,189,248,0.28)] transition-all duration-300 group-hover:scale-105 group-hover:border-sky-300/70">
              {PROFILE.monogram}
            </span>
            <span className="hidden sm:inline">
              {PROFILE.name}
              <span className="text-gradient-animated">.</span>
            </span>
          </a>

          {istTime && (
            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300 xl:inline-flex">
              <Clock className="h-3 w-3" />
              {istTime} IST
            </span>
          )}
        </div>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href, link.label)}
              className="rounded-lg px-2.5 py-2 text-sm text-zinc-300 transition-all hover:bg-white/[0.07] hover:text-white"
            >
              {link.label}
            </a>
          ))}

          {/* Stylish Ctrl+K Quick Launcher Button */}
          <button
            type="button"
            onClick={openCommandPalette}
            className="ml-2 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-all hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-white"
            title="Open quick launcher (Ctrl+K)"
          >
            <Search className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="rounded border border-white/15 bg-black/40 px-1.5 py-0.5 text-[10px] text-zinc-400">
              ⌘K
            </kbd>
          </button>

          <a
            href={PROFILE.resumeUrl}
            download="Bharat-Kaushik-Resume.pdf"
            className="btn-shine ml-2 inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-gradient-to-r from-sky-500/20 to-emerald-400/20 px-3.5 py-1.5 text-sm font-semibold text-sky-100 transition-all hover:border-sky-300/70 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Open search palette"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-sky-300"
          >
            <Search className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/[0.08] bg-[#05070e]/95 px-6 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.label)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.07] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download="Bharat-Kaushik-Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/20 px-4 py-2.5 text-sm font-semibold text-sky-100"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
