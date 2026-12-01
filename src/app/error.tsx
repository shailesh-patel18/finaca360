"use client";

import * as React from "react";
import Link from "next/link";
import { Button, Card, Container, Eyebrow, Heading, Section, StatusOrb, buttonStyles } from "@/components/ui";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    // Log minimal non-PII diagnostic digest in development only
    if (process.env.NODE_ENV !== "production" && error?.message) {
      console.error("Route boundary error:", error.message);
    }
  }, [error]);

  return (
    <Section tone="ice" className="py-16 md:py-24">
      <Container className="flex justify-center">
        <Card variant="light" padding="lg" className="max-w-xl text-center">
          <div className="mx-auto mb-5 flex justify-center">
            <StatusOrb status="coral" size="md" />
          </div>
          <Eyebrow tone="light" variant="pill">
            Something paused
          </Eyebrow>
          <Heading as="h1" tone="light" className="mt-4 text-3xl sm:text-4xl">
            We hit a small bump loading this view.
          </Heading>
          <p className="mt-4 text-base leading-relaxed text-navy-muted">
            Nothing was lost. Try refreshing this section or return to the Finaca
            homepage.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={reset}
              className="focus-visible:ring-offset-white"
            >
              Try again
            </Button>
            <Link
              href="/"
              className={buttonStyles({
                variant: "secondary-outline",
                size: "lg",
                className: "focus-visible:ring-offset-white",
              })}
            >
              Back to home
            </Link>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
