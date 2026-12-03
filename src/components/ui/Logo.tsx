import { cn } from "@/lib/utils";

export interface LogoProps {
  iconOnly?: boolean;
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { iconWidth: 28, iconHeight: 26, dividerHeight: "h-5", text: "text-[19px]" },
  md: { iconWidth: 34, iconHeight: 31, dividerHeight: "h-6", text: "text-[22px]" },
  lg: { iconWidth: 40, iconHeight: 36, dividerHeight: "h-7", text: "text-[27px]" },
} as const;

export function Logo({
  iconOnly = false,
  tone = "light",
  size = "md",
  className,
}: LogoProps) {
  const dimensions = SIZE_MAP[size];

  if (iconOnly) {
    return (
      <span className={cn("inline-flex items-center justify-center select-none", className)}>
        <svg
          width={dimensions.iconWidth + 6}
          height={dimensions.iconWidth + 6}
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            width="44"
            height="44"
            rx="12"
            fill={tone === "dark" ? "#FFFFFF" : "#0629B6"}
          />
          <path
            d="M27.5 11.5H20.5C16.8 11.5 15.6 15.2 14.8 21.2C14.1 27.6 12.6 32.5 8.8 32.5C5.6 32.5 5.4 27.2 9.2 24.4C12.2 22.1 16.5 21.8 27.5 21.8"
            stroke={tone === "dark" ? "#0629B6" : "#FFFFFF"}
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="34.2"
            cy="21.8"
            r="2.6"
            fill={tone === "dark" ? "#0629B6" : "#FFFFFF"}
          />
        </svg>
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={dimensions.iconWidth}
        height={dimensions.iconHeight}
        viewBox="0 0 44 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Finaca cursive f + signature dot matching official brand mark */}
        <path
          d="M27.5 7.5H20.2C16.4 7.5 15.1 11.4 14.3 17.8C13.6 24.5 12 29.8 8 29.8C4.6 29.8 4.4 24.1 8.4 21.2C11.6 18.8 16 18.5 27.5 18.5"
          stroke={tone === "dark" ? "#FFFFFF" : "#0629B6"}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="35.5"
          cy="18.5"
          r="2.9"
          fill={tone === "dark" ? "#FFFFFF" : "#0629B6"}
        />
      </svg>

      {/* Signature tapered vertical divider */}
      <span
        aria-hidden="true"
        className={cn(
          "w-[1px] shrink-0",
          dimensions.dividerHeight,
          tone === "dark"
            ? "bg-gradient-to-b from-transparent via-white/45 to-transparent"
            : "bg-gradient-to-b from-transparent via-cobalt/45 to-transparent"
        )}
      />

      <span
        className={cn(
          "font-sans font-extrabold tracking-[-0.025em] leading-none",
          dimensions.text,
          tone === "dark" ? "text-white" : "text-cobalt"
        )}
      >
        Finaca360
      </span>
    </span>
  );
}
