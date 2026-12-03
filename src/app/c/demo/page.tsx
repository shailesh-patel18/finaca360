"use client";

import * as React from "react";
import Link from "next/link";
import { Badge, Button, Card, Container, Logo, Section } from "@/components/ui";
import { cn } from "@/lib/utils";
import { useWaitlist } from "@/components/modals/WaitlistProvider";

const LIFECYCLE_STAGES = [
  { id: 1, label: "Proposal", ownerStatus: "Waiting on Client" },
  { id: 2, label: "Kickoff", ownerStatus: "Waiting on Deposit & Assets" },
  { id: 3, label: "Mid-Project", ownerStatus: "In Progress (Creator Working)" },
  { id: 4, label: "Closing", ownerStatus: "Final Balance & Unlock" },
  { id: 5, label: "Maintenance", ownerStatus: "Ongoing Retainer Active" },
] as const;

const PACKAGES = [
  {
    id: "standard",
    name: "Standard Sprint",
    price: 1200,
    deliverables: [
      "5-page responsive Webflow build",
      "Kickoff checklist + Milestone 2 staging review",
      "Closing ZIP + Figma handoff + 30d support option",
    ],
  },
  {
    id: "priority",
    name: "Priority Launch + Maintenance",
    price: 1650,
    deliverables: [
      "Everything in Standard Sprint",
      "48-hour priority turnaround + SEO setup",
      "Includes Month 1 Ongoing Maintenance mode",
    ],
  },
] as const;

