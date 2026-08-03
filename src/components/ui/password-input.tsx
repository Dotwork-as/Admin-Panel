"use client";

import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/lib";

import { usePasswordInputPresenter } from "./use-password-input-presenter";

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  error?: string;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const { type, visible, toggle } = usePasswordInputPresenter();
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
            type={type}
            className={cn(
              "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-12 text-sm text-zinc-100 placeholder:text-zinc-500",
              "backdrop-blur transition-all duration-300",
              "focus:border-fuchsia-400/40 focus:bg-white/7 focus:ring-2 focus:ring-fuchsia-400/30 focus:outline-none",
              error && "border-red-400/50 focus:border-red-400/60 focus:ring-red-400/30",
              className,
            )}
            {...props}
          />
          <button
            type="button"
            onClick={toggle}
            tabIndex={-1}
            aria-label={visible ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-zinc-400 transition-colors hover:text-zinc-100"
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
          <span className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-linear-to-r from-indigo-500/0 via-fuchsia-500/0 to-pink-500/0 opacity-0 blur-lg transition-opacity duration-300 group-focus-within:opacity-60" />
        </div>
        {error ? <p className="text-xs text-red-400">{error}</p> : null}
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";

function EyeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}
