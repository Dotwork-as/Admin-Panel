"use client";

import Link from "next/link";

import { cn } from "@/lib";

import { ChevronsLeftIcon, LogOutIcon } from "./icons";
import { useSidebarPresenter } from "./use-sidebar-presenter";

export function Sidebar() {
  const { rootRef, items, sidebarOpen, handleToggle } = useSidebarPresenter();

  return (
    <aside
      ref={rootRef}
      data-collapsed={!sidebarOpen}
      className={cn(
        "group/sidebar relative z-40 hidden h-screen shrink-0 flex-col border-r border-white/5 bg-zinc-950/60 backdrop-blur-xl transition-[width] duration-300 ease-out lg:flex",
        sidebarOpen ? "w-64" : "w-[72px]",
      )}
    >
      <div className="sidebar-brand flex h-16 items-center gap-3 border-b border-white/5 px-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 via-fuchsia-500 to-pink-500 text-base font-bold text-white shadow-lg shadow-fuchsia-500/30">
          N
        </span>
        <span
          className={cn(
            "flex flex-col overflow-hidden transition-opacity duration-200",
            sidebarOpen ? "opacity-100" : "opacity-0",
          )}
        >
          <span className="truncate text-sm font-semibold text-white">Next Panel</span>
          <span className="truncate text-xs text-zinc-500">v0.1 · Internal</span>
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="flex flex-col gap-1">
          {items.map(({ href, label, badge, Icon, isActive }) => (
            <li key={href} className="sidebar-item">
              <Link
                href={href}
                className={cn(
                  "group/link relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-linear-to-r from-fuchsia-500/15 to-indigo-500/10 text-white"
                    : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100",
                )}
              >
                {isActive ? (
                  <span className="absolute top-1/2 left-0 h-6 w-1 -translate-y-1/2 rounded-r-full bg-linear-to-b from-fuchsia-400 to-indigo-400" />
                ) : null}
                <Icon
                  width={18}
                  height={18}
                  className={cn(
                    "shrink-0 transition-transform duration-200 group-hover/link:scale-110",
                    isActive ? "text-fuchsia-300" : "text-zinc-500",
                  )}
                />
                <span
                  className={cn(
                    "flex-1 truncate transition-opacity duration-200",
                    sidebarOpen ? "opacity-100" : "opacity-0",
                  )}
                >
                  {label}
                </span>
                {badge && sidebarOpen ? (
                  <span className="rounded-full border border-fuchsia-400/30 bg-fuchsia-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-fuchsia-200">
                    {badge}
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-user border-t border-white/5 p-3">
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl border border-white/5 bg-white/3 p-2.5",
            !sidebarOpen && "justify-center",
          )}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-indigo-400 to-fuchsia-500 text-xs font-semibold text-white">
            AJ
          </span>
          {sidebarOpen ? (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-zinc-100">DOT WORK</p>
                <p className="truncate text-xs text-zinc-500">Admin</p>
              </div>
              <button
                type="button"
                aria-label="Sign out"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/5 hover:text-rose-300"
              >
                <LogOutIcon width={16} height={16} />
              </button>
            </>
          ) : null}
        </div>
      </div>

      <button
        type="button"
        onClick={handleToggle}
        aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        className="absolute top-6 -right-3 flex h-6 w-6 items-center justify-center rounded-full border border-white/10 bg-zinc-900 text-zinc-400 shadow-lg transition-all duration-200 hover:bg-white/10 hover:text-zinc-100"
      >
        <ChevronsLeftIcon
          width={14}
          height={14}
          className={cn("transition-transform duration-300", !sidebarOpen && "rotate-180")}
        />
      </button>
    </aside>
  );
}
