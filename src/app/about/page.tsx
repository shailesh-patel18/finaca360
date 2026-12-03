import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Card, Container, Eyebrow, Heading, Section, buttonStyles } from "@/components/ui";
import { COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "About Finaca360 — Who We Are & What We Solve",
  description:
    "Meet the builder behind Finaca360 and see how we help freelancers and small businesses chase overdue invoices, separate work from personal money, and protect profit.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const { aboutSection } = COPY;

  return (
    <Section tone="ice" className="py-12 md:py-20">
      <Container className="max-w-4xl">
        <div className="space-y-4">
          <Eyebrow tone="light" variant="pill">
            {aboutSection.eyebrow}
          </Eyebrow>
          <Heading as="h1" tone="light">
            {aboutSection.heading}
          </Heading>
          <p className="text-lg font-medium text-navy-muted">
            {SITE_CONFIG.tagline}
          </p>
        </div>

        <div className="mt-10 space-y-6 text-base leading-relaxed text-navy-muted sm:text-lg">
          <p className="font-medium text-navy">{aboutSection.lead}</p>
          {aboutSection.storyParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
          <p>
            Unlike traditional finance apps funded by high-interest credit offers or lending ads,
            Finaca360 runs on a clean subscription model (<strong className="text-navy">$0 Starter</strong>{" "}
            and <strong className="text-navy">$29/month Pro</strong>)—meaning our only job is helping
            you collect what you earned and avoid costly surprises.
          </p>
        </div>

        {/* Founder Card */}
        <Card variant="light" padding="lg" className="mt-10 space-y-4 border-cobalt/20 bg-white">
          <p className="text-base leading-relaxed text-navy sm:text-lg">
            {aboutSection.founderCard.note}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-4">
            <div className="flex items-center gap-3.5">
              <Image
                src={aboutSection.founderCard.avatarSrc}
                alt={aboutSection.founderCard.avatarAlt}
                width={72}
                height={72}
                className="h-16 w-16 shrink-0 rounded-full object-cover object-top shadow-xs ring-2 ring-cobalt/25"
              />
              <div>
                <p className="text-sm font-bold text-navy">{aboutSection.founderCard.name}</p>
                <p className="text-xs text-navy-muted">{aboutSection.founderCard.role}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={aboutSection.founderCard.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-pill border border-cobalt/25 bg-ice px-3.5 py-1.5 text-xs font-semibold text-cobalt transition-colors hover:border-cobalt hover:bg-cobalt-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
              >
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                LinkedIn profile
              </a>
              <a
                href={SITE_CONFIG.contactMailto}
                className="text-sm font-semibold text-cobalt underline underline-offset-4 hover:text-navy"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </div>
        </Card>

        {/* What We Solve + Roadmap */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Card variant="dark" padding="lg" className="space-y-4">
            <Eyebrow tone="dark">{aboutSection.whatWeSolveTitle}</Eyebrow>
            <ul className="space-y-3 text-sm text-slate-200">
              {aboutSection.solvedItems.map((item) => (
                <li key={item.title} className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                  <p className="font-bold text-white">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                </li>
              ))}
            </ul>
          </Card>

          <Card variant="light" padding="lg" className="space-y-4 bg-white">
            <Eyebrow tone="light">{aboutSection.roadmapTitle}</Eyebrow>
            <div className="space-y-3">
              {aboutSection.roadmapPhases.map((phase) => (
                <div
                  key={phase.tag}
                  className="rounded-xl border border-navy/10 bg-ice p-4"
                >
                  <p className="text-xs font-bold text-cobalt">{phase.tag}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-muted">
                    {phase.items}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-mint-dark/30 bg-mint-light/30 p-4 text-xs leading-relaxed text-navy">
              <strong>Read-only promise:</strong> Finaca360 never holds your funds, stores bank
              passwords, or sells your business records. Export or delete everything anytime.
            </div>
          </Card>
        </div>

        <Card id="contact" variant="light" padding="lg" className="mt-10 space-y-4 bg-white">
          <Eyebrow tone="light">Direct Contact</Eyebrow>
          <h2 className="text-2xl font-bold text-navy">
            Questions, feedback, or early-access partnerships
          </h2>
          <p className="text-base leading-relaxed text-navy-muted">
            We read every note personally. Email us directly anytime or join the waitlist for
            3 months of Pro free at launch.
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
              href="/#demo"
              className={buttonStyles({
                variant: "secondary-outline",
                size: "md",
                className: "focus-visible:ring-offset-ice",
              })}
            >
              Try live demo
            </Link>
          </div>
        </Card>

        <div className="mt-10 border-t border-navy/10 pt-6 text-sm text-navy-muted">
          <Link
            href="/"
            className="font-semibold text-navy underline decoration-cobalt underline-offset-4 hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            ← Back to Finaca360 home
          </Link>
        </div>
      </Container>
    </Section>
  );
}
