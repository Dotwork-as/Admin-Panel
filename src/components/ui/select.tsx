"use client";

import { cn } from "@/lib";

import { CheckIcon, ChevronDownIcon, SearchIcon } from "./icons";
import type { Option } from "./types";
import { useSelectPresenter } from "./use-select-presenter";

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  hasError?: boolean;
  className?: string;
}

export function Select({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  searchable,
  disabled,
  hasError,
  className,
}: SelectProps) {
  const { rootRef, searchRef, open, toggle, query, setQuery, filtered, select, selected } =
    useSelectPresenter({ value, onChange, options, searchable });

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={toggle}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm transition-all",
          "hover:bg-white/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/30",
          "disabled:cursor-not-allowed disabled:opacity-60",
          open && "border-fuchsia-400/40 ring-2 ring-fuchsia-400/30",
          hasError && "border-red-400/50",
        )}
      >
        <span className={cn("truncate", selected ? "text-zinc-100" : "text-zinc-500")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDownIcon
          width={16}
          height={16}
          className={cn(
            "shrink-0 text-zinc-400 transition-transform duration-200",
            open && "rotate-180 text-fuchsia-300",
          )}
        />
      </button>

      <div
        role="listbox"
        className={cn(
          "absolute top-full left-0 z-50 mt-2 w-full origin-top overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/95 shadow-2xl shadow-black/40 backdrop-blur-xl",
          "transition-all duration-200",
          open ? "scale-100 opacity-100" : "pointer-events-none -translate-y-1 scale-95 opacity-0",
        )}
      >
        {searchable ? (
          <div className="border-b border-white/5 p-2">
            <div className="relative">
              <SearchIcon
                width={14}
                height={14}
                className="absolute top-1/2 left-3 -translate-y-1/2 text-zinc-500"
              />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search…"
                className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-3 pl-8 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-400/40 focus:ring-2 focus:ring-fuchsia-400/30 focus:outline-none"
              />
            </div>
          </div>
        ) : null}
        <ul className="max-h-60 overflow-y-auto py-1">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center text-xs text-zinc-500">No matches</li>
          ) : (
            filtered.map((option) => {
              const isSelectedOption = option.value === value;
              return (
                <li key={option.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelectedOption}
                    onClick={() => select(option.value)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-2 text-left text-sm transition-colors hover:bg-white/5",
                      isSelectedOption ? "bg-fuchsia-500/10 text-white" : "text-zinc-300",
                    )}
                  >
                    <span className="flex flex-col">
                      <span className="truncate">{option.label}</span>
                      {option.description ? (
                        <span className="text-xs text-zinc-500">{option.description}</span>
                      ) : null}
                    </span>
                    {isSelectedOption ? (
                      <CheckIcon width={14} height={14} className="shrink-0 text-fuchsia-300" />
                    ) : null}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
