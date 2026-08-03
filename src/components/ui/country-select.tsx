"use client";

import { cn } from "@/lib";

import type { Country } from "./countries";
import { useCountrySelectPresenter } from "./use-country-select-presenter";

interface CountrySelectProps {
  value: Country;
  onChange: (country: Country) => void;
  disabled?: boolean;
}

export function CountrySelect({ value, onChange, disabled }: CountrySelectProps) {
  const { rootRef, searchRef, open, toggle, query, setQuery, filtered, select, selected } =
    useCountrySelectPresenter({ value, onChange });

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={toggle}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={cn(
          "flex h-full items-center gap-2 rounded-l-xl border-r border-white/10 bg-white/5 px-3 text-sm font-medium text-zinc-100 transition-colors",
          "hover:bg-white/8 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/40",
          "disabled:cursor-not-allowed disabled:opacity-60",
        )}
      >
        <span className="text-base leading-none">{selected.flag}</span>
        <span className="text-zinc-300">{selected.dialCode}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "text-zinc-400 transition-transform duration-200",
            open && "rotate-180 text-fuchsia-300",
          )}
          aria-hidden
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div
        role="listbox"
        className={cn(
          "absolute top-full left-0 z-50 mt-2 w-72 origin-top-left overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/95 shadow-2xl shadow-black/40 backdrop-blur-xl",
          "transition-all duration-200",
          open ? "scale-100 opacity-100" : "pointer-events-none -translate-y-1 scale-95 opacity-0",
        )}
      >
        <div className="border-b border-white/5 p-2">
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search country or code"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-400/40 focus:bg-white/8 focus:ring-2 focus:ring-fuchsia-400/30 focus:outline-none"
          />
        </div>
        <ul className="max-h-72 overflow-y-auto py-1">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center text-xs text-zinc-500">No matches</li>
          ) : (
            filtered.map((country) => {
              const isSelected =
                country.code === selected.code && country.dialCode === selected.dialCode;
              return (
                <li key={`${country.code}-${country.dialCode}`}>
                  <button
                    type="button"
                    onClick={() => select(country)}
                    role="option"
                    aria-selected={isSelected}
                    className={cn(
                      "flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition-colors",
                      "hover:bg-white/5",
                      isSelected ? "bg-fuchsia-500/10 text-white" : "text-zinc-300",
                    )}
                  >
                    <span className="text-lg leading-none">{country.flag}</span>
                    <span className="flex-1 truncate">{country.name}</span>
                    <span className="text-xs text-zinc-500">{country.dialCode}</span>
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
