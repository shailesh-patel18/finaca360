import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "light" | "dark" | "cobalt";
  padding?: "none" | "sm" | "md" | "lg";
}

const PADDING_MAP = {
  none: "",
  sm: "p-5",
  md: "p-6 sm:p-7",
  lg: "p-7 sm:p-9",
} as const;

export function Card({
  variant = "light",
  padding = "md",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card transition-shadow duration-200",
        variant === "light" &&
          "border border-navy/10 bg-white text-navy shadow-card",
        variant === "dark" &&
          "border border-cobalt-bright/25 bg-navy-lighter text-white shadow-card-dark",
        variant === "cobalt" &&
          "border border-cobalt-bright/30 bg-cobalt text-white shadow-card-dark",
        PADDING_MAP[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
