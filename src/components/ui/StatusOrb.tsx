import { cn } from "@/lib/utils";
import { STATUS_ORB_GRADIENTS } from "@/styles/tokens";

export type OrbStatus = "mint" | "amber" | "coral";

export interface StatusOrbProps {
  status?: OrbStatus;
  size?: "sm" | "md" | "lg";
  animate?: boolean;
  className?: string;
}

const ORB_SIZES = {
  sm: "h-10 w-10",
  md: "h-16 w-16",
  lg: "h-[120px] w-[120px]",
} as const;

const ORB_SHADOWS = {
  mint: "shadow-orb-mint",
  amber: "shadow-orb-amber",
  coral: "shadow-orb-coral",
} as const;

export function StatusOrb({
  status = "mint",
  size = "md",
  animate = true,
  className,
}: StatusOrbProps) {
  return (
    <span
      aria-hidden="true"
      data-orb-status={status}
      style={{ backgroundImage: STATUS_ORB_GRADIENTS[status] }}
      className={cn(
        "inline-block shrink-0 rounded-full transition-all duration-500 ease-out",
        ORB_SIZES[size],
        ORB_SHADOWS[status],
        animate && "animate-breathe",
        className
      )}
    />
  );
}
