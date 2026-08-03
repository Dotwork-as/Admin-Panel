"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib";

import { ArrowUpDownIcon, ChevronDownIcon } from "./icons";

interface TableRootProps {
  children: ReactNode;
  className?: string;
}

function TableRoot({ children, className }: TableRootProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl">
      <table className={cn("w-full border-collapse text-left text-sm", className)}>
        {children}
      </table>
    </div>
  );
}

function TableHead({ children }: { children: ReactNode }) {
  return <thead className="border-b border-white/10 bg-white/3">{children}</thead>;
}

function TableBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-white/5">{children}</tbody>;
}

interface TableRowProps {
  children: ReactNode;
  className?: string;
  selected?: boolean;
}

function TableRow({ children, className, selected }: TableRowProps) {
  return (
    <tr
      data-selected={selected}
      className={cn(
        "transition-colors hover:bg-white/3",
        selected && "bg-fuchsia-500/5",
        className,
      )}
    >
      {children}
    </tr>
  );
}

type SortDirection = "asc" | "desc" | null;

interface TableHeadCellProps {
  children?: ReactNode;
  className?: string;
  sortable?: boolean;
  sortDirection?: SortDirection;
  onSort?: () => void;
}

function TableHeadCell({
  children,
  className,
  sortable,
  sortDirection,
  onSort,
}: TableHeadCellProps) {
  return (
    <th
      scope="col"
      className={cn(
        "px-4 py-3.5 text-xs font-semibold tracking-wider text-zinc-400 uppercase",
        className,
      )}
    >
      {sortable ? (
        <button
          type="button"
          onClick={onSort}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-200"
        >
          {children}
          {sortDirection ? (
            <ChevronDownIcon
              width={13}
              height={13}
              className={cn(
                "text-fuchsia-300 transition-transform",
                sortDirection === "asc" && "rotate-180",
              )}
            />
          ) : (
            <ArrowUpDownIcon width={12} height={12} className="text-zinc-600" />
          )}
        </button>
      ) : (
        children
      )}
    </th>
  );
}

interface TableCellProps {
  children: ReactNode;
  className?: string;
  colSpan?: number;
}

function TableCell({ children, className, colSpan }: TableCellProps) {
  return (
    <td colSpan={colSpan} className={cn("px-4 py-3.5 align-middle text-zinc-200", className)}>
      {children}
    </td>
  );
}

export const Table = Object.assign(TableRoot, {
  Head: TableHead,
  Body: TableBody,
  Row: TableRow,
  HeadCell: TableHeadCell,
  Cell: TableCell,
});

export type { SortDirection };
