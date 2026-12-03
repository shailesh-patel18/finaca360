"use client";

import * as React from "react";
import Link from "next/link";
import { COPY } from "@/content/copy";
import { useWaitlist } from "@/components/modals/WaitlistProvider";
import { Button, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { cn } from "@/lib/utils";

type DemoTabId = (typeof COPY.liveDemo.tabs)[number]["id"];
type StageId = (typeof COPY.liveDemo.stages)[number]["id"];
type IndustryId = (typeof COPY.liveDemo.industryTemplates)[number]["id"];

export function InteractiveDemoSection() {
  const { openWaitlist } = useWaitlist();
  const [activeTab, setActiveTab] = React.useState<DemoTabId>("lifecycle");
  const [activeStageId, setActiveStageId] = React.useState<StageId>("proposal");
  const [activeIndustryId, setActiveIndustryId] = React.useState<IndustryId>("agency");
  const [closingStageUnlocked, setClosingStageUnlocked] = React.useState(false);

  const stageIndex = COPY.liveDemo.stages.findIndex((s) => s.id === activeStageId);
  const currentStage =
    COPY.liveDemo.stages[stageIndex] ?? COPY.liveDemo.stages[0];
  const nextStage =
    COPY.liveDemo.stages[(stageIndex + 1) % COPY.liveDemo.stages.length] ??
    COPY.liveDemo.stages[0];

  const activeTemplate =
    COPY.liveDemo.industryTemplates.find((t) => t.id === activeIndustryId) ??
    COPY.liveDemo.industryTemplates[0];

  return (
    <Section id="demo" tone="ice" className="scroll-mt-20 border-t border-navy/5">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="light">{COPY.liveDemo.eyebrow}</Eyebrow>
          <Heading as="h2" tone="light" className="mt-3 tracking-[-0.025em]">
            {COPY.liveDemo.heading}
          </Heading>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-navy-muted">
            {COPY.liveDemo.subheading}
          </p>
        </div>

        {/* Main Playground Mode Tabs */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Interactive 5-stage client lifecycle preview"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-navy/10 bg-white p-1.5 shadow-soft sm:rounded-pill"
          >
            {COPY.liveDemo.tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`demo-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`demo-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "min-h-[40px] rounded-pill px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt sm:px-5 sm:text-sm",
                    selected
                      ? "bg-cobalt text-white shadow-xs"
                      : "text-navy-muted hover:bg-ice hover:text-navy"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Playground Surface */}
        <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[24px] border border-navy/12 bg-white shadow-[0_24px_60px_-24px_rgba(6,19,51,0.18)]">
          {/* TAB 1: Creator vs Client across 5 Stages */}
          {activeTab === "lifecycle" && (
            <div
              id="demo-panel-lifecycle"
              role="tabpanel"
              aria-labelledby="demo-tab-lifecycle"
              className="space-y-6 p-4 sm:p-8"
            >
              {/* 5 Stage Selector Bar */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {COPY.liveDemo.stages.map((st, idx) => {
                  const selected = st.id === activeStageId;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setActiveStageId(st.id)}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
                        selected
                          ? "border-cobalt bg-cobalt text-white shadow-xs"
                          : idx < stageIndex
                            ? "border-mint-dark/40 bg-mint-light/35 text-navy"
                            : "border-navy/12 bg-ice text-navy-muted hover:border-cobalt/40 hover:text-navy"
                      )}
                    >
                      <span className="tabular-nums">{st.num}.</span>
                      <span>{st.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Both Sides Comparison Cards */}
              <div className="grid gap-6 lg:grid-cols-12">
                {/* Creator Android Phone Side */}
                <div className="min-w-0 flex flex-col justify-between rounded-2xl border border-navy/12 bg-ice p-5 sm:p-6 lg:col-span-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-pill bg-cobalt-soft px-3 py-1 text-[11px] font-bold text-cobalt">
                        Creator View (Your Android Phone)
                      </span>
                      <span className="text-xs font-bold text-navy-muted tabular-nums">
                        Stage {currentStage.num} of 5
                      </span>
                    </div>

                    <h3
                      className="mt-4 text-xl font-extrabold text-navy"
                      data-testid="lifecycle-creator-title"
                    >
                      {currentStage.creatorTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-navy-muted">
                      {currentStage.creatorDetail}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-navy/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveStageId(nextStage.id)}
                      className="rounded-pill bg-navy px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                    >
                      {currentStage.creatorAction} →
                    </button>
                    <span className="text-[11px] font-medium text-navy-muted">
                      Next stage: {nextStage.name}
                    </span>
                  </div>
                </div>

                {/* Client Zero-Login Link Side */}
                <div className="min-w-0 flex flex-col justify-between rounded-2xl bg-navy p-5 text-white sm:p-6 lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <span className="text-xs font-semibold text-cobalt-bright">
                        finaca360.app/c/demo
                      </span>
                      <span className="rounded-pill border border-white/15 bg-white/[0.08] px-3 py-0.5 text-[11px] font-bold text-mint">
                        {currentStage.clientBadge}
                      </span>
                    </div>

                    <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      Client View (Zero App Install or Login)
                    </p>
                    <h4 className="mt-1 text-xl font-extrabold text-white">
                      {currentStage.clientTitle}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
                      {currentStage.clientDetail}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <Link
                      href="/c/demo"
                      className="inline-flex h-10 items-center justify-center rounded-pill bg-cobalt px-5 text-xs font-bold text-white transition-colors hover:bg-cobalt-electric focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      Open real /c/demo link →
                    </Link>
                    <button
                      type="button"
                      onClick={() => openWaitlist("demo_lifecycle")}
                      className="text-xs font-semibold text-cobalt-bright underline underline-offset-4 hover:text-white"
                    >
                      Join Android waitlist
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Pre-Built Industry Templates */}
          {activeTab === "templates" && (
            <div
              id="demo-panel-templates"
              role="tabpanel"
              aria-labelledby="demo-tab-templates"
              className="grid gap-8 p-4 sm:p-8 lg:grid-cols-12"
            >
              <div className="min-w-0 space-y-4 lg:col-span-5">
                <div>
                  <h3 className="text-lg font-bold text-navy">
                    Pick a ready-made industry template
                  </h3>
                  <p className="mt-1 text-sm text-navy-muted">
                    Adaptable across tech, consulting, events, coaching, or custom services in 30 seconds.
                  </p>
                </div>

                <div className="space-y-2">
                  {COPY.liveDemo.industryTemplates.map((tpl) => {
                    const selected = tpl.id === activeIndustryId;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setActiveIndustryId(tpl.id)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
                          selected
                            ? "border-cobalt bg-cobalt-soft text-navy"
                            : "border-navy/12 bg-ice text-navy-muted hover:border-cobalt/40"
                        )}
                      >
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wide text-cobalt">
                            {tpl.industry}
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-navy">{tpl.templateName}</p>
                        </div>
                        <span className="text-sm font-extrabold text-navy tabular-nums">
                          {tpl.priceLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="min-w-0 flex flex-col justify-between rounded-2xl bg-navy p-5 text-white sm:p-6 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <p className="text-xs font-semibold text-cobalt-bright">
                        {activeTemplate.industry}
                      </p>
                      <p className="text-lg font-extrabold text-white">
                        {activeTemplate.templateName}
                      </p>
                    </div>
                    <span className="rounded-pill bg-cobalt px-3 py-1 text-xs font-bold text-white tabular-nums">
                      Default: {activeTemplate.priceLabel}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-300">
                    Included 5-stage blueprint
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeTemplate.stages.map((st) => (
                      <li
                        key={st}
                        className="rounded-xl border border-white/10 bg-[#0B2054] px-4 py-2.5 text-xs font-semibold text-white sm:text-sm"
                      >
                        {st}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/c/demo"
                    className="inline-flex h-10 items-center justify-center rounded-pill bg-cobalt px-5 text-xs font-bold text-white transition-colors hover:bg-cobalt-electric"
                  >
                    Preview template on /c/demo →
                  </Link>
                  <Button
                    variant="primary"
                    tone="dark"
                    size="sm"
                    onClick={() => openWaitlist("demo_templates")}
                  >
                    Request Android early access
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Closing Vault -> Maintenance Mode */}
          {activeTab === "unlock" && (
            <div
              id="demo-panel-unlock"
              role="tabpanel"
              aria-labelledby="demo-tab-unlock"
              className="grid gap-8 p-4 sm:p-8 lg:grid-cols-12"
            >
              <div className="min-w-0 space-y-4 lg:col-span-6">
                <div>
                  <h3 className="text-lg font-bold text-navy">
                    From Closing Protection to Ongoing Retainers
                  </h3>
                  <p className="mt-1 text-sm text-navy-muted">
                    At Stage 4 (Closing), final files stay hidden until settled. The moment you tap Paid, deliverables unlock and the link smoothly activates Stage 5 (Maintenance).
                  </p>
                </div>

                <div className="rounded-2xl border border-navy/12 bg-ice p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-navy-muted">Acme Studio Sprint</p>
                      <p className="text-lg font-extrabold text-navy">
                        {closingStageUnlocked ? "Stage 5 · Maintenance" : "Stage 4 · Closing"}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "rounded-pill px-3 py-1 text-xs font-bold",
                        closingStageUnlocked
                          ? "bg-mint-light text-navy"
                          : "bg-amberOrb-light/60 text-navy"
                      )}
                    >
                      {closingStageUnlocked ? "Unlocked + Retainer On" : "Final Pay Pending"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setClosingStageUnlocked((u) => !u)}
                    className="w-full rounded-pill bg-cobalt py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                  >
                    {closingStageUnlocked
                      ? "Reset to Stage 4 Closing Lock"
                      : "Tap Mark Paid -> Activate Maintenance"}
                  </button>
                </div>
              </div>

              <div className="min-w-0 flex flex-col justify-between rounded-2xl bg-navy p-5 text-white sm:p-6 lg:col-span-6">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-mint">
                    Live Client Link State
                  </span>

                  <div className="rounded-xl border border-white/10 bg-[#0B2054] p-4 space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-300">Closing deliverable</p>
                      <p className="mt-0.5 text-sm font-bold text-white">
                        Acme-Final-Files.zip + Handover Doc
                      </p>
                    </div>

                    {closingStageUnlocked ? (
                      <div className="space-y-2 rounded-lg border border-mint-dark/35 bg-mint-light/10 p-3 text-xs">
                        <p className="font-bold text-mint">
                          Stage 4 Complete: Final download unlocked for Acme Studio!
                        </p>
                        <p className="text-slate-200">
                          Stage 5 Maintenance Mode is now live on the same URL for monthly updates and repeat requests.
                        </p>
                      </div>
                    ) : (
                      <div className="rounded-lg border border-white/10 bg-navy/70 p-3 text-xs text-slate-300">
                        Preview thumbnails visible. Final download URL remains server-hidden until freelancer marks balance Paid.
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/c/demo"
                    className="text-xs font-semibold text-cobalt-bright underline underline-offset-4 hover:text-white"
                  >
                    Try full 5-stage /c/demo link →
                  </Link>
                  <Button
                    variant="primary"
                    tone="dark"
                    size="md"
                    onClick={() => openWaitlist("demo_unlock")}
                  >
                    Join Android early access
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
