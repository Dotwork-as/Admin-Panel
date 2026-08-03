"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/hooks";

import type { ActivityItem } from "./mock-data";

const KIND_PALETTE: Record<
  ActivityItem["kind"],
  { ring: string; from: string; to: string; label: string }
> = {
  approval: {
    ring: "ring-emerald-400/40",
    from: "from-emerald-400",
    to: "to-teal-500",
    label: "Approval",
  },
  user: {
    ring: "ring-indigo-400/40",
    from: "from-indigo-400",
    to: "to-fuchsia-500",
    label: "Team",
  },
  billing: {
    ring: "ring-fuchsia-400/40",
    from: "from-fuchsia-400",
    to: "to-pink-500",
    label: "Billing",
  },
  alert: {
    ring: "ring-rose-400/40",
    from: "from-rose-400",
    to: "to-red-500",
    label: "Alert",
  },
  deploy: {
    ring: "ring-cyan-400/40",
    from: "from-cyan-400",
    to: "to-sky-500",
    label: "Deploy",
  },
};

function formatTimeAgo(minutes: number): string {
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function useActivityListPresenter() {
  const rootRef = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      gsap.from(rootRef.current?.children ?? [], {
        opacity: 0,
        x: 24,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.2,
      });
    },
    { scope: rootRef },
  );

  return {
    rootRef,
    kindPalette: KIND_PALETTE,
    formatTimeAgo,
  };
}
