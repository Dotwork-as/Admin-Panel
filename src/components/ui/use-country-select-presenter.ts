"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useClickOutside } from "@/hooks";

import { COUNTRIES, type Country } from "./countries";

interface UseCountrySelectParams {
  value: Country;
  onChange: (country: Country) => void;
}

export function useCountrySelectPresenter({ value, onChange }: UseCountrySelectParams) {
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
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dialCode.includes(q) ||
        c.code.toLowerCase().includes(q),
    );
  }, [query]);

  const toggle = useCallback(() => setOpen((o) => !o), []);

  const select = useCallback(
    (country: Country) => {
      onChange(country);
      close();
    },
    [onChange, close],
  );

  return {
    rootRef,
    searchRef,
    open,
    toggle,
    query,
    setQuery,
    filtered,
    select,
    selected: value,
  };
}
