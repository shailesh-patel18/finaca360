"use client";

import * as React from "react";
import { COPY } from "@/content/copy";
import { WaitlistForm, type WaitlistSuccessPayload } from "./WaitlistForm";

export interface WaitlistModalProps {
  isOpen: boolean;
  source: string;
  loadedAt: number;
  onClose: () => void;
  onSuccess: (result: WaitlistSuccessPayload) => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

export function WaitlistModal({
  isOpen,
  source,
  loadedAt,
  onClose,
  onSuccess,
}: WaitlistModalProps) {
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const [isMobileViewport, setIsMobileViewport] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Lock body scroll while dialog is open
  React.useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Escape & focus trap
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      if (event.shiftKey) {
        if (
          document.activeElement === first ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !dialogRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const { mobileWaitlistSheet } = COPY;

  if (!isOpen) return null;

  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="finaca-anim-fade fixed inset-0 z-50 flex items-end justify-center bg-navy/75 p-0 backdrop-blur-sm md:items-center md:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-modal-title"
        data-testid={isMobileViewport ? "mobile-waitlist-sheet" : "desktop-waitlist-modal"}
        className={`${isMobileViewport ? "finaca-anim-sheet-up" : "finaca-anim-modal-pop"} relative w-full max-w-md rounded-t-[24px] bg-ice p-6 pb-8 text-center text-navy shadow-card md:rounded-card md:p-9`}
      >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close waitlist dialog"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-pill text-navy-muted transition-colors hover:bg-cobalt-soft hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-ice"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>

            {/* Cobalt Shield Icon */}
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-cobalt-soft">
              <svg
                width="30"
                height="34"
                viewBox="0 0 36 40"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M18 2L32 8V19C32 28.5 26 35.2 18 38C10 35.2 4 28.5 4 19V8L18 2Z"
                  fill="#E8EEFF"
                  stroke="#0629B6"
                  strokeWidth="2"
                />
                <path
                  d="M18 8L27 12V19C27 25.4 23.2 30.1 18 32.3C12.8 30.1 9 25.4 9 19V12L18 8Z"
                  stroke="#0629B6"
                  strokeWidth="1.6"
                  fill="none"
                />
              </svg>
            </div>

            <h2
              id="waitlist-modal-title"
              className="text-2xl font-extrabold tracking-tight text-navy sm:text-[28px]"
            >
              {mobileWaitlistSheet.title}
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-navy-muted sm:text-base">
              {mobileWaitlistSheet.body}
            </p>

            <div className="mt-6">
              <WaitlistForm
                variant={isMobileViewport ? "sheet" : "modal"}
                source={source}
                loadedAt={loadedAt}
                inputId="modal-waitlist-email"
                autoFocus
                onSuccess={onSuccess}
              />
            </div>

            <p className="mt-4 text-xs text-navy-muted">
              {mobileWaitlistSheet.microcopy}
            </p>
          </div>
        </div>
  );
}
