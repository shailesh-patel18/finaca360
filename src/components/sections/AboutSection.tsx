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
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cobalt text-sm font-extrabold text-white">
                    SP
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy">
                      {aboutSection.founderCard.name}
                    </p>
                    <p className="text-xs text-navy-muted">
                      {aboutSection.founderCard.role}
                    </p>
                  </div>
                </div>
                <a
                  href={SITE_CONFIG.contactMailto}
                  className="text-xs font-semibold text-cobalt underline underline-offset-4 hover:text-navy"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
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
