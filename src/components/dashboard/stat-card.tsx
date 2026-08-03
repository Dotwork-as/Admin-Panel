"use client";

import { cn } from "@/lib";

import { TrendDownIcon, TrendUpIcon } from "./icons";
import type { StatPoint } from "./mock-data";
import { Sparkline } from "./sparkline";
import { useStatCardPresenter } from "./use-stat-card-presenter";

const ACCENT_RING: Record<StatPoint["accent"], string> = {
  indigo: "before:bg-indigo-500/30",
  fuchsia: "before:bg-fuchsia-500/30",
  emerald: "before:bg-emerald-500/30",
  amber: "before:bg-amber-500/30",
};

interface StatCardProps {
  stat: StatPoint;
}

export function StatCard({ stat }: StatCardProps) {
  const { rootRef, valueRef, formattedInitial, isPositive, absChange } = useStatCardPresenter(stat);

  return (
    <div
      ref={rootRef}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-5 backdrop-blur-xl",
        "transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/6",
        "before:pointer-events-none before:absolute before:-top-16 before:-right-16 before:h-40 before:w-40 before:rounded-full before:blur-3xl before:transition-opacity before:duration-500",
        "before:opacity-50 hover:before:opacity-90",
        ACCENT_RING[stat.accent],
      )}
    >
      <div className="relative flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <span className="text-xs font-medium tracking-wider text-zinc-400 uppercase">
            {stat.label}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium",
              isPositive
                ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                : "border-rose-400/30 bg-rose-400/10 text-rose-300",
            )}
          >
            {isPositive ? (
              <TrendUpIcon width={12} height={12} strokeWidth={2.5} />
            ) : (
              <TrendDownIcon width={12} height={12} strokeWidth={2.5} />
            )}
            {absChange.toFixed(1)}%
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <span
            ref={valueRef}
            className="bg-linear-to-br from-white to-zinc-400 bg-clip-text text-3xl font-semibold tracking-tight text-transparent tabular-nums"
          >
            {formattedInitial}
          </span>
          <Sparkline data={stat.trend} accent={stat.accent} width={96} height={36} />
        </div>
      </div>
    </div>
  );
}
