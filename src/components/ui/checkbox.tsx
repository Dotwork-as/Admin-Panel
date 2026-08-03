"use client";

import { useId, type ReactNode } from "react";

import { cn } from "@/lib";

import { CheckIcon } from "./icons";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  checked,
  onChange,
  label,
  description,
  disabled,
  className,
}: CheckboxProps) {
  const id = useId();
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <button
        type="button"
        role="checkbox"
        id={id}
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-all duration-200",
          "focus-visible:ring-2 focus-visible:ring-fuchsia-400/50 focus-visible:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          checked
            ? "border-transparent bg-linear-to-br from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30"
            : "border-white/15 bg-white/5 hover:border-white/30",
        )}
      >
        <CheckIcon
          width={12}
          height={12}
          strokeWidth={3}
          className={cn("transition-opacity", checked ? "opacity-100" : "opacity-0")}
        />
      </button>
      {label || description ? (
        <label htmlFor={id} className="flex cursor-pointer flex-col gap-0.5 select-none">
          {label ? <span className="text-sm text-zinc-200">{label}</span> : null}
          {description ? <span className="text-xs text-zinc-500">{description}</span> : null}
        </label>
      ) : null}
    </div>
  );
}
