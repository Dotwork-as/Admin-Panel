"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/hooks";

import type { StatPoint } from "./mock-data";

const FORMATTERS: Record<StatPoint["format"], (value: number) => string> = {
  currency: (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(Math.round(value)),
  number: (value) => new Intl.NumberFormat("en-US").format(Math.round(value)),
  percent: (value) => `${value.toFixed(2)}%`,
};

export function useStatCardPresenter(stat: StatPoint) {
  const rootRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!valueRef.current) return;
      const counter = { val: 0 };
      const format = FORMATTERS[stat.format];
      gsap.fromTo(
        rootRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
      );
      gsap.to(counter, {
        val: stat.value,
        duration: 1.6,
        ease: "power2.out",
        delay: 0.1,
        onUpdate() {
          if (valueRef.current) valueRef.current.textContent = format(counter.val);
        },
      });
    },
    { scope: rootRef, dependencies: [stat.id] },
  );

  return {
    rootRef,
    valueRef,
    formattedInitial: FORMATTERS[stat.format](0),
    isPositive: stat.change >= 0,
    absChange: Math.abs(stat.change),
  };
}
