"use client";

import * as React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { Button, Logo } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string | null;
  onSelectLink: (href: string) => void;
  onOpenWaitlist: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({
  isOpen,
  onClose,
  activeSection,
  onSelectLink,
  onOpenWaitlist,
  returnFocusRef,
}: MobileMenuProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = React.useRef(false);
  const suppressReturnFocusRef = React.useRef(false);

  // Lock body scroll & manage focus return
  React.useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      suppressReturnFocusRef.current = false;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 20);

      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = previousOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      if (!suppressReturnFocusRef.current) {
        returnFocusRef.current?.focus();
      }
      suppressReturnFocusRef.current = false;
    }
    return undefined;
  }, [isOpen, returnFocusRef]);

  // Escape key & focus trap
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !containerRef.current) return;

      const focusables = Array.from(
        containerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;

      if (event.shiftKey) {
        if (
          document.activeElement === first ||
          !containerRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !containerRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      id="mobile-nav-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="finaca-anim-slide-down fixed inset-0 z-50 flex flex-col justify-between bg-navy px-6 py-6 text-white lg:hidden"
    >
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => {
                suppressReturnFocusRef.current = true;
                onClose();
              }}
              aria-label="Finaca360 home"
              className="rounded-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-bright focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <Logo size="md" tone="dark" />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-pill text-white transition-colors hover:bg-white/10 hover:text-cobalt-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-bright focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <svg
                width="24"
                height="24"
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
          </div>

          {/* Serif Navigation Links */}
          <nav aria-label="Mobile navigation links" className="my-auto py-8">
            <ul className="flex flex-col gap-5">
              {SITE_CONFIG.navLinks.map((link) => {
                const sectionId = link.href.replace("/#", "");
                const isActive = activeSection === sectionId;

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={(event) => {
                        suppressReturnFocusRef.current = true;
                        if (window.location.pathname === "/") {
                          event.preventDefault();
                        }
                        onClose();
                        window.setTimeout(() => onSelectLink(link.href), 50);
                      }}
                      className={cn(
                        "inline-block font-serif text-[2rem] leading-tight tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-bright focus-visible:ring-offset-4 focus-visible:ring-offset-navy sm:text-4xl",
                        isActive ? "text-cobalt-bright" : "text-white hover:text-cobalt-bright"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Bottom Full-Width Cobalt CTA */}
          <div className="pb-2">
            <Button
              variant="primary"
              tone="dark"
              size="lg"
              fullWidth
              onClick={() => {
                suppressReturnFocusRef.current = true;
                onClose();
                window.setTimeout(() => onOpenWaitlist(), 60);
              }}
              className="focus-visible:ring-offset-navy"
            >
              {SITE_CONFIG.headerCta}
            </Button>
          </div>
        </div>
  );
}
