"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/lib";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id ?? props.name;
    return (
      <div className="flex flex-col gap-2">
        {label ? (
          <label htmlFor={inputId} className="text-sm font-medium text-zinc-300">
            {label}
          </label>
        ) : null}
        <div className="group relative">
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500",
              "backdrop-blur transition-all duration-300",
              "focus:border-fuchsia-400/40 focus:bg-white/7 focus:ring-2 focus:ring-fuchsia-400/30 focus:outline-none",
              error && "border-red-400/50 focus:border-red-400/60 focus:ring-red-400/30",
              className,
            )}
            {...props}
          />
          <span className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-linear-to-r from-indigo-500/0 via-fuchsia-500/0 to-pink-500/0 opacity-0 blur-lg transition-opacity duration-300 group-focus-within:opacity-60" />
        </div>
        {error ? (
          <p className="text-xs text-red-400">{error}</p>
        ) : hint ? (
          <p className="text-xs text-zinc-500">{hint}</p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
