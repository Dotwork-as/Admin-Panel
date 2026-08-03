"use client";

import { BellIcon, ChevronDownIcon, SearchIcon } from "./icons";
import { useTopbarPresenter } from "./use-topbar-presenter";

export function Topbar() {
  const { rootRef, dateRef, search, setSearch } = useTopbarPresenter();

  return (
    <header
      ref={rootRef}
      className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/5 bg-zinc-950/60 px-6 backdrop-blur-xl"
    >
      <div className="topbar-item hidden flex-col sm:flex">
        <span className="text-xs tracking-wider text-zinc-500 uppercase">Today</span>
        <span ref={dateRef} className="text-sm font-medium text-zinc-200" suppressHydrationWarning>
          —
        </span>
      </div>

      <div className="topbar-item relative ml-auto max-w-md flex-1">
        <SearchIcon
          width={16}
          height={16}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-zinc-500"
        />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users, invoices, reports…"
          className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pr-12 pl-9 text-sm text-zinc-100 backdrop-blur transition-all duration-200 placeholder:text-zinc-500 focus:border-fuchsia-400/40 focus:bg-white/7 focus:ring-2 focus:ring-fuchsia-400/30 focus:outline-none"
        />
        <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
          ⌘K
        </kbd>
      </div>

      <button
        type="button"
        aria-label="Notifications"
        className="topbar-item group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/8 hover:text-zinc-100"
      >
        <BellIcon width={17} height={17} />
        <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-fuchsia-500" />
        </span>
      </button>

      <button
        type="button"
        className="topbar-item flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-1 pr-3 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/20 hover:bg-white/8"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-indigo-400 to-fuchsia-500 text-xs font-semibold text-white">
          AJ
        </span>
        <span className="hidden sm:inline">DOT WORK</span>
        <ChevronDownIcon width={14} height={14} className="text-zinc-500" />
      </button>
    </header>
  );
}
