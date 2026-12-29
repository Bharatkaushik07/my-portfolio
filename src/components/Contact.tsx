"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { PROFILE } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  const mailtoFallback = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
  )}&body=${encodeURIComponent(
    `Hi Bharat,\n\n${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
  )}`;

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.06] pb-32 pt-20 sm:pb-36 sm:pt-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-12 flex flex-col gap-3">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-fuchsia-400">
            07 / Contact
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s build{" "}
            <span className="text-gradient-animated">something impactful</span>.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-zinc-300">
            Fresher Full Stack Developer eager to contribute to real-world
            projects using React.js, Redux Toolkit, Python, FastAPI, SQL, PostgreSQL,
            and REST APIs. Reach out directly via email or send a message below.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct contact details */}
          <Reveal direction="left" className="space-y-5 lg:col-span-5">
            <div className="glow-card-border rounded-2xl border border-white/[0.08] bg-[#0e121b]/85 p-6 backdrop-blur-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Direct Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 inline-flex items-center gap-2 break-all text-base font-semibold text-white transition-colors hover:text-sky-400 sm:text-lg"
              >
                <Mail className="h-5 w-5 shrink-0 text-sky-400" />
                {PROFILE.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400/15 px-3.5 py-2 text-xs font-medium text-sky-300 transition-colors hover:bg-sky-400/25"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open Email App
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.08]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0e121b]/85 p-6 backdrop-blur-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Elsewhere
              </p>
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 text-sm text-zinc-300">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-teal-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-zinc-100">
                      {PROFILE.location}
                    </p>
                    <p className="text-xs text-zinc-500">
                      Available for remote &amp; onsite
                    </p>
                  </div>
                </div>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-m-1.5 flex items-center gap-3 rounded-xl p-1.5 text-sm text-zinc-300 transition-colors hover:bg-white/[0.04]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-200">
                    <GithubIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-zinc-100">GitHub</p>
                    <p className="font-mono text-xs text-zinc-500">
                      {PROFILE.githubHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-m-1.5 flex items-center gap-3 rounded-xl p-1.5 text-sm text-zinc-300 transition-colors hover:bg-white/[0.04]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-sky-400">
                    <LinkedinIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-zinc-100">LinkedIn</p>
                    <p className="text-xs text-zinc-500">
                      Connect professionally
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Contact Form UI */}
          <Reveal direction="right" delay={100} className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0e121b]/85 p-6 backdrop-blur-xl sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    Message ready to send
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                    Thanks,{" "}
                    <span className="font-medium text-zinc-200">
                      {form.name}
                    </span>
                    . This form runs in UI preview mode — click below to send it
                    directly via your email client to{" "}
                    <span className="text-sky-400">{PROFILE.email}</span>.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoFallback}
                      className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-teal-300 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-transform hover:-translate-y-0.5"
                    >
                      <Send className="h-4 w-4" />
                      Send via Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.08]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Write Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                      >
                        Name <span className="text-sky-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Your name"
                        className="w-full rounded-xl border border-white/10 bg-[#080a10]/90 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                      >
                        Email <span className="text-sky-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/10 bg-[#080a10]/90 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          subject: e.target.value,
                        }))
                      }
                      placeholder="Role opportunity, freelance project, or hello"
                      className="w-full rounded-xl border border-white/10 bg-[#080a10]/90 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                    >
                      Message <span className="text-sky-400">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Tell me about your team, project, or timeline..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#080a10]/90 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/15"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                    <p className="text-xs text-zinc-500">
                      Or email{" "}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-zinc-300 underline decoration-white/20 underline-offset-4 hover:text-sky-400"
                      >
                        {PROFILE.email}
                      </a>{" "}
                      directly.
                    </p>
                    <button
                      type="submit"
                      className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-teal-300 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-sky-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sky-400/35 active:scale-[0.98] sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
