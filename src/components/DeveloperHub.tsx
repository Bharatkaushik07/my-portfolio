"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  GitBranch,
  Play,
  RefreshCw,
  Server,
  Star,
  Terminal,
  Users,
} from "lucide-react";
import { PROFILE, PROJECTS, SKILL_GROUPS } from "@/lib/data";
import { GithubIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

interface EndpointDef {
  id: string;
  method: "GET";
  path: string;
  label: string;
  latencyMs: number;
  payload: unknown;
}

const ENDPOINTS: EndpointDef[] = [
  {
    id: "developer",
    method: "GET",
    path: "/api/developer",
    label: "Developer Profile",
    latencyMs: 9,
    payload: {
      name: PROFILE.name,
      role: PROFILE.role,
      education: "MCA from MDU Rohtak",
      batch: "2024-2026",
      location: PROFILE.location,
      experience: "Fresher",
      auth: ["JWT", "Google OAuth 2.0", "RBAC"],
      seo_and_design: ["SEO", "Canva", "GSAP"],
      open_to_work: true,
    },
  },
  {
    id: "skills",
    method: "GET",
    path: "/api/skills",
    label: "Full Stack Skills",
    latencyMs: 11,
    payload: Object.fromEntries(
      SKILL_GROUPS.map((g) => [g.tag.toLowerCase(), g.skills.map((s) => s.name)])
    ),
  },
  {
    id: "projects",
    method: "GET",
    path: "/api/projects",
    label: "10+ Projects",
    latencyMs: 14,
    payload: {
      total: PROJECTS.length,
      flagship: PROJECTS.filter((p) => p.featured).map((p) => ({
        title: p.title,
        category: p.category,
        tech: p.tech.slice(0, 5),
      })),
    },
  },
  {
    id: "medcore",
    method: "GET",
    path: "/api/medcore/modules",
    label: "MedCore Modules",
    latencyMs: 12,
    payload: {
      project: "MedCore - Smart Hospital Management System",
      ai_engine: "Google Gemini AI + Text-to-Speech",
      auth: "Google OAuth 2.0 + RBAC",
      databases: ["SQL", "PostgreSQL"],
      modules: PROJECTS[0].modules.map((m) => m.name),
    },
  },
];

interface GhProfile {
  avatar_url?: string;
  public_repos?: number;
  followers?: number;
  following?: number;
  bio?: string | null;
  html_url?: string;
}

interface GhRepo {
  id: number;
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  description: string | null;
}

function ApiPlayground() {
  const [selectedId, setSelectedId] = useState(ENDPOINTS[0].id);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string>(
    JSON.stringify(ENDPOINTS[0].payload, null, 2)
  );
  const [lastLatency, setLastLatency] = useState(ENDPOINTS[0].latencyMs);
  const [copied, setCopied] = useState(false);

  const selected = ENDPOINTS.find((e) => e.id === selectedId) ?? ENDPOINTS[0];

  const runRequest = (ep: EndpointDef = selected) => {
    setSelectedId(ep.id);
    setLoading(true);
    setCopied(false);
    window.setTimeout(() => {
      setResponse(JSON.stringify(ep.payload, null, 2));
      setLastLatency(ep.latencyMs + Math.floor(Math.random() * 5));
      setLoading(false);
    }, 320);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SpotlightCard maxTilt={3} glowColor="rgba(16, 185, 129, 0.18)" className="h-full">
      <div className="glow-card-border flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-400/30 bg-[#080d19]/95 shadow-[0_24px_70px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <div className="h-[3px] w-full bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400" />

        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Interactive API Playground
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
            <Server className="h-3 w-3" />
            FastAPI Mock · 200 OK
          </span>
        </div>

        {/* Endpoint selector buttons */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 bg-black/25 px-4 py-3">
          {ENDPOINTS.map((ep) => (
            <button
              key={ep.id}
              type="button"
              onClick={() => runRequest(ep)}
              className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                selected.id === ep.id
                  ? "border border-emerald-400/50 bg-emerald-500/20 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.2)]"
                  : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-zinc-100"
              }`}
            >
              <span className="mr-1.5 text-emerald-400">{ep.method}</span>
              {ep.path}
            </button>
          ))}
        </div>

        {/* Request bar */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#0b1020] px-4 py-2.5">
          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
            GET
          </span>
          <span className="flex-1 truncate font-mono text-xs text-zinc-200">
            https://bharat-api.dev{selected.path}
          </span>
          <button
            type="button"
            onClick={() => runRequest(selected)}
            className="btn-shine inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-400 to-sky-400 px-3 py-1.5 font-mono text-[11px] font-bold text-zinc-950 transition-transform hover:scale-105"
          >
            {loading ? (
              <RefreshCw className="h-3 w-3 animate-spin" />
            ) : (
              <Play className="h-3 w-3" />
            )}
            Send
          </button>
        </div>

        {/* JSON response pane */}
        <div className="relative flex-1 bg-[#060911] p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10.5px]">
            <div className="flex items-center gap-2">
              <span className="text-emerald-300">● 200 OK</span>
              <span className="text-zinc-500">· {lastLatency}ms</span>
              <span className="text-zinc-500">· application/json</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> Copy
                </>
              )}
            </button>
          </div>

          <pre
            key={`${selected.id}-${lastLatency}`}
            className="animate-tab-in max-h-[260px] overflow-auto rounded-xl border border-white/[0.06] bg-black/50 p-4 font-mono text-[11.5px] leading-6 text-sky-200"
          >
            <code>{loading ? "// Fetching response..." : response}</code>
          </pre>
        </div>
      </div>
    </SpotlightCard>
  );
}

function LiveGitHubCard() {
  const [profile, setProfile] = useState<GhProfile | null>(null);
  const [repos, setRepos] = useState<GhRepo[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch("https://api.github.com/users/Bharatkaushik07"),
          fetch(
            "https://api.github.com/users/Bharatkaushik07/repos?sort=updated&per_page=4"
          ),
        ]);
        if (!uRes.ok) throw new Error("GitHub unavailable");
        const uData = (await uRes.json()) as GhProfile;
        const rData = rRes.ok ? ((await rRes.json()) as GhRepo[]) : [];
        if (active) {
          setProfile(uData);
          setRepos(Array.isArray(rData) ? rData : []);
          setState("ready");
        }
      } catch {
        if (active) setState("fallback");
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <SpotlightCard maxTilt={3.5} glowColor="rgba(168, 85, 247, 0.2)" className="h-full">
      <div className="glow-card-border flex h-full flex-col overflow-hidden rounded-3xl border border-violet-400/30 bg-[#080d19]/95 shadow-[0_24px_70px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <div className="h-[3px] w-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400" />

        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <GithubIcon className="h-4 w-4 text-violet-300" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
              Live GitHub Stats
            </span>
          </div>
          <span className="rounded-full border border-violet-400/35 bg-violet-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-violet-200">
            {PROFILE.githubHandle}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            {/* Profile top */}
            <div className="flex items-center gap-3.5">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt="Bharat Kaushik GitHub avatar"
                  className="h-14 w-14 rounded-2xl border border-violet-400/40 object-cover shadow-lg"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/40 bg-violet-500/20 font-mono text-lg font-extrabold text-violet-200">
                  BK
                </div>
              )}
              <div>
                <p className="text-base font-extrabold text-white">
                  {PROFILE.name}
                </p>
                <p className="font-mono text-xs text-sky-300">
                  github.com/Bharatkaushik07
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400">
                  {profile?.bio || "MCA from MDU Rohtak · Full Stack Developer"}
                </p>
              </div>
            </div>

            {/* Live counters */}
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 text-center">
                <p className="text-lg font-extrabold text-sky-300">
                  {state === "ready" ? profile?.public_repos ?? 0 : "10+"}
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400">
                  <GitBranch className="h-3 w-3" />
                  Repos
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 text-center">
                <p className="text-lg font-extrabold text-emerald-300">
                  {state === "ready" ? profile?.followers ?? 0 : "Live"}
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] text-zinc-400">
                  <Users className="h-3 w-3" />
                  Followers
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-3 text-center">
                <p className="text-lg font-extrabold text-fuchsia-300">
                  {state === "ready" ? profile?.following ?? 0 : "Active"}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                  Following
                </p>
              </div>
            </div>

            {/* Recent Repositories */}
            <div className="mt-5">
              <p className="mb-2.5 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                {repos.length > 0 ? "Latest Updated Repositories" : "Highlighted Activity"}
              </p>

              {repos.length > 0 ? (
                <div className="space-y-2">
                  {repos.slice(0, 3).map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition-all hover:border-sky-400/45 hover:bg-sky-500/10"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-white group-hover:text-sky-300">
                          {repo.name}
                        </p>
                        <p className="truncate text-[10px] text-zinc-400">
                          {repo.language || "Web Project"}
                        </p>
                      </div>
                      <div className="ml-2 flex shrink-0 items-center gap-2 font-mono text-[10px] text-amber-200">
                        <span className="inline-flex items-center gap-0.5">
                          <Star className="h-3 w-3" />
                          {repo.stargazers_count}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-sky-300" />
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-zinc-300">
                  {state === "loading"
                    ? "Fetching live GitHub profile data..."
                    : "Visit @Bharatkaushik07 on GitHub to explore repositories, commits, and active Full Stack projects."}
                </div>
              )}
            </div>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-400 px-4 py-2.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            <GithubIcon className="h-4 w-4" />
            Visit GitHub Profile
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
}

export function DeveloperHub() {
  return (
    <section
      id="api-lab"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              06 / Live API Lab &amp; GitHub
            </span>
            <h2 className="heading-underline text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Test my{" "}
              <span className="text-gradient-emerald">API Playground</span> &amp;
              GitHub.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base">
            Click any FastAPI-style endpoint to inspect live JSON responses, or
            view real-time GitHub stats from{" "}
            <span className="font-mono text-sky-300">{PROFILE.githubHandle}</span>.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-7">
            <ApiPlayground />
          </Reveal>
          <Reveal direction="right" delay={100} className="lg:col-span-5">
            <LiveGitHubCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
