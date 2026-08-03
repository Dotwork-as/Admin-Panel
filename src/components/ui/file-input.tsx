"use client";

import { cn } from "@/lib";

import { FileIcon, UploadIcon, XIcon } from "./icons";
import { useFileInputPresenter } from "./use-file-input-presenter";

interface FileInputProps {
  value: File[];
  onChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  hint?: string;
  disabled?: boolean;
  hasError?: boolean;
  className?: string;
}

export function FileInput({
  value,
  onChange,
  accept,
  multiple,
  hint,
  disabled,
  hasError,
  className,
}: FileInputProps) {
  const {
    inputRef,
    dragging,
    handleSelect,
    openPicker,
    remove,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    formatBytes,
  } = useFileInputPresenter({ value, onChange, multiple });

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div
        role="button"
        tabIndex={0}
        onClick={openPicker}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && openPicker()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-6 py-8 text-center transition-all",
          "focus-visible:ring-2 focus-visible:ring-fuchsia-400/40 focus-visible:outline-none",
          dragging
            ? "border-fuchsia-400/60 bg-fuchsia-500/10"
            : "border-white/15 bg-white/3 hover:border-white/30 hover:bg-white/5",
          hasError && "border-red-400/50",
          disabled && "pointer-events-none opacity-60",
        )}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-linear-to-br from-indigo-500/20 to-fuchsia-500/20 text-fuchsia-200">
          <UploadIcon width={20} height={20} />
        </span>
        <span className="text-sm text-zinc-300">
          <span className="font-medium text-fuchsia-300">Click to upload</span> or drag and drop
        </span>
        {hint ? <span className="text-xs text-zinc-500">{hint}</span> : null}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={handleSelect}
          className="hidden"
        />
      </div>

      {value.length > 0 ? (
        <ul className="flex flex-col gap-2">
          {value.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-zinc-300">
                <FileIcon width={16} height={16} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-zinc-200">{file.name}</span>
                <span className="block text-xs text-zinc-500">{formatBytes(file.size)}</span>
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => remove(index)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/5 hover:text-rose-300"
              >
                <XIcon width={15} height={15} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
