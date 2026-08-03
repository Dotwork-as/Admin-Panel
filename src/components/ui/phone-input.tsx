"use client";

import { forwardRef, type FocusEventHandler } from "react";

import { cn } from "@/lib";

import { CountrySelect } from "./country-select";
import { usePhoneInputPresenter } from "./use-phone-input-presenter";

interface PhoneInputProps {
  value: string;
  onChange: (rawValue: string) => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  label?: string;
  error?: string;
  disabled?: boolean;
  defaultCountryCode?: string;
  name?: string;
  id?: string;
  autoFocus?: boolean;
  className?: string;
}

export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(function PhoneInput(
  {
    value,
    onChange,
    onBlur,
    label,
    error,
    disabled,
    defaultCountryCode,
    name,
    id,
    autoFocus,
    className,
  },
  ref,
) {
  const { country, displayValue, placeholder, handleNationalChange, handleCountryChange } =
    usePhoneInputPresenter({ value, onChange, defaultCountryCode });

  const inputId = id ?? name;

  return (
    <div className="relative z-30 flex flex-col gap-2">
      {label ? (
        <label htmlFor={inputId} className="text-sm font-medium text-zinc-300">
          {label}
        </label>
      ) : null}

      <div
        className={cn(
          "group relative flex h-12 items-stretch overflow-visible rounded-xl border border-white/10 bg-white/5 backdrop-blur transition-all duration-300",
          "focus-within:border-fuchsia-400/40 focus-within:bg-white/7 focus-within:ring-2 focus-within:ring-fuchsia-400/30",
          error && "border-red-400/50 focus-within:border-red-400/60 focus-within:ring-red-400/30",
          className,
        )}
      >
        <CountrySelect value={country} onChange={handleCountryChange} disabled={disabled} />

        <input
          ref={ref}
          id={inputId}
          name={name}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          autoFocus={autoFocus}
          disabled={disabled}
          value={displayValue}
          onChange={handleNationalChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className="flex-1 bg-transparent px-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        />
        <span className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-linear-to-r from-indigo-500/0 via-fuchsia-500/0 to-pink-500/0 opacity-0 blur-lg transition-opacity duration-300 group-focus-within:opacity-60" />
      </div>

      {error ? <p className="text-xs text-red-400">{error}</p> : null}
    </div>
  );
});
