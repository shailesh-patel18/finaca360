import * as React from "react";
import { cn } from "@/lib/utils";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4";
  tone?: "light" | "dark";
  size?: "h1" | "h2" | "h3" | "h4";
}

const SIZE_CLASSES = {
  h1: "text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.06] tracking-tightest",
  h2: "text-[clamp(1.875rem,4vw,3rem)] font-bold leading-[1.12] tracking-tightest",
  h3: "text-xl sm:text-2xl font-bold leading-[1.22] tracking-tightest",
  h4: "text-lg font-semibold leading-snug tracking-tight",
} as const;

export function Heading({
  as = "h2",
  tone = "light",
  size,
  className,
  children,
  ...props
}: HeadingProps) {
  const Component = as;
  const resolvedSize = size ?? as;

  return (
    <Component
      className={cn(
        "font-sans",
        SIZE_CLASSES[resolvedSize],
        tone === "dark" ? "text-white" : "text-navy",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
