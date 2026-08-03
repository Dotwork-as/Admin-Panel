"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib";

import { TabsContext } from "./tabs-context";
import { useTabsListPresenter, useTabsTriggerPresenter } from "./use-tabs-presenter";

interface TabsRootProps {
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
  className?: string;
}

function TabsRoot({ value, onChange, children, className }: TabsRootProps) {
  return (
    <TabsContext.Provider value={{ value, onChange }}>
      <div className={cn("relative", className)}>{children}</div>
    </TabsContext.Provider>
  );
}

interface TabsListProps {
  children: ReactNode;
  className?: string;
}

function TabsList({ children, className }: TabsListProps) {
  const { listRef, indicatorStyle } = useTabsListPresenter();
  return (
    <div
      ref={listRef}
      role="tablist"
      className={cn(
        "relative flex w-full items-center gap-1 rounded-xl border border-white/10 bg-white/3 p-1 backdrop-blur",
        className,
      )}
    >
      {children}
      <span
        data-tab-indicator
        aria-hidden
        className="absolute top-1 bottom-1 z-0 rounded-lg bg-linear-to-r from-indigo-500/30 via-fuchsia-500/30 to-pink-500/30 ring-1 ring-white/15"
        style={{ left: indicatorStyle.left, width: indicatorStyle.width }}
      />
    </div>
  );
}

interface TabsTriggerProps {
  value: string;
  children: ReactNode;
  className?: string;
}

function TabsTrigger({ value, children, className }: TabsTriggerProps) {
  const { isActive, handleClick } = useTabsTriggerPresenter(value);
  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      data-tab-value={value}
      onClick={handleClick}
      className={cn(
        "relative z-10 flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300",
        isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200",
        className,
      )}
    >
      {children}
    </button>
  );
}

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Trigger: TabsTrigger,
});
