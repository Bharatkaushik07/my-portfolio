import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#05070e] px-6 text-center text-zinc-100">
      {/* Ambient neon orbs */}
      <div
        className="animate-aurora-1 pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-sky-500/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="animate-aurora-2 pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      <div className="glow-card-border relative max-w-lg rounded-3xl border border-white/15 bg-[#090e1a]/90 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-10">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-rose-400/35 bg-rose-500/15 px-3.5 py-1 font-mono text-xs font-bold text-rose-300">
          <Terminal className="h-3.5 w-3.5" />
          HTTP 404 · Route Not Found
        </div>

        <h1 className="text-7xl font-extrabold tracking-tight sm:text-8xl">
          <span className="text-gradient-animated">404</span>
        </h1>

        <p className="mt-4 text-lg font-semibold text-white">
          Oops! Yeh page exist nahi karta.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Looks like this route isn&apos;t registered in the app router. Let&apos;s
          slide you right back to Bharat Kaushik&apos;s portfolio.
        </p>

        <div className="mt-7 flex justify-center">
          <Link
            href="/"
            className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 via-emerald-400 to-teal-300 px-6 py-3 text-sm font-bold text-zinc-950 shadow-[0_10px_32px_rgba(56,189,248,0.35)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
