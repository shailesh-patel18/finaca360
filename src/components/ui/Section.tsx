import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: "ice" | "navy";
  padding?: "default" | "compact" | "hero";
}

const PADDING_MAP = {
  default: "py-section-sm md:py-section-lg",
  compact: "py-6 md:py-8",
  hero: "pt-12 pb-16 md:pt-20 md:pb-24",
} as const;

export function Section({
  tone = "ice",
  padding = "default",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-tone={tone}
      className={cn(
        "relative w-full",
        tone === "ice" ? "bg-ice text-navy" : "bg-navy text-white",
        PADDING_MAP[padding],
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
