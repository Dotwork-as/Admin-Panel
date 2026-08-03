"use client";

import type { ChartPoint } from "./mock-data";
import { useRevenueChartPresenter } from "./use-revenue-chart-presenter";

interface RevenueChartProps {
  data: ChartPoint[];
  width?: number;
  height?: number;
}

export function RevenueChart({ data, width = 720, height = 280 }: RevenueChartProps) {
  const {
    rootRef,
    lineRef,
    areaRef,
    gradientId,
    lineGradientId,
    chart,
    registerDot,
    registerLabel,
  } = useRevenueChartPresenter({ data, width, height });

  return (
    <svg
      ref={rootRef}
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
      aria-label="Revenue over time"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(217, 70, 239, 0.5)" />
          <stop offset="60%" stopColor="rgba(99, 102, 241, 0.18)" />
          <stop offset="100%" stopColor="rgba(99, 102, 241, 0)" />
        </linearGradient>
        <linearGradient id={lineGradientId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgb(129 140 248)" />
          <stop offset="50%" stopColor="rgb(232 121 249)" />
          <stop offset="100%" stopColor="rgb(244 114 182)" />
        </linearGradient>
      </defs>

      {[0.25, 0.5, 0.75].map((ratio) => (
        <line
          key={ratio}
          x1={24}
          x2={width - 24}
          y1={16 + ratio * (height - 44)}
          y2={16 + ratio * (height - 44)}
          stroke="rgba(255, 255, 255, 0.04)"
          strokeDasharray="2 6"
        />
      ))}

      <path ref={areaRef} d={chart.area} fill={`url(#${gradientId})`} />
      <path
        ref={lineRef}
        d={chart.line}
        fill="none"
        stroke={`url(#${lineGradientId})`}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        style={{ filter: "drop-shadow(0 4px 12px rgba(217, 70, 239, 0.35))" }}
      />

      {chart.points.map((point, i) => (
        <g key={`${point.label}-${i}`}>
          <circle
            ref={registerDot(i)}
            cx={point.x}
            cy={point.y}
            r={3.5}
            fill="rgb(15 12 30)"
            stroke="rgb(232 121 249)"
            strokeWidth={2}
          />
          <text
            ref={registerLabel(i)}
            x={point.x}
            y={height - 8}
            textAnchor="middle"
            fontSize={11}
            fill="rgba(212, 212, 216, 0.55)"
            fontFamily="var(--font-sans)"
          >
            {point.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
