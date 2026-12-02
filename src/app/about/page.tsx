import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container, Eyebrow, Heading, Section, buttonStyles } from "@/components/ui";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why we built Finaca — helping freelancers and small businesses get paid faster, separate work from personal money, and know their true profit.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <Section tone="ice" className="py-12 md:py-20">
      <Container className="max-w-3xl">
        <div className="space-y-4">
          <Eyebrow tone="light" variant="pill">
            About Finaca
          </Eyebrow>
          <Heading as="h1" tone="light">
            Get paid faster. Know what&apos;s safe to keep.
          </Heading>
          <p className="text-lg font-medium text-navy-muted">
            {SITE_CONFIG.tagline}
          </p>
        </div>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-navy-muted sm:text-lg">
          <p>
            Running a freelance business or small team shouldn&apos;t feel like fighting spreadsheets.
            Chasing overdue client invoices feels awkward, mixing personal and work cards hides
            whether you actually made money, and accounting tools feel built for CPAs—not busy owners.
          </p>
          <p>
            We are building Finaca to answer one everyday question cleanly:{" "}
            <strong className="font-semibold text-navy">
              What&apos;s safe to pay myself today?
            </strong>{" "}
            Finaca sends polite automatic reminders on overdue bills, separates work from personal
            spending in one tap, flags hidden card and currency fees, and reserves upcoming taxes
            and bills before showing your true take-home number.
          </p>
          <p>
            Trust comes first: connections are strictly read-only, we never store banking passwords
            or move money, there are zero ads or lender upsells, and you can export or delete your
            records anytime.
          </p>
        </div>

        <Card id="contact" variant="light" padding="lg" className="mt-12 space-y-4">
          <Eyebrow tone="light">Contact</Eyebrow>
          <h2 className="text-2xl font-bold text-navy">
            Questions, feedback, or privacy requests
          </h2>
          <p className="text-base leading-relaxed text-navy-muted">
            We read every note personally. Reach us anytime by email or join the
            waitlist for early access on iOS and Android.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={SITE_CONFIG.contactMailto}
              className={buttonStyles({
                variant: "primary",
                size: "md",
                className: "focus-visible:ring-offset-ice",
              })}
            >
              Email {SITE_CONFIG.contactEmail}
            </a>
            <Link
              href="/#join"
              className={buttonStyles({
                variant: "secondary-outline",
                size: "md",
                className: "focus-visible:ring-offset-ice",
              })}
            >
              Join the waitlist
            </Link>
          </div>
        </Card>

        <div className="mt-10 border-t border-navy/10 pt-6 text-sm text-navy-muted">
          <Link
            href="/"
            className="font-semibold text-navy underline decoration-cobalt underline-offset-4 hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            ← Back to Finaca home
          </Link>
        </div>
      </Container>
    </Section>
  );
}
