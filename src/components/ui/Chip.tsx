import * as React from "react";
import { cn } from "@/lib/utils";

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "mint" | "cobalt" | "coral" | "amber" | "peach" | "neutral" | "dark";
}

export function Chip({
  variant = "neutral",
  className,
  children,
  ...props
}: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-3.5 py-1.5 text-sm font-medium leading-none",
        variant === "mint" && "bg-mint-light text-navy",
        variant === "cobalt" && "border border-cobalt/15 bg-cobalt-soft text-cobalt",
        variant === "coral" && "bg-coral-light text-navy",
        variant === "amber" && "bg-amberOrb-light text-navy",
        variant === "peach" && "bg-[#F8C4A4] text-navy",
        variant === "neutral" && "border border-navy/10 bg-ice text-navy",
        variant === "dark" && "border border-cobalt-bright/30 bg-navy-lighter text-white",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
