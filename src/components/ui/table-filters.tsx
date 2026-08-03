"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib";

import { Button } from "./button";
import { SearchIcon } from "./icons";
import { Select } from "./select";
import type { Option } from "./types";

interface TableFiltersProps {
  /** Filter controls — typically TableFilters.Search and TableFilters.Select. */
  children: ReactNode;
  /** Right-aligned actions (e.g. a "New" button). */
  actions?: ReactNode;
  onClear?: () => void;
  showClear?: boolean;
  clearLabel?: string;
  className?: string;
}

function TableFiltersRoot({
  children,
  actions,
  onClear,
  showClear,
  clearLabel = "Clear",
  className,
}: TableFiltersProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
        className,
      )}
    >
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        {children}
        {showClear && onClear ? (
          <Button variant="ghost" size="sm" onClick={onClear}>
            {clearLabel}
          </Button>
        ) : null}
      </div>
      {actions ? <div className="shrink-0">{actions}</div> : null}
    </div>
  );
}

interface TableFiltersSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

function TableFiltersSearch({
  value,
  onChange,
  placeholder = "Search…",
  className,
}: TableFiltersSearchProps) {
  return (
    <div className={cn("relative sm:max-w-xs sm:flex-1", className)}>
      <SearchIcon
        width={16}
        height={16}
        className="absolute top-1/2 left-3 -translate-y-1/2 text-zinc-500"
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pr-3 pl-9 text-sm text-zinc-100 backdrop-blur transition-all placeholder:text-zinc-500 focus:border-fuchsia-400/40 focus:bg-white/7 focus:ring-2 focus:ring-fuchsia-400/30 focus:outline-none"
      />
    </div>
  );
}

interface TableFiltersSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  searchable?: boolean;
  className?: string;
}

function TableFiltersSelect({ className, ...props }: TableFiltersSelectProps) {
  return <Select className={cn("sm:w-44", className)} {...props} />;
}

export const TableFilters = Object.assign(TableFiltersRoot, {
  Search: TableFiltersSearch,
  Select: TableFiltersSelect,
});
