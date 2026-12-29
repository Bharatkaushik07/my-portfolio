"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
}

export function SpotlightCard({
  children,
  className = "",
  glowColor = "rgba(56, 189, 248, 0.18)",
  maxTilt = 6,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    );
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const midX = rect.width / 2;
    const midY = rect.height / 2;

    const rotateY = ((x - midX) / midX) * maxTilt;
    const rotateX = -((y - midY) / midY) * maxTilt;

    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(
      2
    )}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;

    if (spotRef.current) {
      spotRef.current.style.opacity = "1";
      spotRef.current.style.background = `radial-gradient(280px circle at ${x}px ${y}px, ${glowColor}, transparent 70%)`;
    }
  };

  const handleLeave = () => {
    if (!canHover) return;
    const card = cardRef.current;
    if (card) {
      card.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }
    if (spotRef.current) {
      spotRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative transition-transform duration-300 ease-out md:will-change-transform ${className}`}
    >
      <div
        ref={spotRef}
        className="pointer-events-none absolute inset-0 z-10 hidden rounded-[inherit] opacity-0 transition-opacity duration-300 md:block"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
