"use client";

import * as React from "react";
import { COPY } from "@/content/copy";
import { useWaitlist } from "@/components/modals/WaitlistProvider";
import { Badge, Button, Container, Heading, Reveal, Section } from "@/components/ui";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type BillingCycle = "monthly" | "yearly";

export function PricingSection() {
  const { openWaitlist } = useWaitlist();
  const [billing, setBilling] = React.useState<BillingCycle>("monthly");
  const { pricing } = COPY;

  const handleBillingChange = (next: BillingCycle) => {
    setBilling(next);
    track("pricing_toggle", { billing: next });
  };

  return (
    <Section id="pricing" tone="ice" className="scroll-mt-20">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Heading as="h2" tone="light">
            {pricing.heading}
          </Heading>

          {/* Monthly / Yearly Billing Toggle */}
          <div className="mt-7 flex justify-center">
            <div
              role="group"
              aria-label={pricing.billingToggle.ariaLabel}
              className="inline-flex items-center rounded-pill border border-navy/15 bg-white p-1 shadow-soft"
            >
              <button
                type="button"
                aria-pressed={billing === "monthly"}
                onClick={() => handleBillingChange("monthly")}
                className={cn(
                  "rounded-pill px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2",
                  billing === "monthly"
                    ? "bg-cobalt text-white"
                    : "text-navy-muted hover:text-navy"
                )}
              >
                {pricing.billingToggle.monthlyLabel}
              </button>
              <button
                type="button"
                aria-pressed={billing === "yearly"}
                onClick={() => handleBillingChange("yearly")}
                className={cn(
                  "inline-flex items-center gap-2 rounded-pill px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2",
                  billing === "yearly"
                    ? "bg-cobalt text-white"
                    : "text-navy-muted hover:text-navy"
                )}
              >
                <span>{pricing.billingToggle.yearlyLabel}</span>
                <span
                  className={cn(
                    "rounded-pill px-2 py-0.5 text-[11px] font-bold",
                    billing === "yearly"
                      ? "bg-white text-cobalt"
                      : "bg-cobalt-soft text-cobalt"
                  )}
                >
                  {pricing.billingToggle.saveTag}
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Free & Plus Cards */}
        <div className="mx-auto mt-12 grid max-w-4xl items-stretch gap-8 md:grid-cols-2">
          {pricing.plans.map((plan, index) => {
            const isPlus = plan.highlighted;
            const activePrice =
              isPlus && billing === "yearly" && plan.yearlyPriceLabel
                ? plan.yearlyPriceLabel
                : plan.priceLabel;
            const activePeriod =
              isPlus && billing === "yearly"
                ? plan.yearlyPeriodLabel
                : plan.periodLabel;
            const activeSubNote =
              isPlus && billing === "yearly"
                ? plan.yearlySavingsBadge
                : plan.yearlyNote;

            return (
              <Reveal key={plan.id} delay={index * 0.1} className="flex">
                <div
                  data-testid={`pricing-card-${plan.id}`}
                  className={cn(
                    "relative flex w-full flex-col justify-between rounded-card p-8 transition-all duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0",
                    isPlus
                      ? "border border-cobalt-bright/65 bg-navy text-white shadow-[0_24px_54px_-16px_rgba(6,19,51,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]"
                      : "border border-navy/10 bg-white text-navy shadow-card hover:shadow-[0_18px_42px_-16px_rgba(6,19,51,0.14)]"
                  )}
                >
                  {plan.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <Badge variant="cobalt-solid">{plan.badge}</Badge>
                    </div>
                  )}

                  <div>
                    <p
                      className={cn(
                        "text-lg font-bold",
                        isPlus ? "text-cobalt-bright" : "text-cobalt"
                      )}
                    >
                      {plan.name}
                    </p>

                    <div className="mt-3 flex flex-wrap items-baseline gap-1.5">
                      <span
                        data-testid={`pricing-amount-${plan.id}`}
                        className={cn(
                          "text-5xl font-extrabold tracking-tight tabular-nums",
                          isPlus ? "text-white" : "text-navy"
                        )}
                      >
                        {activePrice}
                      </span>
                      {activePeriod && (
                        <span
                          className={cn(
                            "text-lg font-semibold",
                            isPlus ? "text-slate-200" : "text-navy-muted"
                          )}
                        >
                          {activePeriod}
                        </span>
                      )}
                    </div>

                    {activeSubNote ? (
                      <p
                        data-testid={`pricing-note-${plan.id}`}
                        className="mt-2 text-sm font-medium text-cobalt-bright"
                      >
                        {activeSubNote}
                      </p>
                    ) : (
                      <div className="mt-2 h-5" aria-hidden="true" />
                    )}

                    <ul className="mt-7 space-y-3.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                              isPlus
                                ? "bg-cobalt-electric text-white"
                                : "bg-mint-light/70 text-navy"
                            )}
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </span>
                          <span
                            className={cn(
                              "text-base",
                              isPlus ? "text-slate-100" : "text-navy-muted"
                            )}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Button
                      variant={isPlus ? "primary" : "dark-navy"}
                      tone={isPlus ? "dark" : "light"}
                      size="lg"
                      fullWidth
                      onClick={() => {
                        track("cta_click", { location: `pricing-${plan.id}` });
                        openWaitlist(`pricing-${plan.id}`);
                      }}
                      className={isPlus ? "focus-visible:ring-offset-navy" : "focus-visible:ring-offset-white"}
                    >
                      {plan.ctaLabel}
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mx-auto mt-6 grid max-w-4xl gap-8 md:grid-cols-2">
          <p className="text-center text-sm font-medium text-navy-muted md:col-start-2">
            {pricing.waitlistPerk}
          </p>
        </Reveal>

        {/* Why pay $29.99 USD/mo when WhatsApp & Drive are free */}
        <Reveal delay={0.24} className="mx-auto mt-10 max-w-4xl">
          <div className="rounded-card border border-navy/10 bg-white p-6 shadow-xs sm:p-7">
            <p className="text-center text-sm font-bold text-navy sm:text-base">
              Why pay $29.99 USD/month when WhatsApp, Gmail, and Google Drive are free?
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-navy/10 bg-ice p-4">
                <p className="text-xs font-extrabold text-cobalt">50x payback</p>
                <p className="mt-1 text-xs leading-relaxed text-navy-muted">
                  Protecting just one $1,500 final project from going unpaid covers over 4 years of Pro.
                </p>
              </div>
              <div className="rounded-xl border border-navy/10 bg-ice p-4">
                <p className="text-xs font-extrabold text-cobalt">Zero ghosted quotes</p>
                <p className="mt-1 text-xs leading-relaxed text-navy-muted">
                  Instant bot-filtered phone alerts tell you the minute a hot client reads your scope.
                </p>
              </div>
              <div className="rounded-xl border border-navy/10 bg-ice p-4">
                <p className="text-xs font-extrabold text-cobalt">30-sec mobile speed</p>
                <p className="mt-1 text-xs leading-relaxed text-navy-muted">
                  Skip bloated $50 to $99/mo enterprise CRMs without configuring tax rules or bank portals.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
