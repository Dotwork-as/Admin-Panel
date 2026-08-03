import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/lib";

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur-xl",
        "transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/6",
        "shadow-[0_1px_0_0_rgba(255,255,255,0.05)_inset]",
        className,
      )}
      {...props}
    />
  ),
);

Card.displayName = "Card";
