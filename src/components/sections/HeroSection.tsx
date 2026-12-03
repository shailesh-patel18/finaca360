import { COPY } from "@/content/copy";
import { HeroWorkspaceShowcase } from "@/components/three/HeroWorkspaceShowcase";
import {
  Badge,
  Container,
  Heading,
  LiveWaitlistCounter,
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
      {/* Subtle architectural dot-matrix texture (desktop only, pure CSS radial gradient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden opacity-[0.34] md:block"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(6, 41, 182, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col items-center text-center md:col-span-6 md:items-start md:text-left">
            <Badge variant="ice-cobalt" className="gap-2 px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="inline-flex h-2 w-2 rounded-full bg-mint-dark"
              />
              {COPY.hero.badge}
            </Badge>

            <Heading
              as="h1"
              className="mt-5 max-w-[16ch] tracking-[-0.03em] md:max-w-none"
            >
              {COPY.hero.heading}
            </Heading>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-muted sm:text-lg md:text-[19px]">
              {COPY.hero.subheading}
            </p>

            <div className="mt-7 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <HeroWaitlistButton label={COPY.hero.primaryCta} />
              <a
                href="#demo"
                className={buttonStyles({
                  variant: "secondary-outline",
                  size: "lg",
                  className: "w-full sm:w-auto focus-visible:ring-offset-ice",
                })}
              >
                {COPY.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-5 flex flex-col items-center gap-2 md:items-start">
              <LiveWaitlistCounter />
              <p className="mt-1 text-sm font-semibold text-navy">
                {COPY.hero.microcopy}
              </p>
              <p className="text-xs leading-relaxed text-navy-muted">
                {COPY.hero.platformNote}
              </p>
            </div>
          </div>

          {/* Right Live Fintech Workspace Preview */}
          <div className="relative md:col-span-6">
            <HeroWorkspaceShowcase />
          </div>
        </div>
      </Container>
    </Section>
  );
}
