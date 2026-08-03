"use client";

import { cn } from "@/lib";

import { CheckIcon, ChevronDownIcon, SearchIcon, XIcon } from "./icons";
import type { Option } from "./types";
import { useMultiSelectPresenter } from "./use-multi-select-presenter";

interface MultiSelectProps {
  value: string[];
  onChange: (value: string[]) => void;
  options: Option[];
  placeholder?: string;
  disabled?: boolean;
  hasError?: boolean;
  className?: string;
}

export function MultiSelect({
  value,
  onChange,
  options,
  placeholder = "Select one or more",
  disabled,
  hasError,
  className,
}: MultiSelectProps) {
  const {
    rootRef,
    searchRef,
    open,
    toggleOpen,
    query,
    setQuery,
    filtered,
    selectedOptions,
    toggleOption,
    remove,
  } = useMultiSelectPresenter({ value, onChange, options });

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={toggleOpen}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm transition-all",
          "hover:bg-white/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/30",
          "disabled:cursor-not-allowed disabled:opacity-60",
          open && "border-fuchsia-400/40 ring-2 ring-fuchsia-400/30",
          hasError && "border-red-400/50",
        )}
      >
        <span className="flex flex-1 flex-wrap items-center gap-1.5">
          {selectedOptions.length === 0 ? (
            <span className="px-1 text-zinc-500">{placeholder}</span>
          ) : (
            selectedOptions.map((option) => (
              <span
                key={option.value}
                className="inline-flex items-center gap-1 rounded-lg border border-fuchsia-400/30 bg-fuchsia-500/15 py-0.5 pr-1 pl-2 text-xs font-medium text-fuchsia-100"
              >
                {option.label}
                <span
                  role="button"
                  tabIndex={-1}
                  aria-label={`Remove ${option.label}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(option.value);
                  }}
                  className="flex h-4 w-4 items-center justify-center rounded transition-colors hover:bg-fuchsia-400/20"
                >
                  <XIcon width={11} height={11} strokeWidth={2.5} />
                </span>
              </span>
            ))
          )}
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
        aria-multiselectable
        className={cn(
          "absolute top-full left-0 z-50 mt-2 w-full origin-top overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/95 shadow-2xl shadow-black/40 backdrop-blur-xl",
          "transition-all duration-200",
          open ? "scale-100 opacity-100" : "pointer-events-none -translate-y-1 scale-95 opacity-0",
        )}
      >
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
        <ul className="max-h-60 overflow-y-auto py-1">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center text-xs text-zinc-500">No matches</li>
          ) : (
            filtered.map((option) => {
              const isChecked = value.includes(option.value);
              return (
                <li key={option.value}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isChecked}
                    onClick={() => toggleOption(option.value)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 px-4 py-2 text-left text-sm transition-colors hover:bg-white/5",
                      isChecked ? "text-white" : "text-zinc-300",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded border transition-colors",
                          isChecked
                            ? "border-transparent bg-linear-to-br from-indigo-500 to-fuchsia-500"
                            : "border-white/20",
                        )}
                      >
                        {isChecked ? (
                          <CheckIcon
                            width={11}
                            height={11}
                            strokeWidth={3}
                            className="text-white"
                          />
                        ) : null}
                      </span>
                      {option.label}
                    </span>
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
