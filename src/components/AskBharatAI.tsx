"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bot, Check, Copy, RotateCcw, Send, Sparkles, X } from "lucide-react";

interface ChatMessage {
  id: number;
  role: "assistant" | "user";
  text: string;
}

const QUICK_PROMPTS = [
  "Skills batao",
  "MedCore ke bare mein",
  "What is JWT?",
  "GSAP & SEO kya hai?",
  "MCA & Contact?",
];

function renderFormattedText(text: string) {
  // Lightweight safe formatting for **bold** and `code` spans
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-white/10 px-1 py-0.5 font-mono text-[10.5px] text-sky-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function AskBharatAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"gemini-live" | "smart-local">("smart-local");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      text: "Hey! Main **Ask Bharat AI** hoon ✨ Mujhse kuch bhi poochho — Bharat ke skills (`HTML5`, `CSS3`, `React.js`, `Next.js`, `GSAP`, `Python`, `FastAPI`, `JWT`, `SEO`, `Canva`), **MCA from MDU Rohtak**, **10+ projects**, ya koi bhi tech doubt!",
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);
  const streamRef = useRef<number | null>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("portfolio:open-ai", onOpen);
    return () => {
      window.removeEventListener("portfolio:open-ai", onOpen);
      if (streamRef.current) window.clearInterval(streamRef.current);
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const streamAssistantText = (fullText: string) => {
    const msgId = Date.now() + 1;
    const words = fullText.split(" ");
    let cursor = 0;

    setMessages((prev) => [...prev, { id: msgId, role: "assistant", text: "" }]);

    streamRef.current = window.setInterval(() => {
      cursor += 2;
      const slice = words.slice(0, cursor).join(" ");
      setMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, text: slice } : m))
      );
      if (cursor >= words.length && streamRef.current) {
        window.clearInterval(streamRef.current);
        streamRef.current = null;
      }
    }, 28);
  };

  const sendQuery = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { id: Date.now(), role: "user", text };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: nextHistory.slice(-8).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });
      const data = (await res.json()) as {
        reply?: string;
        mode?: "gemini-live" | "smart-local";
      };
      if (data.mode) setMode(data.mode);
      setLoading(false);
      streamAssistantText(
        data.reply ||
          "Sorry, main abhi reply nahi kar paya. Dobara try karo!"
      );
    } catch {
      setLoading(false);
      streamAssistantText(
        "Network issue aa gaya! Ek baar phir try karo ya Bharat ko `bharatkaushik57@gmail.com` par email karo."
      );
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuery(input);
  };

  const handleClear = () => {
    if (streamRef.current) {
      window.clearInterval(streamRef.current);
      streamRef.current = null;
    }
    setMessages([
      {
        id: Date.now(),
        role: "assistant",
        text: "Chat clear ho gaya! Batao ab kya jaanna hai — **skills**, **projects**, **JWT/GSAP/SEO**, ya kuch aur?",
      },
    ]);
  };

  const handleCopy = async (id: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[110] flex flex-col items-end gap-2.5 sm:bottom-[68px] sm:right-5">
      {open && (
        <div
          className="animate-kinetic-up glow-card-border flex h-[430px] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#080d1a]/96 shadow-[0_28px_90px_rgba(0,0,0,0.85)] md:backdrop-blur-xl"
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
                  {mode === "gemini-live" ? "Gemini Live AI" : "Gemini-Style Smart AI"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleClear}
                title="Clear chat"
                aria-label="Clear chat"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-zinc-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI chat"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-zinc-300 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-xs leading-relaxed">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`group flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 ${
                    m.role === "user"
                      ? "rounded-br-sm bg-gradient-to-r from-sky-500 to-emerald-400 font-medium text-zinc-950"
                      : "rounded-bl-sm border border-white/10 bg-white/[0.06] text-zinc-100"
                  }`}
                >
                  {m.role === "assistant"
                    ? renderFormattedText(m.text)
                    : m.text}
                </div>
                {m.role === "assistant" && m.text.length > 0 && (
                  <button
                    type="button"
                    onClick={() => void handleCopy(m.id, m.text)}
                    className="mt-1 inline-flex items-center gap-1 px-1 font-mono text-[9.5px] text-zinc-500 transition-colors hover:text-sky-300"
                  >
                    {copiedId === m.id ? (
                      <>
                        <Check className="h-2.5 w-2.5 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-2.5 w-2.5" /> Copy
                      </>
                    )}
                  </button>
                )}
              </div>
            ))}
            {loading && (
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
                onClick={() => void sendQuery(q)}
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
              placeholder="Kuch bhi poochho (English / Hinglish)..."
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
        className="btn-shine group relative inline-flex items-center gap-2 rounded-full border border-sky-300/50 bg-gradient-to-r from-sky-500 via-violet-500 to-emerald-400 px-3.5 py-2 text-xs font-extrabold text-white shadow-[0_10px_32px_rgba(56,189,248,0.42)] transition-all hover:-translate-y-1 hover:shadow-[0_14px_42px_rgba(168,85,247,0.52)] sm:px-4 sm:py-2.5"
      >
        <Sparkles className="h-4 w-4 animate-pulse" />
        <span>{open ? "Close AI" : "Ask Bharat AI"}</span>
      </button>
    </div>
  );
}
