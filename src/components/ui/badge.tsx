"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib";

export type BadgeTone = "indigo" | "fuchsia" | "emerald" | "amber" | "rose" | "zinc";

const tones: Record<BadgeTone, string> = {
  indigo: "border-indigo-400/30 bg-indigo-400/10 text-indigo-200",
  fuchsia: "border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-200",
  emerald: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  amber: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  rose: "border-rose-400/30 bg-rose-400/10 text-rose-200",
  zinc: "border-white/15 bg-white/5 text-zinc-300",
};

interface BadgeProps {
  tone?: BadgeTone;
  className?: string;
  children: ReactNode;
}

export function Badge({ tone = "zinc", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
