"use client";

import * as React from "react";
import Link from "next/link";
import { COPY } from "@/content/copy";
import { useWaitlist } from "@/components/modals/WaitlistProvider";
import { Button, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { cn } from "@/lib/utils";

type DemoTabId = (typeof COPY.liveDemo.tabs)[number]["id"];
type ChaserStageId = (typeof COPY.liveDemo.chaserStages)[number]["id"];
type SampleInvoiceId = (typeof COPY.liveDemo.sampleInvoices)[number]["id"];

function formatCurrency(value: number): string {
  return `$${Math.abs(Math.round(value)).toLocaleString("en-US")}`;
}

export function InteractiveDemoSection() {
  const { openWaitlist } = useWaitlist();
  const [activeTab, setActiveTab] = React.useState<DemoTabId>("calculator");

  // Tab 1: 30-Second Android Deal Link Builder Simulator
  const [clientName, setClientName] = React.useState("Acme Studio");
  const [projectTitle, setProjectTitle] = React.useState("Q4 Brand & Webflow Sprint");
  const [dealAmount, setDealAmount] = React.useState(1500);
  const [payProvider, setPayProvider] = React.useState<"Stripe" | "PayPal" | "Wise" | "UPI">("Stripe");
  const [gateFiles, setGateFiles] = React.useState(true);

  // Tab 2: Bot-safe open alert simulator & follow-up nudges
  const [selectedInvoiceId, setSelectedInvoiceId] = React.useState<SampleInvoiceId>("acme");
  const [selectedStageId, setSelectedStageId] = React.useState<ChaserStageId>("day3");
  const [simulatedViews, setSimulatedViews] = React.useState(3);
  const [botIgnoredCount, setBotIgnoredCount] = React.useState(2);

  // Tab 3: Pay-to-Unlock File Gate toggle
  const [demoUnlocked, setDemoUnlocked] = React.useState(false);

  const activeInvoice =
    COPY.liveDemo.sampleInvoices.find((inv) => inv.id === selectedInvoiceId) ??
    COPY.liveDemo.sampleInvoices[0];
  const activeStage =
    COPY.liveDemo.chaserStages.find((stage) => stage.id === selectedStageId) ??
    COPY.liveDemo.chaserStages[0];

  const resolvedSubject = activeStage.subject
    .replaceAll("{{project}}", activeInvoice.projectTitle)
    .replaceAll("{{inv}}", activeInvoice.invoiceNo)
    .replaceAll("{{amount}}", formatCurrency(activeInvoice.amount));

  const resolvedBody = activeStage.body
    .replaceAll("{{contact}}", activeInvoice.contactName)
    .replaceAll("{{client}}", activeInvoice.client)
    .replaceAll("{{project}}", activeInvoice.projectTitle)
    .replaceAll("{{dueDate}}", activeInvoice.dueDate)
    .replaceAll("{{inv}}", activeInvoice.invoiceNo)
    .replaceAll("{{amount}}", formatCurrency(activeInvoice.amount));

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

        {/* Interactive Tab Selector */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Interactive Finaca360 Android & client link preview"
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

        {/* Interactive Demo Surface */}
        <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[24px] border border-navy/12 bg-white shadow-[0_24px_60px_-24px_rgba(6,19,51,0.18)]">
          {/* TAB 1: 30-Sec Deal Link Builder */}
          {activeTab === "calculator" && (
            <div
              id="demo-panel-calculator"
              role="tabpanel"
              aria-labelledby="demo-tab-calculator"
              className="grid gap-8 p-4 sm:p-8 lg:grid-cols-12"
            >
              <div className="min-w-0 space-y-5 lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-navy">
                    Android App: Build a link in 30s
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setClientName("Northline Co.");
                      setProjectTitle("SaaS Onboarding Flow + 3 Figma Concepts");
                      setDealAmount(2200);
                      setPayProvider("Wise");
                      setGateFiles(true);
                    }}
                    className="rounded-pill border border-cobalt/30 bg-cobalt-soft px-3 py-1 text-xs font-bold text-cobalt transition-colors hover:bg-cobalt hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                  >
                    Simulate 15s voice-to-scope
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="demo-client-name" className="block text-xs font-bold text-navy">
                      Client name
                    </label>
                    <input
                      id="demo-client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-xl border border-navy/15 bg-ice px-3 text-sm font-medium text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-deal-amount" className="block text-xs font-bold text-navy">
                      Project price (USD)
                    </label>
                    <input
                      id="demo-deal-amount"
                      type="number"
                      min={50}
                      max={50000}
                      value={dealAmount}
                      onChange={(e) => setDealAmount(Math.max(50, Number(e.target.value) || 0))}
                      className="mt-1.5 h-10 w-full rounded-xl border border-navy/15 bg-ice px-3 text-sm font-bold text-cobalt tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="demo-project-title" className="block text-xs font-bold text-navy">
                    Scope title shown to client
                  </label>
                  <input
                    id="demo-project-title"
                    type="text"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-navy/15 bg-ice px-3 text-sm font-medium text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                  />
                </div>

                <div>
                  <span className="block text-xs font-bold text-navy">
                    Route payments to your own link
                  </span>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {(["Stripe", "PayPal", "Wise", "UPI"] as const).map((provider) => (
                      <button
                        key={provider}
                        type="button"
                        onClick={() => setPayProvider(provider)}
                        className={cn(
                          "rounded-xl border py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
                          payProvider === provider
                            ? "border-cobalt bg-cobalt text-white"
                            : "border-navy/15 bg-ice text-navy hover:border-cobalt"
                        )}
                      >
                        {provider}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-navy/12 bg-ice px-4 py-3">
                  <div>
                    <p className="text-xs font-bold text-navy">
                      Lock final Drive/ZIP deliverable until marked Paid
                    </p>
                    <p className="text-[11px] text-navy-muted">
                      Client sees preview image first; final URL stays hidden server-side
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={gateFiles}
                    onChange={(e) => setGateFiles(e.target.checked)}
                    className="h-4 w-4 accent-cobalt"
                  />
                </label>
              </div>

              {/* Right: Live Browser Client View Output */}
              <div className="min-w-0 flex flex-col justify-between rounded-2xl bg-navy p-5 text-white sm:p-6 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <span className="text-xs font-semibold text-cobalt-bright">
                      finaca360.app/c/demo
                    </span>
                    <span className="rounded-pill border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-mint">
                      Zero client login
                    </span>
                  </div>

                  <p className="mt-4 text-xs text-slate-300">
                    Prepared for {clientName || "Client"}
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-white">
                    {projectTitle || "Project Scope"}
                  </p>

                  <p
                    className="mt-3 text-4xl font-extrabold tracking-tight text-white tabular-nums"
                    data-testid="calculator-safe-result"
                  >
                    {formatCurrency(dealAmount)}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Direct payment button routes straight to your {payProvider} link
                  </p>

                  <div className="mt-4 rounded-xl border border-white/10 bg-[#0B2054] p-3.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-200">Deliverable status</span>
                      <span
                        className={cn(
                          "rounded-pill px-2.5 py-0.5 text-[10px] font-bold",
                          gateFiles
                            ? "bg-amberOrb/20 text-amberOrb-light"
                            : "bg-mint-light/20 text-mint"
                        )}
                      >
                        {gateFiles ? "Locked until paid" : "Open download"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href="/c/demo"
                    className="inline-flex h-11 w-full items-center justify-center rounded-pill bg-cobalt px-5 text-sm font-bold text-white transition-colors hover:bg-cobalt-electric focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Open live /c/demo client page →
                  </Link>
                  <button
                    type="button"
                    onClick={() => openWaitlist("demo_link_builder")}
                    className="w-full py-1 text-center text-xs font-semibold text-cobalt-bright underline underline-offset-4 hover:text-white"
                  >
                    Request Android early access
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Live Bot-Safe Open Alerts & Follow-Ups */}
          {activeTab === "chaser" && (
            <div
              id="demo-panel-chaser"
              role="tabpanel"
              aria-labelledby="demo-tab-chaser"
              className="grid gap-8 p-4 sm:p-8 lg:grid-cols-12"
            >
              <div className="min-w-0 space-y-5 lg:col-span-5">
                <div>
                  <h3 className="text-lg font-bold text-navy">
                    Bot-filtered Android push alerts
                  </h3>
                  <p className="mt-1 text-sm text-navy-muted">
                    Finaca360 ignores WhatsApp/Slack link crawlers and notifies you only when a real client opens your link.
                  </p>
                </div>

                <div className="rounded-2xl border border-navy/12 bg-ice p-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-navy">Verified human opens</span>
                    <span className="rounded-pill bg-cobalt px-2.5 py-0.5 font-extrabold text-white tabular-nums">
                      {simulatedViews} views
                    </span>
                  </div>
                  <p className="mt-1.5 text-navy-muted">
                    Preview bots ignored: <strong className="text-navy">{botIgnoredCount}</strong> (WhatsAppbot, Slackbot)
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSimulatedViews((v) => v + 1);
                      setBotIgnoredCount((b) => b + 1);
                    }}
                    className="mt-3 w-full rounded-pill border border-cobalt bg-white py-2 text-xs font-bold text-cobalt transition-colors hover:bg-cobalt hover:text-white"
                  >
                    Simulate client opening link +1
                  </button>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-navy-muted">
                    Pick follow-up trigger
                  </p>
                  <div className="space-y-2">
                    {COPY.liveDemo.chaserStages.map((stage) => {
                      const selected = stage.id === selectedStageId;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          onClick={() => setSelectedStageId(stage.id)}
                          className={cn(
                            "flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
                            selected
                              ? "border-cobalt bg-navy text-white"
                              : "border-navy/12 bg-white text-navy hover:bg-ice"
                          )}
                        >
                          <span>{stage.label}</span>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 text-[10px]",
                              selected ? "bg-cobalt text-white" : "bg-ice text-navy-muted"
                            )}
                          >
                            {stage.toneBadge}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="min-w-0 flex flex-col justify-between rounded-2xl border border-navy/12 bg-ice p-5 sm:p-6 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-3">
                    <div className="text-xs text-navy-muted">
                      <div className="flex flex-wrap gap-1.5">
                        {COPY.liveDemo.sampleInvoices.map((inv) => (
                          <button
                            key={inv.id}
                            type="button"
                            onClick={() => setSelectedInvoiceId(inv.id)}
                            className={cn(
                              "rounded-pill px-2.5 py-0.5 text-[11px] font-bold",
                              selectedInvoiceId === inv.id
                                ? "bg-cobalt text-white"
                                : "bg-white text-navy-muted"
                            )}
                          >
                            {inv.client} ({formatCurrency(inv.amount)})
                          </button>
                        ))}
                      </div>
                      <p className="mt-2">
                        <span className="font-semibold text-navy">Message / Subject:</span>{" "}
                        {resolvedSubject}
                      </p>
                    </div>
                  </div>

                  <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-navy">
                    {resolvedBody}
                  </pre>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-navy/10 bg-white px-4 py-2.5 text-xs">
                    <span className="font-semibold text-navy">
                      Pre-filled for 1-tap WhatsApp or automated email
                    </span>
                    <span className="rounded-pill bg-cobalt-soft px-3 py-1 font-bold text-cobalt">
                      Pause anytime
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
                  <Link
                    href="/c/demo"
                    className="text-xs font-bold text-cobalt underline underline-offset-4 hover:text-navy"
                  >
                    View /c/demo link →
                  </Link>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => openWaitlist("demo_alerts")}
                  >
                    Join Android early access
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Pay-to-Unlock File Gate */}
          {activeTab === "splitter" && (
            <div
              id="demo-panel-splitter"
              role="tabpanel"
              aria-labelledby="demo-tab-splitter"
              className="grid gap-8 p-4 sm:p-8 lg:grid-cols-12"
            >
              <div className="min-w-0 space-y-4 lg:col-span-6">
                <div>
                  <h3 className="text-lg font-bold text-navy">
                    1. Your Android Phone Action
                  </h3>
                  <p className="mt-1 text-sm text-navy-muted">
                    When your Stripe, PayPal, Wise, or UPI payment lands, tap once on Android. The final Google Drive or ZIP link reveals server-side on the client link.
                  </p>
                </div>

                <div className="rounded-2xl border border-navy/12 bg-ice p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-navy-muted">Acme Studio · #104</p>
                      <p className="text-lg font-extrabold text-navy">$1,500 Final Milestone</p>
                    </div>
                    <span
                      className={cn(
                        "rounded-pill px-3 py-1 text-xs font-bold",
                        demoUnlocked
                          ? "bg-mint-light text-navy"
                          : "bg-amberOrb-light/60 text-navy"
                      )}
                    >
                      {demoUnlocked ? "Paid & Unlocked" : "Awaiting Payment"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDemoUnlocked((u) => !u)}
                    className="w-full rounded-pill bg-cobalt py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                  >
                    {demoUnlocked
                      ? "Reset to Locked Preview"
                      : "Tap 'Mark as Paid' on Android"}
                  </button>
                </div>
              </div>

              <div className="min-w-0 flex flex-col justify-between rounded-2xl bg-navy p-5 text-white sm:p-6 lg:col-span-6">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-mint">
                    2. What Your Client Sees on /c/acme
                  </span>

                  <div className="rounded-xl border border-white/10 bg-[#0B2054] p-4">
                    <p className="text-xs font-semibold text-slate-300">Work preview</p>
                    <p className="mt-1 text-sm font-bold text-white">
                      Acme-Webflow-Final-Build.zip (142 MB)
                    </p>
                    <div className="mt-3 rounded-lg border border-white/10 bg-navy/70 p-3 text-xs">
                      {demoUnlocked ? (
                        <div className="flex items-center justify-between gap-2 text-mint">
                          <span className="font-bold">Payment verified! Download unlocked</span>
                          <span className="rounded-pill bg-mint-dark px-3 py-1 text-[11px] font-extrabold text-navy">
                            Download ZIP
                          </span>
                        </div>
                      ) : (
                        <p className="text-slate-300">
                          Locked: final link stays hidden on server until your freelancer confirms payment.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/c/demo"
                    className="text-xs font-semibold text-cobalt-bright underline underline-offset-4 hover:text-white"
                  >
                    Try full /c/demo screen →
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
