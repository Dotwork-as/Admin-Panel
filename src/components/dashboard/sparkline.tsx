"use client";

import { useSparklinePresenter } from "./use-sparkline-presenter";

type Accent = "indigo" | "fuchsia" | "emerald" | "amber";

const COLORS: Record<Accent, { line: string; fillFrom: string; fillTo: string }> = {
  indigo: {
    line: "rgb(129 140 248)",
    fillFrom: "rgba(99, 102, 241, 0.45)",
    fillTo: "rgba(99, 102, 241, 0)",
  },
  fuchsia: {
    line: "rgb(232 121 249)",
    fillFrom: "rgba(217, 70, 239, 0.45)",
    fillTo: "rgba(217, 70, 239, 0)",
  },
  emerald: {
    line: "rgb(110 231 183)",
    fillFrom: "rgba(52, 211, 153, 0.45)",
    fillTo: "rgba(52, 211, 153, 0)",
  },
  amber: {
    line: "rgb(252 211 77)",
    fillFrom: "rgba(251, 191, 36, 0.45)",
    fillTo: "rgba(251, 191, 36, 0)",
  },
};

interface SparklineProps {
  data: number[];
  accent?: Accent;
  width?: number;
  height?: number;
  className?: string;
}

export function Sparkline({
  data,
  accent = "indigo",
  width = 120,
  height = 40,
  className,
}: SparklineProps) {
  const { lineRef, areaRef, rootRef, gradientId, paths } = useSparklinePresenter({
    data,
    width,
    height,
  });
  const palette = COLORS[accent];

  return (
    <svg
      ref={rootRef}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.fillFrom} />
          <stop offset="100%" stopColor={palette.fillTo} />
        </linearGradient>
      </defs>
      <path ref={areaRef} d={paths.area} fill={`url(#${gradientId})`} />
      <path
        ref={lineRef}
        d={paths.line}
        fill="none"
        stroke={palette.line}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
      />
    </svg>
  );
}
