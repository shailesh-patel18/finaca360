import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container, Eyebrow, Heading, Section, buttonStyles } from "@/components/ui";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why we built Finaca — a calm, privacy-first automatic spending tracker coming soon to iOS and Android.",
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
            Calm clarity, without giving up your privacy.
          </Heading>
          <p className="text-lg font-medium text-navy-muted">
            {SITE_CONFIG.tagline}
          </p>
        </div>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-navy-muted sm:text-lg">
          <p>
            Most money apps get abandoned within two weeks. Typing every coffee or
            auto ride feels like a second job, endless pie charts offer lots of
            data with zero actual answers, and constant credit-card upsells turn
            everyday budgeting into noisy clutter.
          </p>
          <p>
            We are building Finaca to answer one daily question calmly:{" "}
            <strong className="font-semibold text-navy">
              What&apos;s safe to spend today?
            </strong>{" "}
            On Android, Finaca captures bank and card payment alerts automatically; on
            iOS, you can import statements or log expenses in seconds by voice or
            text. Smart categories, gentle warnings before you overspend, and
            plain-language insights keep everything effortless.
          </p>
          <p>
            Privacy is not an afterthought — it is the architecture. Your spending
            is processed on your phone, we never read OTPs or personal chats, there
            are zero ads and your data is never sold, and you can export or delete
            everything whenever you want.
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
