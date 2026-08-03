"use client";

import { useRef } from "react";

import { Card } from "@/components/ui";
import { gsap, useGSAP } from "@/hooks";

const features = [
  {
    title: "TanStack Query",
    description: "Server state, caching, retries and devtools wired and ready.",
    accent: "from-indigo-400/40 to-indigo-500/0",
  },
  {
    title: "Zustand",
    description: "Lightweight client store with zero ceremony and full TypeScript.",
    accent: "from-fuchsia-400/40 to-fuchsia-500/0",
  },
  {
    title: "GSAP + useGSAP",
    description: "Premium animations with React-friendly cleanup baked in.",
    accent: "from-pink-400/40 to-pink-500/0",
  },
  {
    title: "Tailwind v4",
    description: "Tokens via @theme, merged with tailwind-merge for clean overrides.",
    accent: "from-cyan-400/40 to-cyan-500/0",
  },
  {
    title: "React Hook Form",
    description: "Performant forms with toast feedback via react-toastify.",
    accent: "from-emerald-400/40 to-emerald-500/0",
  },
  {
    title: "Axios + Interceptors",
    description: "Auth token injection and 401 handling shipped out of the box.",
    accent: "from-amber-400/40 to-amber-500/0",
  },
];

export function FeatureGrid() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(".feature-card", { opacity: 0, y: 30 });

      gsap.to(".feature-card", {
        scrollTrigger: {
          trigger: root.current,
          start: "top 85%",
          once: true,
        },
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative w-full px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-center text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Everything wired. Nothing in your way.
          </h2>
          <p className="mt-3 max-w-xl text-zinc-400">
            A curated stack tuned for shipping internal tools fast without painting yourself into a
            corner.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="feature-card opacity-0">
              <div
                className={`pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-linear-to-br ${feature.accent} opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
                aria-hidden
              />
              <h3 className="relative text-lg font-semibold text-white">{feature.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-zinc-400">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
