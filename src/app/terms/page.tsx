import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Pre-launch terms of use for the Finaca360 waitlist website and early-access offers.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <Section tone="ice" className="py-12 md:py-20">
      <Container className="max-w-3xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow tone="light" variant="pill">
              Terms of Use
            </Eyebrow>
            <Badge variant="ice-cobalt">This is a pre-launch policy</Badge>
          </div>
          <Heading as="h1" tone="light">
            Simple, clear terms.
          </Heading>
          <p className="text-sm font-medium text-navy-muted">
            Effective date: December 1, 2026
          </p>
          <p className="text-base leading-relaxed text-navy-muted sm:text-lg">
            These pre-launch terms apply to visiting this website and joining the{" "}
            {SITE_CONFIG.name} early-access waitlist. Updated full product terms will
            be provided when {SITE_CONFIG.name} launches across web, iOS, and Android.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          <Card variant="light" padding="lg" className="space-y-3">
            <h2 className="text-xl font-bold text-navy">
              1. Early-access waitlist &amp; founding offer
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              Joining the waitlist reserves your early-access request for the{" "}
              {SITE_CONFIG.name} Android app (planned for launch build once 1,000
              early-access requests are reached) and qualifies founding members for 3
              months of Pro free.
            </p>
            <p className="text-base leading-relaxed text-navy-muted">
              Waitlist signup is completely free, requires no payment card, and you can
              remove your email anytime.
            </p>
          </Card>

          <Card variant="light" padding="lg" className="space-y-3">
            <h2 className="text-xl font-bold text-navy">
              2. Scope &amp; workflow guidance
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              {SITE_CONFIG.name} helps freelancers create fast project links, track real
              client views, route to their own payment URLs, and gate final deliverables
              until payment is confirmed. Scope confirmations do not constitute formal legal
              contracts, tax calculation, or payment processing services.
            </p>
          </Card>

          <Card variant="light" padding="lg" className="space-y-3">
            <h2 className="text-xl font-bold text-navy">
              3. Acceptable use &amp; intellectual property
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              Please use this website respectfully and do not submit automated spam,
              scrape endpoints, or attempt to disrupt waitlist signup availability.
              All {SITE_CONFIG.name} trademarks, visual designs, and copy remain the
              property of {SITE_CONFIG.name}.
            </p>
          </Card>

          <Card variant="light" padding="lg" className="space-y-3">
            <h2 className="text-xl font-bold text-navy">
              4. Opting out &amp; questions
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              You can unsubscribe or request deletion of your waitlist record
              anytime by contacting{" "}
              <a
                href={SITE_CONFIG.contactMailto}
                className="font-semibold text-cobalt underline decoration-cobalt/50 underline-offset-4 hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-6 text-sm text-navy-muted">
          <Link
            href="/"
            className="font-semibold text-navy underline decoration-cobalt underline-offset-4 hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            ← Back to Finaca360 home
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="font-medium text-navy hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              Privacy Policy
            </Link>
            <Link
              href="/about"
              className="font-medium text-navy hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              About Finaca360
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
