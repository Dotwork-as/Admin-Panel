"use client";

import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn } from "@/lib";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, rows = 4, ...props }, ref) => {
    return (
      <div className="group relative">
        <textarea
          ref={ref}
          rows={rows}
          className={cn(
            "w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500",
            "backdrop-blur transition-all duration-300",
            "focus:border-fuchsia-400/40 focus:bg-white/7 focus:ring-2 focus:ring-fuchsia-400/30 focus:outline-none",
            hasError && "border-red-400/50 focus:border-red-400/60 focus:ring-red-400/30",
            className,
          )}
          {...props}
        />
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
