"use client";

import Link from "next/link";
import { useRef } from "react";

import { Button } from "@/components/ui";
import { gsap, useGSAP } from "@/hooks";

export function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set([".hero-eyebrow", ".hero-title-line", ".hero-sub", ".hero-cta", ".hero-stat"], {
        opacity: 0,
        y: 24,
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.6 })
        .to(".hero-title-line", { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, "-=0.3")
        .to(".hero-sub", { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .to(".hero-cta", { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
        .to(".hero-stat", { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, "-=0.2");

      gsap.to(".hero-glow", {
        opacity: 0.9,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative w-full">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-24 pb-16 text-center sm:pt-32">
        <span className="hero-eyebrow inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wider text-zinc-300 uppercase opacity-0 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-500" />
          </span>
          Internal Admin Panel · v0.1
        </span>

        <h1 className="mt-8 text-5xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
          <span className="hero-title-line block opacity-0">Build the panel.</span>
          <span className="hero-title-line block bg-linear-to-r from-indigo-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent opacity-0">
            Move the company.
          </span>
        </h1>

        <p className="hero-sub mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 opacity-0 sm:text-lg">
          A fully-typed Next.js foundation wired with TanStack Query, Zustand, GSAP, Tailwind and
          everything your internal tools team actually reaches for.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Link href="/login" className="hero-cta opacity-0">
            <Button size="lg">Sign in</Button>
          </Link>
          <Button size="lg" variant="secondary" className="hero-cta opacity-0">
            View Components
          </Button>
        </div>

        <div className="mt-20 grid w-full max-w-3xl grid-cols-3 gap-6 border-t border-white/10 pt-10">
          {[
            { label: "Type-safe", value: "100%" },
            { label: "Bundle target", value: "<200kb" },
            { label: "DX score", value: "A+" },
          ].map((stat) => (
            <div key={stat.label} className="hero-stat flex flex-col items-center gap-1 opacity-0">
              <span className="bg-linear-to-br from-white to-zinc-400 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs tracking-wide text-zinc-500 uppercase">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute top-1/3 left-1/2 -z-10 h-160 w-160 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-500/10 opacity-40 blur-3xl"
      />
    </section>
  );
}
