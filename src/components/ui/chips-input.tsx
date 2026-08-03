"use client";

import { cn } from "@/lib";

import { XIcon } from "./icons";
import { useChipsInputPresenter, type ChipAddTrigger } from "./use-chips-input-presenter";

interface ChipsInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  max?: number;
  /** Which interactions commit a chip. Defaults to Enter, comma and blur. */
  triggers?: ChipAddTrigger[];
  disabled?: boolean;
  hasError?: boolean;
  className?: string;
}

export function ChipsInput({
  value,
  onChange,
  placeholder = "Type and press Enter…",
  max,
  triggers,
  disabled,
  hasError,
  className,
}: ChipsInputProps) {
  const { draft, setDraft, remove, handleKeyDown, handleBlur, handlePaste } =
    useChipsInputPresenter({
      value,
      onChange,
      max,
      triggers,
    });

  return (
    <div
      className={cn(
        "flex min-h-12 flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-2 text-sm backdrop-blur transition-all",
        "focus-within:border-fuchsia-400/40 focus-within:ring-2 focus-within:ring-fuchsia-400/30",
        hasError && "border-red-400/50",
        disabled && "cursor-not-allowed opacity-60",
        className,
      )}
    >
      {value.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-lg border border-indigo-400/30 bg-indigo-500/15 py-0.5 pr-1 pl-2 text-xs font-medium text-indigo-100"
        >
          {tag}
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            disabled={disabled}
            onClick={() => remove(tag)}
            className="flex h-4 w-4 items-center justify-center rounded transition-colors hover:bg-indigo-400/20"
          >
            <XIcon width={11} height={11} strokeWidth={2.5} />
          </button>
        </span>
      ))}
      <input
        value={draft}
        disabled={disabled}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        onPaste={handlePaste}
        placeholder={value.length === 0 ? placeholder : ""}
        className="min-w-32 flex-1 bg-transparent px-1 py-0.5 text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
      />
    </div>
  );
}
