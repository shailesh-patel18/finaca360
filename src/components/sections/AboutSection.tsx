import Image from "next/image";
import Link from "next/link";
import { COPY } from "@/content/copy";
import { SITE_CONFIG } from "@/content/site";
import { Card, Container, Eyebrow, Heading, Reveal, Section, buttonStyles } from "@/components/ui";

export function AboutSection() {
  const { aboutSection } = COPY;

  return (
    <Section
      id="about"
      tone="ice"
      className="scroll-mt-20 border-t border-navy/10 bg-white"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Who We Are & Founder Story */}
          <Reveal className="space-y-6 lg:col-span-6">
            <Eyebrow tone="light">{aboutSection.eyebrow}</Eyebrow>
            <Heading as="h2" tone="light" className="tracking-[-0.025em]">
              {aboutSection.heading}
            </Heading>
            <p className="text-lg font-medium leading-relaxed text-navy">
              {aboutSection.lead}
            </p>
            <div className="space-y-4 text-base leading-relaxed text-navy-muted">
              {aboutSection.storyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Founder Note Card */}
            <div className="rounded-2xl border border-cobalt/20 bg-ice p-5 shadow-xs sm:p-6">
              <p className="text-sm leading-relaxed text-navy sm:text-base">
                {aboutSection.founderCard.note}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-3.5">
                <div className="flex items-center gap-3.5">
                  <Image
                    src={aboutSection.founderCard.avatarSrc}
                    alt={aboutSection.founderCard.avatarAlt}
                    width={64}
                    height={64}
                    className="h-14 w-14 shrink-0 rounded-full object-cover object-top shadow-xs ring-2 ring-cobalt/25"
                  />
                  <div>
                    <p className="text-sm font-bold text-navy">
                      {aboutSection.founderCard.name}
                    </p>
                    <p className="text-xs text-navy-muted">
                      {aboutSection.founderCard.role}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={aboutSection.founderCard.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Shailesh Patel on LinkedIn"
                    className="inline-flex items-center gap-1.5 rounded-pill border border-cobalt/25 bg-white px-3 py-1.5 text-xs font-semibold text-cobalt shadow-2xs transition-colors hover:border-cobalt hover:bg-cobalt-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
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
                    LinkedIn
                  </a>
                  <a
                    href={SITE_CONFIG.contactMailto}
                    className="text-xs font-semibold text-cobalt underline underline-offset-4 hover:text-navy"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/about"
                className={buttonStyles({
                  variant: "secondary-outline",
                  size: "md",
                  className: "focus-visible:ring-offset-white",
                })}
              >
                Read full story &amp; roadmap →
              </Link>
              <a
                href={SITE_CONFIG.contactMailto}
                className="inline-flex min-h-[42px] items-center px-3 text-sm font-semibold text-navy underline decoration-cobalt/50 underline-offset-4 hover:text-cobalt"
              >
                Contact founder ({SITE_CONFIG.contactEmail})
              </a>
            </div>
          </Reveal>

          {/* Right Column: What We Solve + Honest V1 Release Plan */}
          <Reveal delay={0.08} className="space-y-6 lg:col-span-6">
            <Card variant="dark" padding="lg" className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-cobalt-bright">
                  {aboutSection.whatWeSolveTitle}
                </p>
                <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                  {aboutSection.solvedItems.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <p className="text-sm font-bold text-white">{item.title}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-mint">
                  {aboutSection.roadmapTitle}
                </p>
                <div className="mt-3 space-y-3">
                  {aboutSection.roadmapPhases.map((phase) => (
                    <div
                      key={phase.tag}
                      className="rounded-xl border border-cobalt-bright/25 bg-[#0B2054] px-4 py-3"
                    >
                      <p className="text-xs font-bold text-cobalt-bright">{phase.tag}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200">
                        {phase.items}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
