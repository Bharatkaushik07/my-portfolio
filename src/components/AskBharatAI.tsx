"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { PROFILE, PROJECTS } from "@/lib/data";

interface ChatMessage {
  id: number;
  role: "assistant" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "What are Bharat's skills?",
  "Tell me about MedCore",
  "Education & batch?",
  "List 10+ projects",
  "How to contact him?",
];

// Built-in smart resume knowledge engine (swap with a FastAPI + Google Gemini AI call anytime!)
function getAssistantReply(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("medcore") || q.includes("hospital")) {
    return "MedCore is Bharat's flagship Smart Hospital Management System built with React.js, JavaScript, Python, FastAPI, SQLite, REST APIs, Google OAuth 2.0 & Google Gemini AI. It covers 9 modules: Admin Dashboard, Doctor, Patient, OPD, IPD, Laboratory, Pharmacy, Billing & Blood Bank, and Emergency Management — plus text-to-speech and RBAC!";
  }
  if (q.includes("nirnay") || q.includes("alcohol") || q.includes("calculator")) {
    return "Nirnay Foundation (Suraksha Mission 2026) is a responsive multi-page social-impact web app built with React.js, Vite, Tailwind CSS, React Router DOM, Redux Toolkit, Axios, Python & FastAPI. It features an interactive Alcohol Health Impact Calculator, dynamic image galleries, and quick Helpline access.";
  }
  if (q.includes("amazon")) {
    return "Amazon Clone is a responsive e-commerce storefront crafted with HTML, CSS & JavaScript — featuring custom navigation, a search interface, hero banner slider, and multi-category product cards.";
  }
  if (q.includes("cyber") || q.includes("security") || q.includes("defense")) {
    return "Cyber Security Defense Network simulates network defense mechanisms focused on threat detection strategies, alert severity awareness, and system security hardening.";
  }
  if (q.includes("skill") || q.includes("stack") || q.includes("tech")) {
    return "Frontend: HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Vite, Redux Toolkit, React Router DOM, Tailwind CSS & Bootstrap.\n\nBackend: Python, FastAPI, REST APIs & Axios.\nDatabase: SQLite.\nTools & AI: Git/GitHub, Google OAuth 2.0, Google Gemini AI, VS Code, Termux & Acode.";
  }
  if (q.includes("educat") || q.includes("mca") || q.includes("college") || q.includes("degree") || q.includes("batch")) {
    return "Bharat Kaushik is an MCA Post Graduate (2024–2026) from Aggarwal College (MDU Rohtak) and holds a B.Com (Vocational) degree from Aggarwal College (2021–2023).";
  }
  if (q.includes("project") || q.includes("10") || q.includes("build")) {
    return `Bharat showcases ${PROJECTS.length}+ projects including 4 flagship builds (MedCore, Nirnay Foundation, Amazon Clone, Cyber Security Defense Network) plus 6 lab/utility builds (Gemini AI Chat Assistant, Health Impact Calculator, FastAPI Auth & RBAC Starter, TaskFlow Manager, Pulse Weather Hub & Portfolio v2). Click any card or press Ctrl+K to inspect!`;
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach") || q.includes("location")) {
    return `You can email Bharat directly at ${PROFILE.email}, check GitHub (${PROFILE.githubHandle}), or use the Contact form below. He's based in Faridabad, Haryana (Delhi NCR) and open to Full Stack Developer roles (remote & onsite).`;
  }
  if (q.includes("fresher") || q.includes("experience") || q.includes("why")) {
    return "Bharat is a motivated Fresher Full Stack Developer (MCA Post Graduate, 2024–2026) who ships complete vertical slices — from React/Next.js + Redux UIs to Python/FastAPI REST APIs, SQLite storage, Google OAuth 2.0, and Gemini AI. Bilingual in Hindi & English.";
  }

  return `Great question! I'm Bharat's portfolio assistant. Ask me about his Skills (Frontend/Backend/SQLite), Education (MCA Post Graduate 2024–2026), Projects (MedCore, Nirnay, Amazon Clone, Cyber Defense & more), or how to contact him at ${PROFILE.email}.`;
}

export function AskBharatAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      text: "Hey! I'm Ask Bharat AI ✨ Ask me anything about Bharat's MCA background, Full Stack skills, or 10+ projects (like MedCore or Nirnay Foundation).",
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("portfolio:open-ai", onOpen);
    return () => window.removeEventListener("portfolio:open-ai", onOpen);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const sendQuery = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;

    const userMsg: ChatMessage = { id: Date.now(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      const reply = getAssistantReply(text);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "assistant", text: reply },
      ]);
      setTyping(false);
    }, 520);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuery(input);
  };

  return (
    <div className="fixed bottom-[68px] right-5 z-[110] flex flex-col items-end gap-3">
      {open && (
        <div
          className="animate-kinetic-up glow-card-border flex h-[430px] w-[calc(100vw-2.5rem)] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#080d1a]/95 shadow-[0_28px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          role="dialog"
          aria-label="Ask Bharat AI assistant"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-sky-500/15 via-violet-500/15 to-emerald-500/15 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-sky-400/45 bg-sky-500/20 text-sky-300 shadow-[0_0_16px_rgba(56,189,248,0.35)]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">Ask Bharat AI</p>
                <p className="flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Resume Assistant · Instant
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI chat"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-zinc-300 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 ${
                    m.role === "user"
                      ? "rounded-br-sm bg-gradient-to-r from-sky-500 to-emerald-400 font-medium text-zinc-950"
                      : "rounded-bl-sm border border-white/10 bg-white/[0.06] text-zinc-100"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-zinc-300">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-400" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-fuchsia-400 [animation-delay:240ms]" />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick prompt chips */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-white/[0.07] px-3 py-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuery(q)}
                className="shrink-0 rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-sky-200 transition-colors hover:border-sky-300/60 hover:bg-sky-500/20"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-black/40 p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, MedCore, MCA..."
              className="flex-1 rounded-xl border border-white/10 bg-[#0b1020] px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-sky-400/60"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-sky-400 to-emerald-400 text-zinc-950 transition-transform hover:scale-105"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating AI Orb Trigger */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open Ask Bharat AI assistant"
        className="btn-shine group relative inline-flex items-center gap-2 rounded-full border border-sky-300/50 bg-gradient-to-r from-sky-500 via-violet-500 to-emerald-400 px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_10px_35px_rgba(56,189,248,0.45)] transition-all hover:-translate-y-1 hover:shadow-[0_14px_42px_rgba(168,85,247,0.55)]"
      >
        <Sparkles className="h-4 w-4 animate-pulse" />
        <span>{open ? "Close AI" : "Ask Bharat AI"}</span>
      </button>
    </div>
  );
}
