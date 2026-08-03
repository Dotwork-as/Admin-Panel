"use client";

import { useId, useMemo, useRef } from "react";

import { gsap, useGSAP } from "@/hooks";

import type { ChartPoint } from "./mock-data";

interface UseRevenueChartParams {
  data: ChartPoint[];
  width: number;
  height: number;
}

interface ChartPaths {
  line: string;
  area: string;
  points: Array<{ x: number; y: number; label: string; value: number }>;
  maxValue: number;
  minValue: number;
}

function smoothPath(points: Array<{ x: number; y: number }>): string {
  if (points.length < 2) return "";
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const tension = 0.18;
    const c1x = p1.x + (p2.x - p0.x) * tension;
    const c1y = p1.y + (p2.y - p0.y) * tension;
    const c2x = p2.x - (p3.x - p1.x) * tension;
    const c2y = p2.y - (p3.y - p1.y) * tension;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

function computeChart({ data, width, height }: UseRevenueChartParams): ChartPaths {
  const paddingX = 24;
  const paddingTop = 16;
  const paddingBottom = 28;
  const w = width - paddingX * 2;
  const h = height - paddingTop - paddingBottom;

  const values = data.map((d) => d.value);
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const range = max - min || 1;

  const points = data.map((d, i) => ({
    x: paddingX + (i / Math.max(data.length - 1, 1)) * w,
    y: paddingTop + (1 - (d.value - min) / range) * h,
    label: d.label,
    value: d.value,
  }));

  const line = smoothPath(points);
  const baseline = height - paddingBottom;
  const first = points[0];
  const last = points[points.length - 1];
  const area = `${line} L ${last.x.toFixed(2)} ${baseline} L ${first.x.toFixed(2)} ${baseline} Z`;

  return { line, area, points, maxValue: max, minValue: min };
}

export function useRevenueChartPresenter(params: UseRevenueChartParams) {
  const rootRef = useRef<SVGSVGElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<Array<SVGCircleElement | null>>([]);
  const labelsRef = useRef<Array<SVGTextElement | null>>([]);
  const gradientId = useId();
  const lineGradientId = useId();

  const chart = useMemo(() => computeChart(params), [params]);

  useGSAP(
    () => {
      if (!lineRef.current || !areaRef.current) return;
      gsap.set(lineRef.current, { strokeDasharray: 1, strokeDashoffset: 1, autoAlpha: 1 });
      gsap.set(areaRef.current, { autoAlpha: 0 });
      gsap.set(dotsRef.current.filter(Boolean), { scale: 0, autoAlpha: 0 });
      gsap.set(labelsRef.current.filter(Boolean), { autoAlpha: 0, y: 4 });

      const tl = gsap.timeline({ delay: 0.3 });
      tl.to(lineRef.current, { strokeDashoffset: 0, duration: 1.6, ease: "power2.out" })
        .to(areaRef.current, { autoAlpha: 1, duration: 0.8, ease: "power2.out" }, "-=0.9")
        .to(
          dotsRef.current.filter(Boolean),
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.4,
            ease: "back.out(2)",
            stagger: 0.04,
            transformOrigin: "center center",
          },
          "-=0.8",
        )
        .to(
          labelsRef.current.filter(Boolean),
          { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.02 },
          "-=0.5",
        );
    },
    { scope: rootRef, dependencies: [chart.line] },
  );

  const registerDot = (index: number) => (el: SVGCircleElement | null) => {
    dotsRef.current[index] = el;
  };

  const registerLabel = (index: number) => (el: SVGTextElement | null) => {
    labelsRef.current[index] = el;
  };

  return {
    rootRef,
    lineRef,
    areaRef,
    gradientId,
    lineGradientId,
    chart,
    registerDot,
    registerLabel,
  };
}
