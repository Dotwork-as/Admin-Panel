"use client";

import { useCallback, useEffect, useRef, type ClipboardEvent, type KeyboardEvent } from "react";

interface UseOtpInputParams {
  length: number;
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  autoFocus: boolean;
}

export function useOtpInputPresenter({
  length,
  value,
  onChange,
  onComplete,
  autoFocus,
}: UseOtpInputParams) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const registerInput = useCallback(
    (index: number) => (el: HTMLInputElement | null) => {
      inputsRef.current[index] = el;
    },
    [],
  );

  useEffect(() => {
    if (autoFocus) inputsRef.current[0]?.focus();
  }, [autoFocus]);

  useEffect(() => {
    if (value.length === length) onComplete?.(value);
  }, [value, length, onComplete]);

  const setDigit = useCallback(
    (index: number, digit: string) => {
      const sanitized = digit.replace(/\D/g, "").slice(0, 1);
      const chars = value.padEnd(length, " ").split("");
      chars[index] = sanitized || " ";
      onChange(chars.join("").trimEnd());
      if (sanitized && index < length - 1) inputsRef.current[index + 1]?.focus();
    },
    [length, value, onChange],
  );

  const handleKeyDown = useCallback(
    (index: number, event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "Backspace") {
        event.preventDefault();
        const chars = value.padEnd(length, " ").split("");
        if (chars[index] && chars[index] !== " ") {
          chars[index] = " ";
        } else if (index > 0) {
          chars[index - 1] = " ";
          inputsRef.current[index - 1]?.focus();
        }
        onChange(chars.join("").trimEnd());
      } else if (event.key === "ArrowLeft" && index > 0) {
        inputsRef.current[index - 1]?.focus();
      } else if (event.key === "ArrowRight" && index < length - 1) {
        inputsRef.current[index + 1]?.focus();
      }
    },
    [length, value, onChange],
  );

  const handlePaste = useCallback(
    (event: ClipboardEvent<HTMLInputElement>) => {
      event.preventDefault();
      const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
      if (!pasted) return;
      onChange(pasted);
      const focusIndex = Math.min(pasted.length, length - 1);
      inputsRef.current[focusIndex]?.focus();
    },
    [length, onChange],
  );

  return { registerInput, setDigit, handleKeyDown, handlePaste };
}
