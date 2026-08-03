"use client";

import { useId, type ReactNode } from "react";

import { cn } from "@/lib";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  checked,
  onChange,
  label,
  description,
  disabled,
  className,
}: SwitchProps) {
  const id = useId();
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      {label || description ? (
        <label htmlFor={id} className="flex cursor-pointer flex-col gap-0.5 select-none">
          {label ? <span className="text-sm font-medium text-zinc-200">{label}</span> : null}
          {description ? <span className="text-xs text-zinc-500">{description}</span> : null}
        </label>
      ) : null}
      <button
        type="button"
        role="switch"
        id={id}
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-300",
          "focus-visible:ring-2 focus-visible:ring-fuchsia-400/50 focus-visible:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          checked
            ? "border-transparent bg-linear-to-r from-indigo-500 to-fuchsia-500 shadow-lg shadow-fuchsia-500/30"
            : "border-white/10 bg-white/10",
        )}
      >
        <span
          className={cn(
            "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-300",
            checked ? "translate-x-6" : "translate-x-1",
          )}
        />
      </button>
    </div>
  );
}
