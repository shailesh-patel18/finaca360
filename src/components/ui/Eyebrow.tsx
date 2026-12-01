import * as React from "react";
import { cn } from "@/lib/utils";

export interface EyebrowProps extends React.HTMLAttributes<HTMLParagraphElement> {
  tone?: "light" | "dark";
  variant?: "text" | "pill";
}

export function Eyebrow({
  tone = "light",
  variant = "text",
  className,
  children,
  ...props
}: EyebrowProps) {
  if (variant === "pill") {
    return (
      <p
        className={cn(
          "inline-flex items-center rounded-md border px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]",
          tone === "dark"
            ? "border-cobalt-bright/40 bg-navy-lighter/80 text-cobalt-bright"
            : "border-cobalt/25 bg-white text-cobalt",
          className
        )}
        {...props}
      >
        {children}
      </p>
    );
  }

  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-[0.14em]",
        tone === "dark" ? "text-cobalt-bright" : "text-cobalt",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
}
