"use client";

import { cn } from "@/lib";

import type { ActivityItem } from "./mock-data";
import { useActivityListPresenter } from "./use-activity-list-presenter";

interface ActivityListProps {
  items: ActivityItem[];
}

export function ActivityList({ items }: ActivityListProps) {
  const { rootRef, kindPalette, formatTimeAgo } = useActivityListPresenter();

  return (
    <ul ref={rootRef} className="flex flex-col divide-y divide-white/5">
      {items.map((item) => {
        const palette = kindPalette[item.kind];
        return (
          <li
            key={item.id}
            className="group flex items-center gap-3 py-3 transition-colors hover:bg-white/3"
          >
            <span
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-xs font-semibold text-white shadow-lg ring-2",
                palette.from,
                palette.to,
                palette.ring,
              )}
            >
              {item.actorInitials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-zinc-200">
                <span className="font-medium text-white">{item.actorName}</span>{" "}
                <span className="text-zinc-400">{item.action}</span>{" "}
                <span className="font-medium text-zinc-100">{item.target}</span>
              </p>
              <div className="mt-0.5 flex items-center gap-2 text-xs">
                <span className="text-zinc-500">{formatTimeAgo(item.minutesAgo)}</span>
                <span className="text-zinc-600">·</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] tracking-wider text-zinc-400 uppercase">
                  {palette.label}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
