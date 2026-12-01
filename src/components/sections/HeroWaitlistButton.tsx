"use client";

import { useWaitlist } from "@/components/modals/WaitlistProvider";
import { Button } from "@/components/ui";
import { track } from "@/lib/analytics";

export function HeroWaitlistButton({ label }: { label: string }) {
  const { openWaitlist } = useWaitlist();

  return (
    <Button
      variant="primary"
      size="lg"
      onClick={() => {
        track("cta_click", { location: "hero" });
        openWaitlist("hero");
      }}
      className="w-full sm:w-auto focus-visible:ring-offset-ice"
    >
      {label}
    </Button>
  );
}
