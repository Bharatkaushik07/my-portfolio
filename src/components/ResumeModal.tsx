"use client";

import { useEffect, useState } from "react";
import { Download, FileText, Mail, MapPin, X } from "lucide-react";
import { PROFILE, PROJECTS, SKILL_GROUPS } from "@/lib/data";

export function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [view, setView] = useState<"card" | "pdf">("card");

  useEffect(() => {
    if (!open) return;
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

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[195] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resume preview modal"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-kinetic-up glow-card-border flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#080d1a] shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b1020] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-sky-400" />
            <p className="text-sm font-extrabold text-white">
              Resume Preview — {PROFILE.name}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border border-white/15 bg-black/40 p-0.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setView("card")}
                className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                  view === "card" ? "bg-sky-500/25 text-sky-200" : "text-zinc-400 hover:text-white"
                }`}
              >
                Summary
              </button>
              <button
                type="button"
                onClick={() => setView("pdf")}
                className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                  view === "pdf" ? "bg-emerald-500/25 text-emerald-200" : "text-zinc-400 hover:text-white"
                }`}
              >
                PDF File
              </button>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download="Bharat-Kaushik-Resume.pdf"
              className="btn-shine inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-400 to-emerald-400 px-3.5 py-1.5 text-xs font-bold text-zinc-950"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-zinc-300 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {view === "pdf" ? (
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-black">
              <iframe
                src={PROFILE.resumeUrl}
                title="Bharat Kaushik Resume PDF"
                className="h-[64vh] w-full"
              />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Top banner */}
              <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-sky-500/15 via-violet-500/10 to-emerald-500/15 p-5">
                <h2 className="text-2xl font-extrabold text-white">
                  {PROFILE.name}
                </h2>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-sky-300">
                  {PROFILE.role} · Fresher
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-zinc-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-emerald-400" />
                    {PROFILE.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-sky-400" />
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-widest text-amber-300">
                  Education
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-sm font-bold text-white">
                      MCA from MDU Rohtak
                    </p>
                    <p className="text-xs text-zinc-400">
                      Master of Computer Applications (2024–2026)
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <p className="text-sm font-bold text-white">
                      B.Com (Computer Application)
                    </p>
                    <p className="text-xs text-zinc-400">
                      Aggarwal College (2021–2023)
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-widest text-sky-300">
                  Technical Skills (Frontend → Backend → Database → Tools &amp; AI)
                </h3>
                <div className="space-y-2.5">
                  {SKILL_GROUPS.map((g) => (
                    <div
                      key={g.title}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                    >
                      <p className="font-mono text-[11px] font-bold text-emerald-300">
                        {g.title}
                      </p>
                      <p className="mt-1 text-xs text-zinc-200">
                        {g.skills.map((s) => s.name).join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Projects */}
              <div>
                <h3 className="mb-2.5 font-mono text-xs font-bold uppercase tracking-widest text-fuchsia-300">
                  Flagship Projects
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {PROJECTS.filter((p) => p.featured).map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5"
                    >
                      <p className="text-sm font-bold text-white">{p.title}</p>
                      <p className="mt-1 text-xs text-zinc-400">{p.category}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
