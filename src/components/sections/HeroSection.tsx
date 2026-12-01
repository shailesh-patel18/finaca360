import { COPY } from "@/content/copy";
import { HeroPhoneStage } from "@/components/three";
import {
  Badge,
  Container,
  Heading,
  Section,
  buttonStyles,
} from "@/components/ui";
import { HeroWaitlistButton } from "./HeroWaitlistButton";

export function HeroSection() {
  return (
    <Section
      id="hero"
      tone="ice"
      padding="compact"
      className="relative scroll-mt-20 overflow-x-clip pt-8 pb-16 md:pt-14 md:pb-24"
    >
      {/* Subtle 2026 architectural dot-matrix texture (desktop only, pure CSS radial gradient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden opacity-[0.36] md:block"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(6, 41, 182, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Copy Column (LCP = H1 renders immediately in SSR) */}
          <div className="flex flex-col items-center text-center md:col-span-6 md:items-start md:text-left">
            <Badge
              variant="ice-cobalt"
              className="gap-2 px-3.5 py-1.5"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-2 w-2 rounded-full bg-mint-dark"
              />
              {COPY.hero.badge}
            </Badge>

            <Heading
              as="h1"
              className="mt-5 max-w-[14ch] tracking-[-0.03em] md:max-w-none"
            >
              {COPY.hero.heading}
            </Heading>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-navy-muted sm:text-lg md:text-xl">
              {COPY.hero.subheading}
            </p>

            <div className="mt-7 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <HeroWaitlistButton label={COPY.hero.primaryCta} />
              <a
                href="#how-it-works"
                className={buttonStyles({
                  variant: "secondary-outline",
                  size: "lg",
                  className: "w-full sm:w-auto focus-visible:ring-offset-ice",
                })}
              >
                {COPY.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-5 flex flex-col items-center gap-1.5 md:items-start">
              <p className="text-sm font-medium text-navy">
                {COPY.hero.microcopy}
              </p>
              <p className="text-xs leading-relaxed text-navy-subtle">
                {COPY.hero.platformNote}
              </p>
            </div>
          </div>

          {/* Right 3D / Fallback Phone Stage */}
          <div className="relative md:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full md:h-[440px] md:w-[440px]"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(6,41,182,0.16) 0%, rgba(168,230,207,0.12) 48%, transparent 72%)",
              }}
            />
            <HeroPhoneStage />
          </div>
        </div>
      </Container>
    </Section>
  );
}
