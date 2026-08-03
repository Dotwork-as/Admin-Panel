"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useClickOutside } from "@/hooks";

import type { Option } from "./types";

interface UseMultiSelectParams {
  value: string[];
  onChange: (value: string[]) => void;
  options: Option[];
}

export function useMultiSelectPresenter({ value, onChange, options }: UseMultiSelectParams) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  useClickOutside(rootRef, close, open);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => searchRef.current?.focus(), 50);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => o.label.toLowerCase().includes(q));
  }, [options, query]);

  const selectedOptions = useMemo(
    () => options.filter((o) => value.includes(o.value)),
    [options, value],
  );

  const toggleOpen = useCallback(() => setOpen((o) => !o), []);

  const toggleOption = useCallback(
    (optionValue: string) => {
      onChange(
        value.includes(optionValue)
          ? value.filter((v) => v !== optionValue)
          : [...value, optionValue],
      );
    },
    [onChange, value],
  );

  const remove = useCallback(
    (optionValue: string) => onChange(value.filter((v) => v !== optionValue)),
    [onChange, value],
  );

  const clear = useCallback(() => onChange([]), [onChange]);

  return {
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
    clear,
  };
}
