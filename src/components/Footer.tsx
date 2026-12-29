import { Mail } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] pb-24 pt-8 md:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-zinc-300">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p className="mt-0.5 text-xs text-zinc-500">
            Built with Next.js &amp; Tailwind CSS · {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
