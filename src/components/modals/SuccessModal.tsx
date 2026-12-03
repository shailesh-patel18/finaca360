"use client";

import * as React from "react";
import { COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/content/site";
import { Button } from "@/components/ui";
import { track } from "@/lib/analytics";

export interface SuccessModalProps {
  isOpen: boolean;
  referralCode: string | null;
  position?: number | null;
  welcomeEmailSent?: boolean;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SuccessModal({
  isOpen,
  referralCode,
  position,
  welcomeEmailSent,
  onClose,
}: SuccessModalProps) {
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const shareButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const [showSharePanel, setShowSharePanel] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [selectedPain, setSelectedPain] = React.useState<string | null>(null);
  const [painSaved, setPainSaved] = React.useState(false);

  const shareUrl = React.useMemo(() => {
    const base =
      typeof window !== "undefined" ? window.location.origin : SITE_CONFIG.url;
    const cleanBase = base.replace(/\/$/, "");
    return referralCode ? `${cleanBase}/?ref=${encodeURIComponent(referralCode)}` : cleanBase;
  }, [referralCode]);

  React.useEffect(() => {
    if (!isOpen) {
      setShowSharePanel(false);
      setCopied(false);
      setSelectedPain(null);
      setPainSaved(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      shareButtonRef.current?.focus();
    }, 40);

    return () => {
      window.clearTimeout(timer);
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

  const { successModal } = COPY;

  const handleShareClick = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: successModal.shareTitle,
          text: successModal.shareText,
          url: shareUrl,
        });
        track("share_click", { channel: "native_share" });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    setShowSharePanel((prev) => !prev);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = shareUrl;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    track("share_click", { channel: "copy" });
    window.setTimeout(() => setCopied(false), 2500);
  };

  const encodedText = encodeURIComponent(successModal.shareText);
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTextAndUrl = encodeURIComponent(`${successModal.shareText} ${shareUrl}`);

  const shareLinks = [
    {
      channel: "whatsapp",
      label: successModal.channels.whatsapp,
      href: `https://wa.me/?text=${encodedTextAndUrl}`,
    },
    {
      channel: "x",
      label: successModal.channels.x,
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      channel: "linkedin",
      label: successModal.channels.linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      channel: "email",
      label: successModal.channels.email,
      href: `mailto:?subject=${encodeURIComponent(successModal.shareTitle)}&body=${encodedTextAndUrl}`,
    },
  ] as const;

  const handlePainVote = async (painId: string) => {
    setSelectedPain(painId);
    setPainSaved(true);
    track("waitlist_pain_vote", { pain: painId });
    if (!referralCode) return;

    try {
      await fetch("/api/waitlist", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ referralCode, primaryPain: painId }),
      });
    } catch {
      // Optional discovery vote; fail silently without interrupting signup confirmation.
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="finaca-anim-fade fixed inset-0 z-50 flex items-center justify-center bg-navy/75 p-5 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-modal-title"
        data-testid="waitlist-success-modal"
        className="finaca-anim-modal-pop w-full max-w-[400px] rounded-card bg-ice p-8 text-center text-navy shadow-card sm:p-10"
      >
            {/* Mint check inside double ring + tiny sparkle dots (no confetti) */}
            <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-mint-light/35">
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 h-2 w-2 rounded-full bg-cobalt"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-3 left-1.5 h-1.5 w-1.5 rounded-full bg-mint-dark"
              />
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-light shadow-orb-mint">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#061333"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M5 13l4 4L19 7"
                    className="finaca-anim-check"
                  />
                </svg>
              </div>
            </div>

            <h2
              id="success-modal-title"
              className="text-2xl font-extrabold tracking-tight text-navy sm:text-[28px]"
            >
              {successModal.title}
            </h2>

            <p className="mt-2.5 text-sm leading-relaxed text-navy-muted sm:text-base">
              {successModal.body}
            </p>
            {(typeof position === "number" || welcomeEmailSent) && (
              <p className="mt-2 text-xs font-semibold text-cobalt">
                {typeof position === "number" ? `Early-access spot #${position} reserved` : ""}
                {typeof position === "number" && welcomeEmailSent ? " · " : ""}
                {welcomeEmailSent ? "Welcome email sent to your inbox!" : ""}
              </p>
            )}

            {/* Optional 1-Tap Discovery Question */}
            <div className="mt-5 rounded-2xl border border-navy/10 bg-white p-3.5 text-left shadow-2xs">
              <p className="text-xs font-bold text-navy">{successModal.painQuestion}</p>
              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                {successModal.painOptions.map((option) => {
                  const chosen = selectedPain === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handlePainVote(option.id)}
                      className={`rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                        chosen
                          ? "border-cobalt bg-cobalt text-white"
                          : "border-navy/12 bg-ice text-navy hover:border-cobalt/40"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              {painSaved && (
                <p className="mt-2 text-[11px] font-semibold text-cobalt">
                  {successModal.painSavedText}
                </p>
              )}
            </div>

            <div className="mt-5 space-y-3">
              <Button
                ref={shareButtonRef}
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleShareClick}
                className="focus-visible:ring-offset-ice"
              >
                {successModal.primaryCta}
              </Button>

              {showSharePanel && (
                <div
                  data-testid="share-fallback-panel"
                  className="mt-3 space-y-3 rounded-[16px] border border-navy/10 bg-white p-4 text-left shadow-soft"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      aria-label="Your referral link"
                      value={shareUrl}
                      className="h-10 flex-1 rounded-[10px] border border-navy/15 bg-ice px-3 text-xs font-medium text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                    />
                    <Button
                      variant="dark-navy"
                      size="sm"
                      onClick={handleCopyLink}
                      className="h-10 px-4 text-xs"
                    >
                      {copied ? successModal.copiedFeedback : successModal.copyButtonLabel}
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {shareLinks.map((item) => (
                      <a
                        key={item.channel}
                        href={item.href}
                        target={item.channel === "email" ? undefined : "_blank"}
                        rel={item.channel === "email" ? undefined : "noopener noreferrer"}
                        onClick={() => track("share_click", { channel: item.channel })}
                        className="inline-flex h-9 items-center justify-center rounded-pill border border-navy/15 bg-ice/70 px-3 text-xs font-semibold text-navy transition-colors hover:border-cobalt hover:bg-cobalt-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-full items-center justify-center rounded-pill text-sm font-semibold text-navy-muted transition-colors hover:bg-navy/5 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-ice"
              >
                {successModal.secondaryCta}
              </button>
            </div>
          </div>
        </div>
  );
}
