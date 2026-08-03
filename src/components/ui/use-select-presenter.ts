"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useClickOutside } from "@/hooks";

import type { Option } from "./types";

interface UseSelectParams {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  searchable?: boolean;
}

export function useSelectPresenter({ value, onChange, options, searchable }: UseSelectParams) {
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
    if (!open || !searchable) return;
    const id = window.setTimeout(() => searchRef.current?.focus(), 50);
    return () => window.clearTimeout(id);
  }, [open, searchable]);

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

  const selected = useMemo(() => options.find((o) => o.value === value) ?? null, [options, value]);

  const toggle = useCallback(() => setOpen((o) => !o), []);

  const select = useCallback(
    (next: string) => {
      onChange(next);
      close();
    },
    [onChange, close],
  );

  return { rootRef, searchRef, open, toggle, query, setQuery, filtered, select, selected };
}
