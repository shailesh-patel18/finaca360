"use client";

import * as React from "react";
import Link from "next/link";
import { Badge, Button, Card, Container, Logo, Section } from "@/components/ui";
import { useWaitlist } from "@/components/modals/WaitlistProvider";
import { cn } from "@/lib/utils";

const PACKAGES = [
  {
    id: "standard",
    name: "Standard Sprint",
    price: 1200,
    deliverables: [
      "5-page responsive Webflow build",
      "Mobile optimization + Loom handoff video",
      "Source ZIP + Figma component library",
    ],
  },
  {
    id: "priority",
    name: "Priority Launch Pack",
    price: 1650,
    deliverables: [
      "Everything in Standard Sprint",
      "48-hour priority turnaround + SEO setup",
      "14 days post-launch tweak support",
    ],
  },
] as const;

export default function ClientDemoLinkPage() {
  const { openWaitlist } = useWaitlist();
  const [selectedPkgId, setSelectedPkgId] = React.useState<"standard" | "priority">("standard");
  const [scopeApproved, setScopeApproved] = React.useState(false);
  const [paidStatus, setPaidStatus] = React.useState<"unpaid" | "paid">("unpaid");

  const activePkg = PACKAGES.find((p) => p.id === selectedPkgId) ?? PACKAGES[0];
  const depositAmount = Math.round(activePkg.price / 2);

  return (
    <Section tone="ice" className="py-10 md:py-16">
      <Container className="max-w-2xl">
        {/* Explanatory Pre-Launch Banner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cobalt/20 bg-white px-4 py-3 text-xs text-navy shadow-2xs">
          <span>
            <strong>Interactive Client Link Preview (/c/demo):</strong> Clients view this page in any mobile browser with zero app download or login.
          </span>
          <Link
            href="/"
            className="font-bold text-cobalt underline underline-offset-4 hover:text-navy"
          >
            ← Back to waitlist site
          </Link>
        </div>

        {/* Client-Facing Mobile Card */}
        <Card variant="light" padding="lg" className="space-y-6 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-5">
            <div>
              <Logo size="sm" tone="light" />
              <p className="mt-2 text-xs font-medium text-navy-muted">
                Sent by Shailesh Patel · Prepared for Acme Studio
              </p>
            </div>
            <Badge variant={paidStatus === "paid" ? "cobalt-solid" : "ice-cobalt"}>
              {paidStatus === "paid" ? "Paid & Deliverables Unlocked" : "Awaiting Approval & Deposit"}
            </Badge>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-cobalt">
              Project Scope
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Q4 Brand &amp; Webflow Sprint
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-navy-muted">
              Select a package option below, approve project scope in one tap, and pay directly via your freelancer&apos;s Stripe or PayPal link.
            </p>
          </div>

          {/* Package Options */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-navy-muted">
              Choose Package
            </p>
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
          </div>

          {/* Step 1: 1-Tap Project Scope Approval */}
          <div className="rounded-2xl border border-navy/10 bg-ice p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-navy">1. Project Scope Confirmation</p>
                <p className="text-xs text-navy-muted">
                  Confirm scope and {activePkg.name} (${activePkg.price.toLocaleString("en-US")})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setScopeApproved((prev) => !prev)}
                className={cn(
                  "rounded-pill px-4 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
                  scopeApproved
                    ? "bg-mint-dark text-navy"
                    : "bg-navy text-white hover:bg-cobalt"
                )}
              >
                {scopeApproved ? "✓ Scope Confirmed" : "Approve Scope"}
              </button>
            </div>
          </div>

          {/* Step 2: Payment Redirect Preview */}
          <div className="rounded-2xl border border-navy/10 bg-ice p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-navy">
                  2. Pay 50% Deposit (${depositAmount.toLocaleString("en-US")})
                </p>
                <p className="text-xs text-navy-muted">
                  Routes directly to freelancer&apos;s own Stripe, PayPal, Wise, or UPI link
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setScopeApproved(true);
                  setPaidStatus("paid");
                }}
                className="rounded-pill bg-cobalt px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-cobalt-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
              >
                {paidStatus === "paid" ? "✓ Paid (Demo)" : `Pay $${depositAmount} Now`}
              </button>
            </div>
          </div>

          {/* Step 3: Server-Gated Deliverable Vault */}
          <div className="rounded-2xl border border-cobalt/20 bg-navy p-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-white">
                3. Final Project Deliverables
              </p>
              <span
                className={cn(
                  "rounded-pill px-3 py-0.5 text-[11px] font-bold",
                  paidStatus === "paid"
                    ? "bg-mint-light text-navy"
                    : "bg-amberOrb/20 text-amberOrb-light"
                )}
              >
                {paidStatus === "paid" ? "Unlocked" : "Locked Until Paid"}
              </span>
            </div>

            <div className="mt-3 rounded-xl border border-white/10 bg-[#0B2054] p-4 text-xs">
              {paidStatus === "paid" ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-mint">
                      Acme-Webflow-Final-Files.zip + Figma Source
                    </p>
                    <p className="mt-0.5 text-slate-300">
                      Unlocked automatically after payment confirmation
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    tone="dark"
                    size="sm"
                    onClick={() => openWaitlist("c_demo_unlocked")}
                  >
                    Want this for your clients? Join Waitlist
                  </Button>
                </div>
              ) : (
                <p className="leading-relaxed text-slate-300">
                  Preview watermark active. Final download link stays hidden server-side until your freelancer taps Mark Paid on Finaca360 Android.
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* Freelancer Testing Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy/10 bg-white px-5 py-4 text-xs">
          <div className="text-navy-muted">
            <strong className="text-navy">Freelancer Simulation Controls:</strong> Toggle lock state to test client unlock UX.
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPaidStatus((s) => (s === "paid" ? "unpaid" : "paid"))}
              className="rounded-pill border border-navy/15 bg-ice px-3.5 py-1.5 font-bold text-navy hover:border-cobalt"
            >
              {paidStatus === "paid" ? "Lock Files Again" : "Simulate Mark Paid"}
            </button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => openWaitlist("c_demo_footer")}
            >
              Join Android Early Access
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