export default function ClientDemoLinkPage() {
  const { openWaitlist } = useWaitlist();
  const [stageNum, setStageNum] = React.useState<number>(1);
  const [selectedPkgId, setSelectedPkgId] = React.useState<"standard" | "priority">("standard");
  const [scopeApproved, setScopeApproved] = React.useState(false);
  const [maintenanceNote, setMaintenanceNote] = React.useState("");
  const [maintenanceSaved, setMaintenanceSaved] = React.useState(false);

  const activePkg = PACKAGES.find((p) => p.id === selectedPkgId) ?? PACKAGES[0];
  const currentStage =
    LIFECYCLE_STAGES.find((s) => s.id === stageNum) ?? LIFECYCLE_STAGES[0];
  const filesUnlocked = stageNum >= 5;

  return (
    <Section tone="ice" className="py-10 md:py-16">
      <Container className="max-w-3xl">
        {/* Explanatory Pre-Launch Banner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cobalt/20 bg-white px-4 py-3 text-xs text-navy shadow-2xs">
          <span>
            <strong>Live 5-Stage Client Link Preview (/c/demo):</strong> Clients track every stage from Proposal to Maintenance in their browser with zero login.
          </span>
          <Link
            href="/"
            className="font-bold text-cobalt underline underline-offset-4 hover:text-navy"
          >
            ← Back to waitlist site
          </Link>
        </div>

        {/* Client-Facing Shared Lifecycle Card */}
        <Card variant="light" padding="lg" className="space-y-6 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-5">
            <div>
              <Logo size="sm" tone="light" />
              <p className="mt-2 text-xs font-medium text-navy-muted">
                Creator: Shailesh Patel · Client: Acme Studio (Zero Client Login)
              </p>
            </div>
            <Badge variant={filesUnlocked ? "cobalt-solid" : "ice-cobalt"}>
              Stage {currentStage.id}: {currentStage.label}
            </Badge>
          </div>

          {/* 5-Stage Shared Progress Bar */}
          <div>
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-cobalt">
                Shared 5-Stage Timeline
              </span>
              <span className="font-semibold text-navy-muted">
                Status: {currentStage.ownerStatus}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
              {LIFECYCLE_STAGES.map((st) => {
                const isActive = st.id === stageNum;
                const isDone = st.id < stageNum;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setStageNum(st.id)}
                    className={cn(
                      "rounded-xl border px-2.5 py-2 text-center text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
                      isActive
                        ? "border-cobalt bg-cobalt text-white"
                        : isDone
                          ? "border-mint-dark/40 bg-mint-light/40 text-navy"
                          : "border-navy/12 bg-ice text-navy-muted hover:border-cobalt/40"
                    )}
                  >
                    {st.id}. {st.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Q4 Brand &amp; Webflow Sprint
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted">
              Template: Tech &amp; Creative Agency Sprint. Both you and your client see what is complete, what needs client action, and what unlocks next.
            </p>
          </div>

          {/* Package Options */}
          <div className="grid gap-3 sm:grid-cols-2">
            {PACKAGES.map((pkg) => {
              const selected = pkg.id === selectedPkgId;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPkgId(pkg.id)}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
                    selected
                      ? "border-cobalt bg-cobalt-soft/55 ring-1 ring-cobalt"
                      : "border-navy/12 bg-ice hover:border-cobalt/40"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-navy">{pkg.name}</span>
                    <span className="text-base font-extrabold text-cobalt tabular-nums">
                      ${pkg.price.toLocaleString("en-US")}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1 text-xs text-navy-muted">
                    {pkg.deliverables.map((d) => (
                      <li key={d}>&#10003; {d}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          {/* Stage Action Cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-navy/10 bg-ice p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-cobalt">
                1. Proposal Approval
              </p>
              <p className="mt-1 text-xs text-navy-muted">
                Confirm scope for {activePkg.name} (${activePkg.price.toLocaleString("en-US")}).
              </p>
              <button
                type="button"
                onClick={() => {
                  setScopeApproved(true);
                  if (stageNum < 2) setStageNum(2);
                }}
                className={cn(
                  "mt-3 w-full rounded-pill py-2 text-xs font-bold transition-colors",
                  scopeApproved
                    ? "bg-mint-dark text-navy"
                    : "bg-navy text-white hover:bg-cobalt"
                )}
              >
                {scopeApproved ? "✓ Scope Approved -> Kickoff" : "Approve Proposal & Move to Kickoff"}
              </button>
            </div>

            <div className="rounded-2xl border border-navy/10 bg-ice p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-cobalt">
                2. Direct Payment Link
              </p>
              <p className="mt-1 text-xs text-navy-muted">
                Routes to freelancer&apos;s own Stripe, PayPal, Wise, or UPI link.
              </p>
              <button
                type="button"
                onClick={() => {
                  setScopeApproved(true);
                  setStageNum((prev) => (prev < 4 ? 4 : 5));
                }}
                className="mt-3 w-full rounded-pill bg-cobalt py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-cobalt-hover"
              >
                {stageNum >= 4
                  ? "Simulate Final Payment -> Unlock Maintenance"
                  : `Pay Deposit ($${Math.round(activePkg.price / 2)}) via Stripe`}
              </button>
            </div>
          </div>

          {/* Closing Vault + Maintenance Mode */}
          <div className="rounded-2xl border border-cobalt/20 bg-navy p-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-white">
                {filesUnlocked
                  ? "Stage 5 Active: Final Handoff Unlocked + Maintenance Mode"
                  : "Stage 4 Closing Vault: Final Files Protected Until Paid"}
              </p>
              <span
                className={cn(
                  "rounded-pill px-3 py-0.5 text-[11px] font-bold",
                  filesUnlocked
                    ? "bg-mint-light text-navy"
                    : "bg-amberOrb/20 text-amberOrb-light"
                )}
              >
                {filesUnlocked ? "Unlocked + Retainer" : "Gated Until Settled"}
              </span>
            </div>

            {filesUnlocked ? (
              <div className="mt-3 space-y-4 rounded-xl border border-white/10 bg-[#0B2054] p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-mint">
                      Acme-Webflow-Final.zip + Brand Playbook Unlocked
                    </p>
                    <p className="mt-0.5 text-slate-300">
                      Project transitioned smoothly to ongoing monthly check-ins.
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <label htmlFor="demo-maint-note" className="block font-bold text-white">
                    Post-Close Maintenance Request (Client Side)
                  </label>
                  <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                    <input
                      id="demo-maint-note"
                      type="text"
                      placeholder="Need a new pricing banner for Q1 launch..."
                      value={maintenanceNote}
                      onChange={(e) => {
                        setMaintenanceNote(e.target.value);
                        setMaintenanceSaved(false);
                      }}
                      className="h-9 flex-1 rounded-pill border border-white/20 bg-navy px-3.5 text-xs text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-bright"
                    />
                    <button
                      type="button"
                      onClick={() => setMaintenanceSaved(true)}
                      className="rounded-pill bg-cobalt px-4 py-2 text-xs font-bold text-white hover:bg-cobalt-electric"
                    >
                      {maintenanceSaved ? "✓ Logged on Creator Android App" : "Send Request"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-3 rounded-xl border border-white/10 bg-[#0B2054] p-4 text-xs leading-relaxed text-slate-300">
                Preview thumbnails &amp; milestone notes stay open at Stage {stageNum}. Click Stage 5 (Maintenance) above or simulate payment to unlock final files and activate ongoing retainer check-ins.
              </div>
            )}
          </div>
        </Card>

        {/* Creator Waitlist CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy/10 bg-white px-5 py-4 text-xs">
          <div className="text-navy-muted">
            <strong className="text-navy">Like this 5-stage client flow?</strong> Join the Android early-access wave to run your client projects from 1 link.
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => openWaitlist("c_demo_footer")}
          >
            Join Android Early Access
          </Button>
        </div>
      </Container>
    </Section>
  );
}
