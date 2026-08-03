"use client";

import { usePathname } from "next/navigation";
import { useCallback, useMemo, useRef } from "react";

import { gsap, useGSAP } from "@/hooks";
import { useUIStore } from "@/stores";

import {
  AnalyticsIcon,
  DashboardIcon,
  LayersIcon,
  ReportsIcon,
  SettingsIcon,
  TransactionsIcon,
  UsersIcon,
} from "./icons";
import { NAV_ITEMS, type NavItemData } from "./mock-data";

const ICON_MAP = {
  dashboard: DashboardIcon,
  design: LayersIcon,
  users: UsersIcon,
  analytics: AnalyticsIcon,
  transactions: TransactionsIcon,
  reports: ReportsIcon,
  settings: SettingsIcon,
} as const;

export interface NavItemView extends NavItemData {
  Icon: (typeof ICON_MAP)[NavItemData["iconName"]];
  isActive: boolean;
}

export function useSidebarPresenter() {
  const pathname = usePathname();
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const rootRef = useRef<HTMLElement>(null);

  const items = useMemo<NavItemView[]>(
    () =>
      NAV_ITEMS.map((item) => ({
        ...item,
        Icon: ICON_MAP[item.iconName],
        isActive: pathname === item.href,
      })),
    [pathname],
  );

  useGSAP(
    () => {
      gsap.from(".sidebar-item", {
        opacity: 0,
        x: -16,
        duration: 0.45,
        ease: "power3.out",
        stagger: 0.05,
        delay: 0.15,
      });
      gsap.from(".sidebar-brand", { opacity: 0, y: -10, duration: 0.5, ease: "power3.out" });
      gsap.from(".sidebar-user", {
        opacity: 0,
        y: 10,
        duration: 0.5,
        ease: "power3.out",
        delay: 0.3,
      });
    },
    { scope: rootRef },
  );

  const handleToggle = useCallback(() => toggleSidebar(), [toggleSidebar]);

  return { rootRef, items, sidebarOpen, handleToggle };
}
