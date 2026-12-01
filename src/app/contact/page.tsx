import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container, Eyebrow, Heading, Section, buttonStyles } from "@/components/ui";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE_CONFIG.name} via email for waitlist support, privacy questions, or data deletion requests.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <Section tone="ice" className="py-12 md:py-20">
      <Container className="max-w-2xl">
        <Card variant="light" padding="lg" className="space-y-5">
          <Eyebrow tone="light" variant="pill">
            Contact
          </Eyebrow>
          <Heading as="h1" tone="light" className="text-3xl sm:text-4xl">
            Get in touch with {SITE_CONFIG.name}
          </Heading>
          <p className="text-base leading-relaxed text-navy-muted">
            Have a question about early access, device privacy, or removing your
            email from the waitlist? Write directly to our team anytime.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={SITE_CONFIG.contactMailto}
              className={buttonStyles({
                variant: "primary",
                size: "lg",
                className: "focus-visible:ring-offset-white",
              })}
            >
              Email {SITE_CONFIG.contactEmail}
            </a>
            <Link
              href="/about"
              className={buttonStyles({
                variant: "secondary-outline",
                size: "lg",
                className: "focus-visible:ring-offset-white",
              })}
            >
              About {SITE_CONFIG.name}
            </Link>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
