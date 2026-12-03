"use client";

import * as React from "react";
import { COPY } from "@/content/copy";
import { useWaitlist } from "@/components/modals/WaitlistProvider";
import { Button, Container, Eyebrow, Heading, Section } from "@/components/ui";
import { cn } from "@/lib/utils";

type DemoTabId = (typeof COPY.liveDemo.tabs)[number]["id"];
type ChaserStageId = (typeof COPY.liveDemo.chaserStages)[number]["id"];
type SampleInvoiceId = (typeof COPY.liveDemo.sampleInvoices)[number]["id"];

function formatCurrency(value: number): string {
  const sign = value < 0 ? "-" : "";
  return `${sign}$${Math.abs(Math.round(value)).toLocaleString("en-US")}`;
}

export function InteractiveDemoSection() {
  const { openWaitlist } = useWaitlist();
  const [activeTab, setActiveTab] = React.useState<DemoTabId>("calculator");

  // Tab 1: Safe-to-Keep Calculator state
  const [bankBalance, setBankBalance] = React.useState(6800);
  const [upcomingBills, setUpcomingBills] = React.useState(1620);
  const [taxRate, setTaxRate] = React.useState(25);
  const [unpaidInvoices, setUnpaidInvoices] = React.useState(4200);

  const taxHold = Math.round((bankBalance * taxRate) / 100);
  const safeToKeep = bankBalance - taxHold - upcomingBills;

  // Tab 2: Invoice Chaser preview state
  const [selectedInvoiceId, setSelectedInvoiceId] = React.useState<SampleInvoiceId>("acme");
  const [selectedStageId, setSelectedStageId] = React.useState<ChaserStageId>("day3");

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

  // Tab 3: 1-tap Work vs. Personal state
  const [classifications, setClassifications] = React.useState<
    Record<string, "work" | "personal">
  >(() =>
    Object.fromEntries(
      COPY.liveDemo.splitterItems.map((item) => [item.id, item.defaultKind])
    )
  );

  const workTotal = COPY.liveDemo.splitterItems.reduce(
    (sum, item) => sum + (classifications[item.id] === "work" ? item.amount : 0),
    0
  );
  const personalTotal = COPY.liveDemo.splitterItems.reduce(
    (sum, item) => sum + (classifications[item.id] === "personal" ? item.amount : 0),
    0
  );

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
            aria-label="Interactive Finaca product preview"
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
          {/* TAB 1: Safe-to-Keep Calculator */}
          {activeTab === "calculator" && (
            <div
              id="demo-panel-calculator"
              role="tabpanel"
              aria-labelledby="demo-tab-calculator"
              className="grid gap-8 p-4 sm:p-8 lg:grid-cols-12"
            >
              {/* Controls */}
              <div className="min-w-0 space-y-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-navy">
                    Test with your own monthly numbers
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: "Solo Freelancer", bank: 6800, bills: 1620, tax: 25, unpaid: 4200 },
                      { label: "Consultant", bank: 11500, bills: 2100, tax: 30, unpaid: 3500 },
                      { label: "Small Agency", bank: 22400, bills: 8900, tax: 25, unpaid: 7400 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setBankBalance(preset.bank);
                          setUpcomingBills(preset.bills);
                          setTaxRate(preset.tax);
                          setUnpaidInvoices(preset.unpaid);
                        }}
                        className="rounded-pill border border-navy/15 bg-ice px-3 py-1 text-xs font-semibold text-navy transition-colors hover:border-cobalt hover:bg-cobalt-soft hover:text-cobalt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slider 1: Cash in Bank */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <label htmlFor="calc-bank" className="font-semibold text-navy">
                      Current cash in bank
                    </label>
                    <span className="font-extrabold text-cobalt tabular-nums">
                      {formatCurrency(bankBalance)}
                    </span>
                  </div>
                  <input
                    id="calc-bank"
                    type="range"
                    min={1000}
                    max={40000}
                    step={200}
                    value={bankBalance}
                    onChange={(e) => setBankBalance(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer accent-cobalt"
                  />
                </div>

                {/* Slider 2: Upcoming Bills & Software */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <label htmlFor="calc-bills" className="font-semibold text-navy">
                      Upcoming 30-day bills, contractors &amp; SaaS
                    </label>
                    <span className="font-extrabold text-navy tabular-nums">
                      {formatCurrency(upcomingBills)}
                    </span>
                  </div>
                  <input
                    id="calc-bills"
                    type="range"
                    min={0}
                    max={25000}
                    step={100}
                    value={upcomingBills}
                    onChange={(e) => setUpcomingBills(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer accent-cobalt"
                  />
                </div>

                {/* Tax Reserve Selector */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="block text-sm font-semibold text-navy">
                      Your tax reserve % (US, UK, AU, India, EU)
                    </span>
                    <span className="text-[11px] font-medium text-navy-muted">
                      Set any % your CPA recommends
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {[10, 20, 25, 30].map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setTaxRate(rate)}
                        className={cn(
                          "rounded-xl border px-1.5 py-2 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt sm:px-2 sm:text-xs",
                          taxRate === rate
                            ? "border-cobalt bg-cobalt text-white"
                            : "border-navy/15 bg-ice text-navy hover:border-cobalt"
                        )}
                      >
                        {rate}% Tax
                      </button>
                    ))}
                  </div>
                </div>

                {/* Slider 3: Unpaid Invoices */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <label htmlFor="calc-unpaid" className="font-semibold text-navy">
                      Overdue client invoices waiting to land
                    </label>
                    <span className="font-extrabold text-amber-dark tabular-nums">
                      {formatCurrency(unpaidInvoices)}
                    </span>
                  </div>
                  <input
                    id="calc-unpaid"
                    type="range"
                    min={0}
                    max={25000}
                    step={150}
                    value={unpaidInvoices}
                    onChange={(e) => setUnpaidInvoices(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer accent-cobalt"
                  />
                </div>
              </div>

              {/* Output Panel */}
              <div className="min-w-0 flex flex-col justify-between rounded-2xl bg-navy p-5 text-white sm:p-6 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-mint">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint-dark" />
                    Finaca360 Safe-to-Keep Engine
                  </span>
                  <p className="mt-5 text-sm font-medium text-slate-300">
                    Safe to pay yourself today
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl",
                      safeToKeep >= 0 ? "text-white" : "text-coral"
                    )}
                    data-testid="calculator-safe-result"
                  >
                    {formatCurrency(safeToKeep)}
                  </p>

                  <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-4 text-sm">
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-300">Your chosen tax reserve ({taxRate}%)</dt>
                      <dd className="font-bold text-white tabular-nums">
                        {formatCurrency(taxHold)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-slate-300">Held for 30-day bills</dt>
                      <dd className="font-bold text-white tabular-nums">
                        {formatCurrency(upcomingBills)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
                      <dt className="text-slate-300">Locked in late invoices</dt>
                      <dd className="font-bold text-amberOrb-light tabular-nums">
                        +{formatCurrency(unpaidInvoices)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 space-y-2.5">
                  <Button
                    variant="primary"
                    tone="dark"
                    size="md"
                    className="w-full"
                    onClick={() => setActiveTab("chaser")}
                  >
                    Preview chasing this {formatCurrency(unpaidInvoices)} →
                  </Button>
                  <button
                    type="button"
                    onClick={() => openWaitlist("demo_calculator")}
                    className="w-full py-1.5 text-center text-xs font-semibold text-cobalt-bright underline underline-offset-4 hover:text-white"
                  >
                    Save this view · Join early access
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Live Late-Invoice Chaser Email Preview */}
          {activeTab === "chaser" && (
            <div
              id="demo-panel-chaser"
              role="tabpanel"
              aria-labelledby="demo-tab-chaser"
              className="grid gap-8 p-4 sm:p-8 lg:grid-cols-12"
            >
              {/* Left Controls */}
              <div className="min-w-0 space-y-6 lg:col-span-5">
                <div>
                  <h3 className="text-lg font-bold text-navy">
                    Choose an overdue invoice
                  </h3>
                  <p className="mt-1 text-sm text-navy-muted">
                    Finaca sends calm, human reminders at each stage and stops the second your client pays.
                  </p>
                </div>

                <div className="space-y-2">
                  {COPY.liveDemo.sampleInvoices.map((inv) => {
                    const selected = inv.id === selectedInvoiceId;
                    return (
                      <button
                        key={inv.id}
                        type="button"
                        onClick={() => setSelectedInvoiceId(inv.id)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
                          selected
                            ? "border-cobalt bg-cobalt-soft text-navy"
                            : "border-navy/12 bg-ice text-navy-muted hover:border-cobalt/40"
                        )}
                      >
                        <div>
                          <p className="text-sm font-bold text-navy">{inv.client}</p>
                          <p className="text-xs text-navy-muted">Invoice {inv.invoiceNo}</p>
                        </div>
                        <span className="text-sm font-extrabold text-cobalt tabular-nums">
                          {formatCurrency(inv.amount)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-navy-muted">
                    Escalation schedule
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
                              selected
                                ? "bg-cobalt text-white"
                                : "bg-ice text-navy-muted"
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

              {/* Right Realistic Email Preview */}
              <div className="min-w-0 flex flex-col justify-between rounded-2xl border border-navy/12 bg-ice p-5 sm:p-6 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 pb-3">
                    <div className="text-xs text-navy-muted">
                      <p>
                        <span className="font-semibold text-navy">To:</span> billing@
                        {activeInvoice.client.toLowerCase().replaceAll(/[^a-z]/g, "")}.com
                      </p>
                      <p className="mt-1">
                        <span className="font-semibold text-navy">Subject:</span>{" "}
                        {resolvedSubject}
                      </p>
                    </div>
                    <span className="rounded-pill bg-cobalt-soft px-3 py-1 text-[11px] font-bold text-cobalt">
                      Auto-drafted · Editable
                    </span>
                  </div>

                  <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-navy">
                    {resolvedBody}
                  </pre>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-navy/10 bg-white px-4 py-2.5 text-xs">
                    <span className="font-semibold text-navy">
                      Attached: Invoice {activeInvoice.invoiceNo}.pdf · {activeInvoice.dueDate}
                    </span>
                    <span className="rounded-pill bg-cobalt px-3 py-1 font-bold text-white">
                      Pay {formatCurrency(activeInvoice.amount)} now
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-4">
                  <p className="text-xs text-navy-muted">
                    Pause or customize any client in 1 click.
                  </p>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => openWaitlist("demo_chaser")}
                  >
                    Automate my late invoices
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 1-Tap Work vs. Personal Sorter */}
          {activeTab === "splitter" && (
            <div
              id="demo-panel-splitter"
              role="tabpanel"
              aria-labelledby="demo-tab-splitter"
              className="grid gap-8 p-4 sm:p-8 lg:grid-cols-12"
            >
              <div className="min-w-0 space-y-3 lg:col-span-7">
                <div>
                  <h3 className="text-lg font-bold text-navy">
                    Click Work or Personal on any line item
                  </h3>
                  <p className="mt-1 text-sm text-navy-muted">
                    Finaca learns recurring tools so your monthly CPA log sorts itself in seconds.
                  </p>
                </div>

                <div className="divide-y divide-navy/10 overflow-hidden rounded-2xl border border-navy/12 bg-ice">
                  {COPY.liveDemo.splitterItems.map((item) => {
                    const kind = classifications[item.id] ?? "work";
                    return (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-bold text-navy">{item.merchant}</p>
                          <p className="text-xs text-navy-muted">
                            {item.date} · {formatCurrency(item.amount)}
                          </p>
                        </div>

                        <div className="inline-flex rounded-pill border border-navy/15 bg-ice p-1">
                          {(["work", "personal"] as const).map((choice) => {
                            const active = kind === choice;
                            return (
                              <button
                                key={choice}
                                type="button"
                                onClick={() =>
                                  setClassifications((prev) => ({
                                    ...prev,
                                    [item.id]: choice,
                                  }))
                                }
                                className={cn(
                                  "rounded-pill px-3 py-1 text-xs font-bold capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
                                  active
                                    ? choice === "work"
                                      ? "bg-cobalt text-white"
                                      : "bg-navy text-white"
                                    : "text-navy-muted hover:text-navy"
                                )}
                              >
                                {choice}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="min-w-0 flex flex-col justify-between rounded-2xl bg-navy p-5 text-white sm:p-6 lg:col-span-5">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-mint">
                    Live Expense Split
                  </span>
                  <div className="rounded-xl border border-cobalt-bright/30 bg-[#0B2054] p-4">
                    <p className="text-xs text-slate-300">Work & tax-deductible total</p>
                    <p className="mt-1 text-3xl font-extrabold text-white tabular-nums">
                      {formatCurrency(workTotal)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs text-slate-300">Personal spending (excluded from CPA file)</p>
                    <p className="mt-1 text-2xl font-bold text-slate-200 tabular-nums">
                      {formatCurrency(personalTotal)}
                    </p>
                  </div>
                </div>

                <Button
                  variant="primary"
                  tone="dark"
                  size="md"
                  className="mt-6 w-full"
                  onClick={() => openWaitlist("demo_splitter")}
                >
                  Join waitlist · Unlock CSV & PDF export
                </Button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
