import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container, Eyebrow, Heading, Section, StatusOrb, buttonStyles } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return (
    <Section tone="ice" className="py-16 md:py-24">
      <Container className="flex justify-center">
        <Card variant="light" padding="lg" className="max-w-xl text-center">
          <div className="mx-auto mb-5 flex justify-center">
            <StatusOrb status="amber" size="md" />
          </div>
          <Eyebrow tone="light" variant="pill">
            404 • Page not found
          </Eyebrow>
          <Heading as="h1" tone="light" className="mt-4 text-3xl sm:text-4xl">
            This page took a wrong turn.
          </Heading>
          <p className="mt-4 text-base leading-relaxed text-navy-muted">
            The link may be outdated, or the page has moved. Your money clarity is
            still just one click away.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className={buttonStyles({
                variant: "primary",
                size: "lg",
                className: "focus-visible:ring-offset-white",
              })}
            >
              Back to home
            </Link>
            <Link
              href="/#join"
              className={buttonStyles({
                variant: "secondary-outline",
                size: "lg",
                className: "focus-visible:ring-offset-white",
              })}
            >
              Join the waitlist
            </Link>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
