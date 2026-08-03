"use client";

import { useId, useMemo, useRef } from "react";

import { gsap, useGSAP } from "@/hooks";

interface UseSparklineParams {
  data: number[];
  width: number;
  height: number;
}

interface SparklinePaths {
  line: string;
  area: string;
}

function computePaths({ data, width, height }: UseSparklineParams): SparklinePaths {
  if (data.length < 2) return { line: "", area: "" };
  const padding = 3;
  const w = width - padding * 2;
  const h = height - padding * 2;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((value, i) => ({
    x: padding + (i / (data.length - 1)) * w,
    y: padding + (1 - (value - min) / range) * h,
  }));

  const line = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(" ");

  const baseline = height - padding;
  const first = points[0];
  const last = points[points.length - 1];
  const area = `${line} L ${last.x.toFixed(2)} ${baseline} L ${first.x.toFixed(2)} ${baseline} Z`;

  return { line, area };
}

export function useSparklinePresenter(params: UseSparklineParams) {
  const lineRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const rootRef = useRef<SVGSVGElement>(null);
  const gradientId = useId();

  const paths = useMemo(() => computePaths(params), [params]);

  useGSAP(
    () => {
      if (!lineRef.current || !areaRef.current) return;
      gsap.set([lineRef.current, areaRef.current], { autoAlpha: 0 });
      gsap.set(lineRef.current, { strokeDasharray: 1, strokeDashoffset: 1 });

      const tl = gsap.timeline({ delay: 0.2 });
      tl.to(lineRef.current, { autoAlpha: 1, duration: 0.1 })
        .to(lineRef.current, { strokeDashoffset: 0, duration: 1.1, ease: "power2.out" }, "<")
        .to(areaRef.current, { autoAlpha: 1, duration: 0.6, ease: "power2.out" }, "-=0.5");
    },
    { scope: rootRef, dependencies: [paths.line] },
  );

  return { lineRef, areaRef, rootRef, gradientId, paths };
}
