import { COPY } from "@/content/copy";
import { Container, Heading, LiveWaitlistCounter, Logo, Reveal, Section, StatusOrb } from "@/components/ui";
import { FinalCtaForm } from "./FinalCtaForm";

export function FinalCtaSection() {
  const { finalCta } = COPY;

  return (
    <Section
      id="join"
      tone="navy"
      padding="compact"
      className="scroll-mt-20 relative overflow-hidden pt-20 pb-0 md:pt-24"
    >
      {/* Bottom-right vibrant cobalt & sky glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 h-[380px] w-[380px] rounded-full opacity-90 sm:h-[460px] sm:w-[460px]"
        style={{
          background:
            "radial-gradient(circle, rgba(30,78,232,0.42) 0%, rgba(122,162,255,0.14) 45%, transparent 72%)",
        }}
      />

      <Container className="relative z-10 flex flex-col items-center text-center">
        <Reveal className="flex w-full max-w-2xl flex-col items-center">
          {/* Centered glowing official Cobalt Finaca app icon */}
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cobalt shadow-cobalt-glow ring-1 ring-white/25">
            <Logo iconOnly tone="light" size="md" />
          </div>

          <Heading
            as="h2"
            tone="dark"
            className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold tracking-[-0.03em]"
          >
            {finalCta.heading}
          </Heading>

          <p className="mt-4 max-w-xl text-base text-slate-200 sm:text-lg">
            {finalCta.subheading}
          </p>

          <div className="mt-8 w-full">
            <FinalCtaForm />
          </div>

          <LiveWaitlistCounter tone="dark" className="mt-5" />
          <p className="mt-3 text-xs text-slate-300">{finalCta.microcopy}</p>
        </Reveal>

        {/* Peeking 2026 brushed-titanium phone at bottom center */}
        <div
          aria-hidden="true"
          className="mt-12 w-full max-w-[280px] [perspective:900px]"
        >
          <div
            className="rounded-t-[40px] p-[6px] pb-0 shadow-[0_-12px_48px_rgba(3,10,28,0.5)] transition-transform duration-300 [transform:rotateX(6deg)] hover:[transform:rotateX(0deg)] motion-reduce:[transform:none]"
            style={{
              backgroundImage:
                "linear-gradient(145deg, #434E68 0%, #15213B 35%, #081022 100%)",
            }}
          >
            <div className="rounded-t-[34px] bg-ice p-4 pb-6 text-left text-navy ring-1 ring-black/60">
              {/* iOS Status Bar & Dynamic Island */}
              <div className="mb-4 flex items-center justify-between px-1">
                <span className="text-[10px] font-semibold text-navy/85 tabular-nums">9:41</span>
                <div className="flex h-3.5 w-16 items-center justify-end rounded-full bg-[#050914] px-1.5">
                  <span className="h-[5px] w-[5px] rounded-full bg-[#15254B]" />
                </div>
                <span className="flex h-[7px] w-[13px] items-center rounded-[2px] border border-navy/70 p-[1px]">
                  <span className="h-full w-[8px] rounded-[1px] bg-navy" />
                </span>
              </div>

              <div className="space-y-3">
                <div className="rounded-[14px] border border-navy/10 bg-white px-4 py-3 shadow-xs">
                  <p className="text-[11px] font-medium text-navy-muted">
                    {finalCta.phonePreview.monthlyIncomeLabel}
                  </p>
                  <p className="mt-0.5 text-xl font-extrabold text-navy tabular-nums">
                    {finalCta.phonePreview.monthlyIncomeValue}
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-[14px] border border-navy/10 bg-white px-4 py-3 shadow-xs">
                  <div>
                    <p className="text-[11px] font-medium text-navy-muted">
                      {finalCta.phonePreview.safeToSpendLabel}
                    </p>
                    <p className="mt-0.5 text-xl font-extrabold text-navy tabular-nums">
                      {finalCta.phonePreview.safeToSpendValue}
                    </p>
                  </div>
                  <StatusOrb status="mint" size="sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
