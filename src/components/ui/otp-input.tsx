"use client";

import { cn } from "@/lib";

import { useOtpInputPresenter } from "./use-otp-input-presenter";

interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  error?: boolean;
}

export function OtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  disabled,
  autoFocus = true,
  error,
}: OtpInputProps) {
  const { registerInput, setDigit, handleKeyDown, handlePaste } = useOtpInputPresenter({
    length,
    value,
    onChange,
    onComplete,
    autoFocus,
  });

  return (
    <div className="flex items-center justify-between gap-2">
      {Array.from({ length }).map((_, index) => {
        const digit = value[index] ?? "";
        return (
          <input
            key={index}
            ref={registerInput(index)}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={1}
            disabled={disabled}
            value={digit}
            onChange={(e) => setDigit(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className={cn(
              "h-14 w-12 rounded-xl border border-white/10 bg-white/5 text-center text-xl font-semibold text-white shadow-inner backdrop-blur",
              "transition-all duration-200 focus:border-fuchsia-400/50 focus:bg-white/8 focus:ring-2 focus:ring-fuchsia-400/30 focus:outline-none",
              digit && "border-fuchsia-400/40 bg-white/7",
              error && "border-red-400/60 focus:border-red-400/70 focus:ring-red-400/30",
              disabled && "cursor-not-allowed opacity-60",
            )}
          />
        );
      })}
    </div>
  );
}
