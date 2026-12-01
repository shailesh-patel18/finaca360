"use client";

import { useWaitlist } from "@/components/modals/WaitlistProvider";
import { WaitlistForm } from "@/components/modals/WaitlistForm";

export function FinalCtaForm() {
  const { loadedAt, openSuccess } = useWaitlist();

  return (
    <WaitlistForm
      variant="inline-pill"
      source="final-cta"
      loadedAt={loadedAt}
      inputId="waitlist-email"
      onSuccess={openSuccess}
    />
  );
}
