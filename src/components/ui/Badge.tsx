import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "ice-cobalt" | "cobalt-solid" | "navy-cobalt";
}

export function Badge({
  variant = "ice-cobalt",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-3.5 py-1 text-xs font-semibold tracking-wide",
        variant === "ice-cobalt" &&
          "border border-cobalt/20 bg-white text-cobalt shadow-2xs",
        variant === "cobalt-solid" &&
          "bg-cobalt-electric text-white uppercase tracking-[0.08em]",
        variant === "navy-cobalt" &&
          "border border-cobalt-bright/35 bg-navy-lighter text-cobalt-bright uppercase tracking-[0.08em]",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
