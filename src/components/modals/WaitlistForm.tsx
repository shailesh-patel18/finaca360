"use client";

import * as React from "react";
import { COPY } from "@/content/copy";
import { Button } from "@/components/ui";
import { track } from "@/lib/analytics";
import { getStoredAttribution } from "@/lib/attribution";
import { cn } from "@/lib/utils";

export interface WaitlistSuccessPayload {
  referralCode: string;
  position: number;
  welcomeEmailSent?: boolean;
}

export interface WaitlistFormProps {
  variant: "inline-pill" | "modal" | "sheet";
  source: string;
  loadedAt: number;
  inputId?: string;
  autoFocus?: boolean;
  onSuccess: (result: WaitlistSuccessPayload) => void;
}

type FormStatus = "idle" | "validating" | "loading" | "success" | "error";

export function WaitlistForm({
  variant,
  source,
  loadedAt,
  inputId,
  autoFocus = false,
  onSuccess,
}: WaitlistFormProps) {
  const generatedId = React.useId();
  const resolvedInputId = inputId ?? generatedId;
  const errorId = `${resolvedInputId}-error`;

  const [email, setEmail] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [status, setStatus] = React.useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (autoFocus) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [autoFocus]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "loading") return;

    setStatus("validating");
    setErrorMessage(null);

    const { waitlistSignupSchema } = await import("@/lib/validation");
    const parsed = waitlistSignupSchema.safeParse({ email });
    if (!parsed.success) {
      const message =
        parsed.error.issues[0]?.message ?? "Please enter a valid email address.";
      setStatus("error");
      setErrorMessage(message);
      track("waitlist_error", { source, reason: "validation" });
      inputRef.current?.focus();
      return;
    }

    setStatus("loading");
    track("waitlist_submit", { source });

    try {
      const attribution = getStoredAttribution();
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: parsed.data.email,
          company,
          loadedAt,
          source,
          ...attribution,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referralCode?: string;
        position?: number;
        welcomeEmailSent?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.referralCode) {
        const message =
          payload.error ?? "Unable to join right now. Please try again.";
        setStatus("error");
        setErrorMessage(message);
        track("waitlist_error", { source, reason: `http_${response.status}` });
        return;
      }

      setStatus("success");
      setEmail("");
      track("waitlist_success", { source });
      onSuccess({
        referralCode: payload.referralCode,
        position: payload.position ?? 1,
        welcomeEmailSent: Boolean(payload.welcomeEmailSent),
      });
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
      track("waitlist_error", { source, reason: "network" });
    }
  };

  const isSubmitting = status === "loading";
  const isInlineDark = variant === "inline-pill";
  const buttonText =
    variant === "sheet"
      ? COPY.mobileWaitlistSheet.buttonLabel
      : COPY.finalCta.buttonLabel;

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      {/* Honeypot field for automated bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${resolvedInputId}-company`}>Company</label>
        <input
          id={`${resolvedInputId}-company`}
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </div>

      {isInlineDark ? (
        <div className="mx-auto w-full max-w-lg">
          <label htmlFor={resolvedInputId} className="sr-only">
            {COPY.finalCta.inputLabel}
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:rounded-pill sm:border sm:border-cobalt-bright/30 sm:bg-navy-lighter/90 sm:p-1.5 sm:shadow-card-dark sm:focus-within:border-cobalt-bright">
            <input
              ref={inputRef}
              id={resolvedInputId}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              disabled={isSubmitting}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMessage) {
                  setErrorMessage(null);
                  setStatus("idle");
                }
              }}
              placeholder={COPY.finalCta.inputPlaceholder}
              aria-invalid={errorMessage ? true : undefined}
              aria-describedby={errorMessage ? errorId : undefined}
              className="h-12 w-full rounded-input border border-cobalt-bright/30 bg-navy-lighter/90 px-4 text-base text-white placeholder:text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-bright sm:h-11 sm:flex-1 sm:rounded-pill sm:border-0 sm:bg-transparent sm:px-5 sm:focus-visible:ring-0"
            />
            <Button
              type="submit"
              variant="primary"
              tone="dark"
              size="md"
              loading={isSubmitting}
              disabled={isSubmitting}
              className="w-full shrink-0 sm:w-auto focus-visible:ring-offset-navy"
            >
              {buttonText}
            </Button>
          </div>
          {errorMessage && (
            <p
              id={errorId}
              role="alert"
              aria-live="polite"
              className="mt-2.5 text-center text-sm font-medium text-coral-light"
            >
              {errorMessage}
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-3 text-left">
          <label htmlFor={resolvedInputId} className="sr-only">
            {COPY.mobileWaitlistSheet.inputLabel}
          </label>
          <input
            ref={inputRef}
            id={resolvedInputId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            disabled={isSubmitting}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorMessage) {
                setErrorMessage(null);
                setStatus("idle");
              }
            }}
            placeholder={COPY.mobileWaitlistSheet.inputPlaceholder}
            aria-invalid={errorMessage ? true : undefined}
            aria-describedby={errorMessage ? errorId : undefined}
            className={cn(
              "h-12 w-full rounded-input border bg-white px-4 text-base text-navy placeholder:text-navy-subtle transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-ice",
              errorMessage ? "border-[#B9382C]" : "border-navy/15"
            )}
          />

          {errorMessage && (
            <p
              id={errorId}
              role="alert"
              aria-live="polite"
              className="text-sm font-medium text-[#A93529]"
            >
              {errorMessage}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isSubmitting}
            disabled={isSubmitting}
            className="focus-visible:ring-offset-ice"
          >
            {buttonText}
          </Button>
        </div>
      )}
    </form>
  );
}
