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
}

const FLOATING_CODE_TOKENS = [
  { text: "<HTML5 />", left: "5%", color: "text-sky-400/30", duration: "24s", delay: "0s" },
  { text: "CSS3 · GSAP", left: "19%", color: "text-violet-400/30", duration: "28s", delay: "4s" },
  { text: "FastAPI()", left: "44%", color: "text-emerald-400/30", duration: "26s", delay: "2s" },
  { text: "JWT Auth", left: "63%", color: "text-amber-300/25", duration: "25s", delay: "6s" },
  { text: "PostgreSQL", left: "78%", color: "text-violet-300/30", duration: "23s", delay: "1s" },
  { text: "SEO Ready", left: "90%", color: "text-emerald-300/25", duration: "27s", delay: "5s" },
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

    // Zero canvas / mouse listener overhead on phones -> buttery 60fps scroll!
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
    let paused = false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const pointer = { x: -9999, y: -9999 };

    const colors = [
      "56, 189, 248",
      "16, 185, 129",
      "168, 85, 247",
      "244, 114, 182",
      "245, 158, 11",
    ];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    // Lightweight 34-node network (low CPU, crisp 60fps on laptops too!)
    const particles: Particle[] = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.48,
      vy: (Math.random() - 0.5) * 0.48,
      r: Math.random() * 1.8 + 1,
      color: colors[i % colors.length],
      alpha: Math.random() * 0.42 + 0.25,
    }));

    const onPointerMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onVisibility = () => {
      paused = document.hidden;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    const LINK_DIST_SQ = 130 * 130;
    const PTR_DIST_SQ = 175 * 175;

    const draw = () => {
      if (!paused) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          const dxp = p.x - pointer.x;
          const dyp = p.y - pointer.y;
          const distPSq = dxp * dxp + dyp * dyp;
          if (distPSq < PTR_DIST_SQ) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${p.color}, ${
              (1 - distPSq / PTR_DIST_SQ) * 0.4
            })`;
            ctx.lineWidth = 0.9;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < LINK_DIST_SQ) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(${p.color}, ${(1 - dSq / LINK_DIST_SQ) * 0.18})`;
              ctx.lineWidth = 0.7;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.fill();
        }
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
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Zero-blur hardware-accelerated multi-color radial nebula (same rich vibe, ~10x faster!) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 12% 10%, rgba(56, 189, 248, 0.16), transparent 70%), radial-gradient(ellipse 50% 45% at 88% 18%, rgba(168, 85, 247, 0.16), transparent 70%), radial-gradient(ellipse 55% 45% at 22% 88%, rgba(16, 185, 129, 0.14), transparent 72%), radial-gradient(ellipse 45% 40% at 85% 82%, rgba(244, 114, 182, 0.11), transparent 70%)",
        }}
      />

      {/* Crisp low-cost grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-45 md:opacity-60" />

      {/* Gently drifting code tokens (desktop only) */}
      <div className="hidden md:block">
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
      </div>

      {/* Lightweight constellation canvas (desktop only) */}
      <canvas ref={canvasRef} className="hidden h-full w-full md:block" />

      {/* Mouse spotlight (desktop only) */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 hidden transition-opacity duration-300 md:block"
        style={{
          background:
            "radial-gradient(480px circle at var(--mx, 50%) var(--my, 20%), rgba(56, 189, 248, 0.11), rgba(168, 85, 247, 0.06) 45%, transparent 72%)",
        }}
      />
    </div>
  );
}
