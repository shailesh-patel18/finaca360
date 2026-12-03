"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/content/site";
import { useWaitlist } from "@/components/modals/WaitlistProvider";
import { Button, Container, Logo } from "@/components/ui";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const MobileMenu = dynamic(
  () => import("./MobileMenu").then((mod) => mod.MobileMenu),
  { ssr: false }
);

const SECTION_IDS = ["how-it-works", "features", "privacy", "pricing", "faq"] as const;

export function Header() {
  const pathname = usePathname();
  const { openWaitlist } = useWaitlist();
  const [scrolled, setScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [hasMountedMenu, setHasMountedMenu] = React.useState(false);
  const hamburgerRef = React.useRef<HTMLButtonElement | null>(null);

  // Track sticky blur state after 16px scroll
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section on home page
  React.useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavSelect = React.useCallback(
    (href: string, event?: React.MouseEvent<HTMLAnchorElement>) => {
      if (pathname !== "/") return;

      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const targetId = href.slice(hashIndex + 1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      event?.preventDefault();
      setActiveSection(targetId);

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.replaceState(null, "", `#${targetId}`);
    },
    [pathname]
  );

  return (
    <>
      <header
        data-scrolled={scrolled ? "true" : "false"}
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-200",
          scrolled
            ? "border-b border-navy/10 bg-white/90 shadow-[0_2px_16px_rgba(6,19,51,0.05)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <Container className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Finaca360 home"
            className="rounded-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-ice"
          >
            <Logo size="md" tone="light" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 lg:flex">
            {SITE_CONFIG.navLinks.map((link) => {
              const sectionId = link.href.replace("/#", "");
              const isActive = activeSection === sectionId;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleNavSelect(link.href, event)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-4 focus-visible:ring-offset-ice",
                    isActive ? "font-semibold text-cobalt" : "text-navy-muted hover:text-cobalt"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cobalt"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex">
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                track("cta_click", { location: "header" });
                openWaitlist("header");
              }}
              className="focus-visible:ring-offset-ice"
            >
              {SITE_CONFIG.headerCta}
            </Button>
          </div>

          {/* Mobile Hamburger (<1024px) */}
          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => {
              setHasMountedMenu(true);
              setMobileMenuOpen(true);
            }}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-pill text-navy transition-colors hover:bg-cobalt-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-ice lg:hidden"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </Container>
      </header>

      {hasMountedMenu && (
        <MobileMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          activeSection={activeSection}
          onSelectLink={(href) => handleNavSelect(href)}
          onOpenWaitlist={() => {
            track("cta_click", { location: "mobile-menu" });
            openWaitlist("mobile-menu");
          }}
          returnFocusRef={hamburgerRef}
        />
      )}
    </>
  );
}
