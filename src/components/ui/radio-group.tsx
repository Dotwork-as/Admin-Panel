"use client";

import { cn } from "@/lib";

import type { Option } from "./types";

interface RadioGroupProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  name: string;
  disabled?: boolean;
  className?: string;
}

export function RadioGroup({
  value,
  onChange,
  options,
  name,
  disabled,
  className,
}: RadioGroupProps) {
  return (
    <div role="radiogroup" className={cn("grid gap-3 sm:grid-cols-3", className)}>
      {options.map((option) => {
        const isSelectedOption = option.value === value;
        return (
          <button
            type="button"
            key={option.value}
            role="radio"
            aria-checked={isSelectedOption}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            data-radio={name}
            className={cn(
              "flex flex-col gap-1 rounded-xl border px-4 py-3 text-left transition-all duration-200",
              "focus-visible:ring-2 focus-visible:ring-fuchsia-400/50 focus-visible:outline-none",
              "disabled:cursor-not-allowed disabled:opacity-50",
              isSelectedOption
                ? "border-fuchsia-400/40 bg-linear-to-br from-indigo-500/15 to-fuchsia-500/10 text-white"
                : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/20 hover:bg-white/8",
            )}
          >
            <span className="flex items-center gap-2 text-sm font-medium">
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full border",
                  isSelectedOption ? "border-fuchsia-300" : "border-white/30",
                )}
              >
                {isSelectedOption ? <span className="h-2 w-2 rounded-full bg-fuchsia-300" /> : null}
              </span>
              {option.label}
            </span>
            {option.description ? (
              <span className="pl-6 text-xs text-zinc-500">{option.description}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
