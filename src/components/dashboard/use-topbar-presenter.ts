"use client";

import { useEffect, useRef, useState } from "react";

import { gsap, useGSAP } from "@/hooks";

function formatToday(): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(new Date());
}

export function useTopbarPresenter() {
  const rootRef = useRef<HTMLElement>(null);
  const dateRef = useRef<HTMLSpanElement>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (dateRef.current) dateRef.current.textContent = formatToday();
  }, []);

  useGSAP(
    () => {
      gsap.from(".topbar-item", {
        opacity: 0,
        y: -8,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.06,
        delay: 0.1,
      });
    },
    { scope: rootRef },
  );

  return { rootRef, dateRef, search, setSearch };
}
