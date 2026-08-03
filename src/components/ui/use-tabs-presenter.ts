"use client";

import { useEffect, useRef, useState } from "react";

import { gsap } from "@/hooks";

import { useTabsContext } from "./tabs-context";

export function useTabsListPresenter() {
  const { value } = useTabsContext();
  const listRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const target = list.querySelector<HTMLElement>(`[data-tab-value="${value}"]`);
    if (!target) return;
    setIndicatorStyle({ left: target.offsetLeft, width: target.offsetWidth });
  }, [value]);

  useEffect(() => {
    const indicator = listRef.current?.querySelector("[data-tab-indicator]");
    if (!indicator) return;
    gsap.to(indicator, {
      left: indicatorStyle.left,
      width: indicatorStyle.width,
      duration: 0.4,
      ease: "power3.out",
    });
  }, [indicatorStyle]);

  return { listRef, indicatorStyle };
}

export function useTabsTriggerPresenter(value: string) {
  const { value: activeValue, onChange } = useTabsContext();
  return {
    isActive: activeValue === value,
    handleClick: () => onChange(value),
  };
}
