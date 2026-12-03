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
              1. Pre-launch waitlist &amp; early-access offer
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              Joining the waitlist reserves your interest in early access to{" "}
              {SITE_CONFIG.name} and qualifies you for our pre-launch offer of 3
              months of Finaca360 Pro free when early access opens for your region.
            </p>
            <p className="text-base leading-relaxed text-navy-muted">
              Waitlist signup does not charge you anything or require payment
              details, and early access will roll out in waves.
            </p>
          </Card>

          <Card variant="light" padding="lg" className="space-y-3">
            <h2 className="text-xl font-bold text-navy">
              2. Informational guidance only
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              {SITE_CONFIG.name} is a cashflow and invoice-reminder tool designed to
              help freelancers and small teams get paid faster and track what is safe
              to pay themselves. Nothing on this website or within Finaca360 constitutes
              certified accounting, tax filing, investment, or legal advice.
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
