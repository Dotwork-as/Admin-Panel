"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/hooks";

export function Aurora() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const blobs = gsap.utils.toArray<HTMLElement>(".aurora-blob");
      blobs.forEach((blob, index) => {
        gsap.to(blob, {
          x: () => gsap.utils.random(-120, 120),
          y: () => gsap.utils.random(-80, 80),
          scale: () => gsap.utils.random(0.9, 1.25),
          duration: gsap.utils.random(8, 14),
          delay: index * 0.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="aurora-blob absolute -top-32 -left-20 h-[28rem] w-[28rem] rounded-full bg-indigo-500/30 blur-3xl" />
      <div className="aurora-blob absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/25 blur-3xl" />
      <div className="aurora-blob absolute -bottom-32 left-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_55%)]" />
      <div
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.55'/></svg>\")",
        }}
      />
    </div>
  );
}
