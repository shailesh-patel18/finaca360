import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Card, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Pre-launch privacy policy for the Finaca360 Android early-access waitlist and client deal link preview.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <Section tone="ice" className="py-12 md:py-20">
      <Container className="max-w-3xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Eyebrow tone="light" variant="pill">
              Privacy Policy
            </Eyebrow>
            <Badge variant="ice-cobalt">This is a pre-launch policy</Badge>
          </div>
          <Heading as="h1" tone="light">
            Zero bank logins. Zero money touched.
          </Heading>
          <p className="text-sm font-medium text-navy-muted">
            Effective date: December 1, 2026
          </p>
          <p className="text-base leading-relaxed text-navy-muted sm:text-lg">
            Finaca360 is built around a simple rule: freelancers should control their own
            payments and deliverables without connecting bank APIs or sharing financial logins.
            This policy explains how we handle waitlist emails today and how the Android app
            handles client links when launched.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          <Card variant="light" padding="lg" className="space-y-3">
            <h2 className="text-xl font-bold text-navy">
              1. What we collect on this waitlist website
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              When you join the Finaca360 waitlist, we collect only the{" "}
              <strong className="font-semibold text-navy">email address</strong>{" "}
              you enter, along with optional referral and campaign parameters (such
              as referral codes or UTM tags), browser language, and basic device
              category (mobile or desktop).
            </p>
            <p className="text-base leading-relaxed text-navy-muted">
              We also measure basic, anonymous, cookie-free page analytics (such as
              page visits and button clicks) without tracking individuals across the
              web.
            </p>
          </Card>

          <Card variant="light" padding="lg" className="space-y-3">
            <h2 className="text-xl font-bold text-navy">
              2. How we use your waitlist email
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              We use your email address solely to notify you about Finaca360&apos;s
              launch, early-access invitations, and your early-member offer (3
              months of Pro free at launch).
            </p>
            <p className="text-base leading-relaxed text-navy-muted">
              We never sell your email address, rent our list, run third-party
              advertisements, or share your email with marketers.
            </p>
          </Card>

          <Card variant="light" padding="lg" className="space-y-3">
            <h2 className="text-xl font-bold text-navy">
              3. How Finaca360 handles deal links &amp; deliverables
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              When Finaca360 launches on Android alongside browser client links, it requires{" "}
              <strong className="font-semibold text-navy">zero bank account connections</strong>.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-navy-muted">
              <li>
                Finaca360 never connects to Open Banking APIs, never holds client money,
                and routes directly to your own Stripe, PayPal, Wise, Razorpay, or UPI link.
              </li>
              <li>
                Locked final deliverable URLs stay protected server-side until you
                confirm payment inside the Android app.
              </li>
              <li>
                We never sell user emails or project records to brokers, ad networks, or
                third parties. You can delete your records anytime.
              </li>
            </ul>
          </Card>

          <Card variant="light" padding="lg" className="space-y-3">
            <h2 className="text-xl font-bold text-navy">
              4. Opt out, unsubscribe, or delete anytime
            </h2>
            <p className="text-base leading-relaxed text-navy-muted">
              Every waitlist email we send includes a one-click unsubscribe link.
              You can also ask us to delete your email from the waitlist at any
              time by emailing{" "}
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
              href="/terms"
              className="font-medium text-navy hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
            >
              Terms of Use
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
