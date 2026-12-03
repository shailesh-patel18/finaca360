"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const WAITLIST_UPDATED_EVENT = "finaca360:waitlist-updated";

export interface LiveWaitlistCounterProps {
  tone?: "light" | "dark";
  className?: string;
}

const LAUNCH_MILESTONE_GOAL = 1000;

export function LiveWaitlistCounter({
  tone = "light",
  className,
}: LiveWaitlistCounterProps) {
  const [count, setCount] = React.useState<number | null>(null);

  const fetchCount = React.useCallback(async () => {
    try {
      const response = await fetch("/api/waitlist/count", { cache: "no-store" });
      if (!response.ok) return;
      const data = (await response.json()) as { ok?: boolean; count?: number };
      if (data.ok && typeof data.count === "number") {
        setCount(data.count);
      }
    } catch {
      // Fail gracefully without distracting UI
    }
  }, []);

  React.useEffect(() => {
    void fetchCount();

    const handleUpdated = () => {
      void fetchCount();
    };
    window.addEventListener(WAITLIST_UPDATED_EVENT, handleUpdated);
    return () => window.removeEventListener(WAITLIST_UPDATED_EVENT, handleUpdated);
  }, [fetchCount]);

  let label = "Android Launch Wave · 1,000 founding requests goal";
  if (typeof count === "number") {
    if (count === 0) {
      label = "Android Launch Wave Open · 1,000 founding access spots available";
    } else if (count < LAUNCH_MILESTONE_GOAL) {
      const spotsLeft = LAUNCH_MILESTONE_GOAL - count;
      const personWord = count === 1 ? "freelancer" : "freelancers";
      label = `${count.toLocaleString("en-US")} ${personWord} joined · ${spotsLeft.toLocaleString(
        "en-US"
      )} of 1,000 Android launch spots left`;
    } else {
      label = `${count.toLocaleString("en-US")} freelancers joined · Android build wave unlocked`;
    }
  }

  return (
    <div
      data-testid="live-waitlist-counter"
      aria-live="polite"
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border px-3.5 py-1.5 text-xs font-semibold tabular-nums",
        tone === "dark"
          ? "border-white/15 bg-white/[0.08] text-slate-100"
          : "border-cobalt/20 bg-white text-navy shadow-2xs",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-2 w-2 shrink-0 rounded-full bg-mint-dark"
      />
      <span>{label}</span>
    </div>
  );
}
