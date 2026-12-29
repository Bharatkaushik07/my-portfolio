"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
  pulsePhase: number;
}

const FLOATING_ORBS = [
  { left: "6%", size: 12, color: "bg-sky-400/50", duration: "16s", delay: "0s" },
  { left: "18%", size: 7, color: "bg-emerald-400/55", duration: "20s", delay: "2s" },
  { left: "32%", size: 13, color: "bg-violet-400/50", duration: "18s", delay: "5s" },
  { left: "48%", size: 9, color: "bg-fuchsia-400/55", duration: "22s", delay: "1s" },
  { left: "64%", size: 11, color: "bg-amber-300/45", duration: "17s", delay: "4s" },
  { left: "78%", size: 8, color: "bg-cyan-300/55", duration: "21s", delay: "3s" },
  { left: "91%", size: 10, color: "bg-pink-400/45", duration: "19s", delay: "6s" },
];

const FLOATING_CODE_TOKENS = [
  { text: "<HTML5 />", left: "4%", color: "text-sky-400/35", duration: "22s", delay: "0s" },
  { text: "CSS3 · GSAP", left: "16%", color: "text-violet-400/35", duration: "26s", delay: "4s" },
  { text: "React.js", left: "30%", color: "text-cyan-300/30", duration: "21s", delay: "8s" },
  { text: "FastAPI()", left: "45%", color: "text-emerald-400/35", duration: "25s", delay: "2s" },
  { text: "JWT Auth", left: "60%", color: "text-amber-300/30", duration: "23s", delay: "6s" },
  { text: "SQLite", left: "73%", color: "text-violet-300/35", duration: "20s", delay: "1s" },
  { text: "Gemini AI", left: "84%", color: "text-pink-400/30", duration: "27s", delay: "5s" },
  { text: "SEO Ready", left: "90%", color: "text-emerald-300/30", duration: "24s", delay: "9s" },
];

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile =
      window.innerWidth < 768 ||
      window.matchMedia("(pointer: coarse)").matches;

    // Skip heavy canvas & mouse listeners on mobile phones for silky 60fps performance
    if (prefersReduced || isMobile) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--mx", `${e.clientX}px`);
        spotlightRef.current.style.setProperty("--my", `${e.clientY}px`);
      }
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let tick = 0;
    const pointer = { x: -9999, y: -9999 };

    const colors = [
      "56, 189, 248",
      "16, 185, 129",
      "168, 85, 247",
      "244, 114, 182",
      "245, 158, 11",
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = 64;
    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 2 + 0.9,
      color: colors[i % colors.length],
      alpha: Math.random() * 0.5 + 0.28,
      pulsePhase: Math.random() * Math.PI * 2,
    }));

    const onPointerMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("mouseleave", onPointerLeave);

    const draw = () => {
      tick += 0.03;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        if (p.y > height + 12) p.y = -12;

        const dxp = p.x - pointer.x;
        const dyp = p.y - pointer.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP < 170 && distP > 1) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${p.color}, ${(1 - distP / 170) * 0.45})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 125) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${p.color}, ${(1 - dist / 125) * 0.22})`;
            ctx.lineWidth = 0.75;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        const dynamicAlpha =
          p.alpha * (0.72 + 0.28 * Math.sin(tick + p.pulsePhase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${dynamicAlpha})`;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(draw);
    };

    animationId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Lightweight gorgeous static gradient on mobile phones (zero GPU lag!) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_12%,rgba(56,189,248,0.16),transparent_42%),radial-gradient(circle_at_85%_20%,rgba(168,85,247,0.16),transparent_42%),radial-gradient(circle_at_30%_85%,rgba(16,185,129,0.14),transparent_45%)] md:hidden" />

      {/* Full animated aurora nebula orbs on desktop only */}
      <div className="hidden md:block">
        <div className="animate-aurora-1 absolute -left-44 -top-44 h-[560px] w-[560px] rounded-full bg-sky-500/[0.18] blur-[120px] will-change-transform" />
        <div className="animate-aurora-2 absolute -right-40 top-[10%] h-[540px] w-[540px] rounded-full bg-violet-500/[0.18] blur-[125px] will-change-transform" />
        <div className="animate-aurora-3 absolute bottom-[-160px] left-[12%] h-[520px] w-[600px] rounded-full bg-emerald-400/[0.15] blur-[130px] will-change-transform" />
        <div className="animate-aurora-4 absolute bottom-[14%] right-[6%] h-[420px] w-[420px] rounded-full bg-fuchsia-500/[0.14] blur-[120px] will-change-transform" />
      </div>

      {/* Crisp low-cost grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-45 md:opacity-65" />

      {/* Rising glowing orbs & code tokens on desktop only */}
      <div className="hidden md:block">
        {FLOATING_ORBS.map((orb, idx) => (
          <span
            key={`orb-${idx}`}
            className={`animate-orb-float absolute -bottom-10 rounded-full blur-[1px] ${orb.color}`}
            style={
              {
                left: orb.left,
                width: orb.size,
                height: orb.size,
                "--orb-duration": orb.duration,
                "--orb-delay": orb.delay,
              } as React.CSSProperties
            }
          />
        ))}
        {FLOATING_CODE_TOKENS.map((token, idx) => (
          <span
            key={`tok-${idx}`}
            className={`animate-orb-float absolute -bottom-12 font-mono text-xs font-semibold tracking-wider ${token.color}`}
            style={
              {
                left: token.left,
                "--orb-duration": token.duration,
                "--orb-delay": token.delay,
              } as React.CSSProperties
            }
          >
            {token.text}
          </span>
        ))}
        <div className="animate-scan-beam absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-transparent via-cyan-400/[0.07] to-transparent" />
      </div>

      {/* Constellation canvas (desktop only) */}
      <canvas ref={canvasRef} className="hidden h-full w-full md:block" />

      {/* Mouse spotlight (desktop only) */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 hidden transition-opacity duration-300 md:block"
        style={{
          background:
            "radial-gradient(560px circle at var(--mx, 50%) var(--my, 20%), rgba(56, 189, 248, 0.14), rgba(168, 85, 247, 0.08) 40%, transparent 72%)",
        }}
      />
    </div>
  );
}
