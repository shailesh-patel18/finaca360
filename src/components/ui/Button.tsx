import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary-outline" | "dark-navy" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: "light" | "dark";
  fullWidth?: boolean;
  className?: string;
}

export function buttonStyles({
  variant = "primary",
  size = "md",
  tone = "light",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-pill font-sans font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 cursor-pointer whitespace-nowrap";

  const sizeClasses: Record<ButtonSize, string> = {
    sm: "h-10 px-5 text-sm",
    md: "h-12 px-6 text-base",
    lg: "h-14 px-8 text-base",
  };

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      tone === "dark"
        ? "bg-cobalt-electric text-white shadow-[0_8px_24px_rgba(30,78,232,0.34)] ring-1 ring-white/15 hover:bg-[#1741CA] active:scale-[0.99]"
        : "bg-cobalt text-white hover:bg-cobalt-hover hover:shadow-cobalt-glow active:scale-[0.99]",
    "secondary-outline":
      tone === "dark"
        ? "border border-cobalt-bright/45 bg-transparent text-white hover:border-cobalt-bright hover:bg-white/10"
        : "border border-cobalt/25 bg-white text-cobalt hover:bg-cobalt-soft/50 hover:border-cobalt/50",
    "dark-navy":
      "bg-navy text-white shadow-soft hover:bg-navy-lighter active:scale-[0.99]",
    ghost:
      tone === "dark"
        ? "bg-transparent text-white/90 hover:bg-white/10 hover:text-white"
        : "bg-transparent text-navy hover:bg-navy/5",
  };

  return cn(
    base,
    sizeClasses[size],
    variantClasses[variant],
    fullWidth && "w-full",
    className
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: "light" | "dark";
  fullWidth?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      tone = "light",
      fullWidth = false,
      loading = false,
      disabled,
      children,
      className,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading}
        className={buttonStyles({ variant, size, tone, fullWidth, className })}
        {...props}
      >
        {loading && (
          <svg
            className="h-4 w-4 animate-spin"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
