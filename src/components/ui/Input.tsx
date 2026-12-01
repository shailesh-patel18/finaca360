import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  tone?: "light" | "dark";
  hideLabel?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      label,
      error,
      tone = "light",
      hideLabel = false,
      className,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const errorId = error ? `${inputId}-error` : undefined;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              hideLabel
                ? "sr-only"
                : "mb-1.5 block text-sm font-medium",
              tone === "dark" ? "text-white" : "text-navy"
            )}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={cn(
            "h-12 w-full rounded-input px-4 text-base font-normal transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2",
            tone === "dark"
              ? "border border-cobalt-bright/30 bg-navy-lighter/90 text-white placeholder:text-slate-300 focus-visible:ring-offset-navy"
              : "border border-navy/15 bg-white text-navy placeholder:text-navy-subtle focus-visible:ring-offset-ice",
            error &&
              (tone === "dark"
                ? "border-coral-light focus-visible:ring-coral-light"
                : "border-[#B9382C] focus-visible:ring-[#B9382C]"),
            className
          )}
          {...props}
        />
        {error && (
          <p
            id={errorId}
            role="alert"
            className={cn(
              "mt-1.5 text-sm font-medium",
              tone === "dark" ? "text-coral-light" : "text-[#A93529]"
            )}
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
