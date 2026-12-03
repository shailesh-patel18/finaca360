import { COPY, type HowItWorksStepCopy } from "@/content/copy";
import { PhoneChassis } from "@/components/three/PhoneChassis";
import { Card, Container, Eyebrow, Heading, Reveal, Section, StatusOrb } from "@/components/ui";
import { HowItWorksLine } from "./HowItWorksLine";

function StepPhoneScreen({ step }: { step: HowItWorksStepCopy }) {
  const { phonePreview } = step;

  if (step.stepNumber === "1") {
    return (
      <div className="flex h-full w-full flex-col justify-between px-2.5 py-2 text-center text-navy">
        <div className="my-auto flex flex-col items-center">
          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl border border-cobalt/20 bg-cobalt-soft text-cobalt">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z" />
            </svg>
          </div>
          <div className="rounded-[12px] border border-navy/10 bg-white p-2.5 shadow-xs">
            <p className="text-[9.5px] font-medium leading-relaxed text-navy">
              {phonePreview.permissionText}
            </p>
          </div>
        </div>
        <div className="mx-auto flex items-center gap-1 text-[8.5px] font-semibold text-navy-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-mint-dark" />
          <span>Read-only access</span>
        </div>
      </div>
    );
  }

  if (step.stepNumber === "2") {
    return (
      <div className="flex h-full w-full flex-col justify-between px-2.5 py-2 text-navy">
        <div className="my-auto space-y-2 text-left">
          <div className="rounded-[12px] border border-navy/10 bg-white px-2.5 py-2 shadow-xs">
            <p className="text-[8.5px] font-medium text-navy-muted">
              {phonePreview.monthlyIncomeLabel}
            </p>
            <p className="text-sm font-extrabold text-navy tabular-nums">
              {phonePreview.monthlyIncomeValue}
            </p>
          </div>

          <div className="flex items-center justify-between rounded-[12px] border border-cobalt/35 bg-white px-2.5 py-2 shadow-xs">
            <div className="flex items-center gap-1 text-[9.5px] font-medium text-navy-muted">
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-[1.5px] animate-pulse bg-cobalt motion-reduce:animate-none"
              />
              <span>{phonePreview.inputPlaceholder}</span>
            </div>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cobalt text-white shadow-xs">
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22l-4-9-9-4 20-7z" />
              </svg>
            </span>
          </div>

          <div className="rounded-[12px] border border-navy/10 bg-white px-2.5 py-2 shadow-xs">
            <p className="text-[8.5px] font-medium text-navy-muted">
              {phonePreview.fixedBillsLabel}
            </p>
            <p className="text-sm font-bold text-navy tabular-nums">
              {phonePreview.fixedBillsValue}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between px-2.5 py-2 text-navy">
      <div className="my-auto space-y-2 text-left">
        <div className="rounded-[12px] border border-navy/10 bg-white px-2.5 py-2 shadow-xs">
          <p className="text-[8.5px] font-medium text-navy-muted">
            {phonePreview.fixedBillsLabel}
          </p>
          <p className="text-sm font-bold text-navy tabular-nums">
            {phonePreview.fixedBillsValue}
          </p>
        </div>

        <div className="flex items-center justify-between rounded-[14px] border border-mint-dark/45 bg-white px-2.5 py-2.5 shadow-soft">
          <div>
            <p className="text-[8.5px] font-medium text-navy-muted">
              {phonePreview.safeToSpendLabel}
            </p>
            <p className="mt-0.5 text-lg font-extrabold text-navy tabular-nums">
              {phonePreview.safeToSpendValue}
            </p>
          </div>
          <StatusOrb status="mint" size="sm" />
        </div>
      </div>

      <div className="flex items-center justify-end gap-1 text-[8.5px] font-medium text-navy-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-mint-dark" />
        <span>{phonePreview.livePreviewLabel}</span>
      </div>
    </div>
  );
}

export function HowItWorksSection() {
  return (
    <Section id="how-it-works" tone="ice" className="scroll-mt-20">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="light">{COPY.howItWorks.eyebrow}</Eyebrow>
          <Heading as="h2" tone="light" className="mt-3 tracking-[-0.025em]">
            {COPY.howItWorks.heading}
          </Heading>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-navy-muted">
            {COPY.howItWorks.subheading}
          </p>
        </Reveal>

        {/* 5-Stage Lifecycle Strip */}
        <Reveal delay={0.05} className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {COPY.howItWorks.fiveStages.map((item) => (
            <div
              key={item.stage}
              className="rounded-2xl border border-navy/10 bg-white p-4 text-left shadow-xs"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-cobalt-soft text-[11px] font-bold text-cobalt tabular-nums">
                {item.num}
              </span>
              <p className="mt-2.5 text-sm font-bold text-navy">{item.stage}</p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-navy-muted">
                <span className="font-semibold text-navy">You:</span> {item.creator}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-navy-muted">
                <span className="font-semibold text-cobalt">Client:</span> {item.client}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Desktop horizontal Playfair numerals & animated dotted cobalt line */}
        <HowItWorksLine
          stepNumbers={COPY.howItWorks.steps.map((step) => step.stepNumber)}
        />

        {/* Step Cards */}
        <div className="mt-8 grid gap-6 lg:mt-6 lg:grid-cols-3 lg:gap-8">
          {COPY.howItWorks.steps.map((step, index) => (
            <div key={step.stepNumber} className="relative flex flex-col items-center">
              {/* Mobile numeral + vertical dotted connector */}
              <div className="mb-3 flex flex-col items-center lg:hidden">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="mb-2 h-6 border-l-[3px] border-dotted border-cobalt/45"
                  />
                )}
                <span className="font-serif text-4xl font-normal leading-none text-cobalt tabular-nums">
                  {step.stepNumber}
                </span>
              </div>

              <Reveal delay={index * 0.1} className="w-full">
                <Card
                  variant="light"
                  padding="md"
                  className="group flex h-full flex-col items-center border-navy/10 bg-white text-center shadow-[0_14px_40px_-14px_rgba(11,27,58,0.10)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_-16px_rgba(11,27,58,0.16)]"
                >
                  {/* CSS 3D Tilted Hardware Phone Mockup */}
                  <div className="w-full py-2 [perspective:1000px]">
                    <div className="mx-auto w-fit transition-transform duration-300 [transform-style:preserve-3d] [transform:rotateY(-8deg)_rotateX(3deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)_translateY(-6px)] motion-reduce:[transform:none] motion-reduce:group-hover:[transform:none]">
                      <PhoneChassis
                        theme="light"
                        size="compact"
                        hideSideButtons
                        className="h-[296px] w-[166px]"
                      >
                        <StepPhoneScreen step={step} />
                      </PhoneChassis>
                    </div>
                  </div>

                  <Heading as="h3" size="h4" tone="light" className="mt-5 text-xl font-bold">
                    {step.title}
                  </Heading>
                  <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-navy-muted">
                    {step.caption}
                  </p>
                </Card>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
