import * as React from "react";
import { cn } from "@/lib/utils";

interface PhoneChassisProps {
  children: React.ReactNode;
  theme?: "dark" | "light";
  size?: "hero-center" | "hero-side" | "compact";
  className?: string;
  hideSideButtons?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<PhoneChassisProps["size"]>, string> = {
  "hero-center": "h-[436px] w-[236px] rounded-[40px] p-[6px]",
  "hero-side": "h-[384px] w-[206px] rounded-[35px] p-[5px]",
  compact: "h-[312px] w-[176px] rounded-[30px] p-[4px]",
};

const INNER_RADIUS: Record<NonNullable<PhoneChassisProps["size"]>, string> = {
  "hero-center": "rounded-[34px]",
  "hero-side": "rounded-[30px]",
  compact: "rounded-[26px]",
};

export function PhoneChassis({
  children,
  theme = "light",
  size = "hero-center",
  className,
  hideSideButtons = false,
}: PhoneChassisProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "relative select-none transition-shadow duration-300",
        SIZE_CLASSES[size],
        className
      )}
      style={{
        backgroundImage:
          "linear-gradient(145deg, #434E68 0%, #15213B 26%, #081022 68%, #343F57 100%)",
        boxShadow:
          "0 30px 64px -18px rgba(11, 27, 58, 0.44), 0 0 0 1px rgba(255, 255, 255, 0.18) inset",
      }}
    >
      {/* Brushed titanium side buttons */}
      {!hideSideButtons && (
        <>
          <span
            aria-hidden="true"
            className="absolute top-[74px] -left-[2.5px] h-5 w-[2.5px] rounded-l-sm bg-[#2A354B]"
          />
          <span
            aria-hidden="true"
            className="absolute top-[106px] -left-[2.5px] h-8 w-[2.5px] rounded-l-sm bg-[#2A354B]"
          />
          <span
            aria-hidden="true"
            className="absolute top-[146px] -left-[2.5px] h-8 w-[2.5px] rounded-l-sm bg-[#2A354B]"
          />
          <span
            aria-hidden="true"
            className="absolute top-[116px] -right-[2.5px] h-11 w-[2.5px] rounded-r-sm bg-[#2A354B]"
          />
        </>
      )}

      {/* Inner display aperture */}
      <div
        className={cn(
          "relative flex h-full w-full flex-col overflow-hidden ring-1 ring-black/60",
          INNER_RADIUS[size],
          isDark ? "bg-navy text-white" : "bg-ice text-navy"
        )}
      >
        {/* Top glass specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 opacity-40"
          style={{
            backgroundImage: isDark
              ? "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 100%)"
              : "linear-gradient(180deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* iOS Status Bar + Dynamic Island */}
        <div className="relative z-10 flex shrink-0 items-center justify-between px-4 pt-2.5 pb-1">
          <span
            className={cn(
              "text-[9px] font-semibold tracking-tight tabular-nums",
              isDark ? "text-white/90" : "text-navy/85"
            )}
          >
            9:41
          </span>

          <div
            aria-hidden="true"
            className="flex h-[15px] w-[60px] items-center justify-end rounded-full bg-[#050914] px-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.45)]"
          >
            <span className="h-[5px] w-[5px] rounded-full bg-[#15254B] ring-1 ring-white/10" />
          </div>

          <div
            aria-hidden="true"
            className={cn(
              "flex items-center gap-1",
              isDark ? "text-white/85" : "text-navy/80"
            )}
          >
            <span className="flex items-end gap-[1.5px]">
              <span className="h-[3px] w-[1.5px] rounded-xs bg-current" />
              <span className="h-[4.5px] w-[1.5px] rounded-xs bg-current" />
              <span className="h-[6px] w-[1.5px] rounded-xs bg-current" />
            </span>
            <span className="flex h-[7px] w-[13px] items-center rounded-[2px] border border-current/70 p-[1px]">
              <span className="h-full w-[8px] rounded-[1px] bg-current" />
            </span>
          </div>
        </div>

        {/* Screen body */}
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">{children}</div>

        {/* Subtle Home Bar */}
        <div aria-hidden="true" className="relative z-10 flex shrink-0 justify-center pb-2 pt-1">
          <span
            className={cn(
              "h-[3px] w-16 rounded-full",
              isDark ? "bg-white/25" : "bg-navy/20"
            )}
          />
        </div>
      </div>
    </div>
  );
}
