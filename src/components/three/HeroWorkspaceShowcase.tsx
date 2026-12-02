"use client";

import * as React from "react";
import { COPY } from "@/content/copy";
import type { OrbStatus } from "@/components/ui";
import { cn } from "@/lib/utils";

const STATE_DOT_CLASS: Record<OrbStatus, string> = {
  mint: "bg-mint-dark",
  amber: "bg-amberOrb-dark",
  coral: "bg-coral-dark",
};

const STATE_BADGE_CLASS: Record<OrbStatus, string> = {
  mint: "border-mint-dark/35 bg-mint-light/25 text-mint",
  amber: "border-amberOrb-dark/40 bg-amberOrb/20 text-amberOrb-light",
  coral: "border-coral-dark/40 bg-coral/20 text-coral",
};

export function HeroWorkspaceShowcase() {
  const [activeStateId, setActiveStateId] = React.useState<OrbStatus>("mint");
  const { workspace, phoneMockup, orbControls } = COPY.hero;
  const activeState = phoneMockup.orbStates[activeStateId];

  return (
    <div className="relative flex flex-col items-center">
      {/* Subtle layered desktop + mobile fintech workspace */}
      <div
        className="relative w-full max-w-[560px]"
        data-testid="hero-workspace-preview"
      >
        {/* Soft radial cobalt spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[36px]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 55% 45%, rgba(6,41,182,0.16) 0%, rgba(168,230,207,0.12) 48%, transparent 72%)",
          }}
        />

        {/* Primary Web Command Center Card */}
        <div className="overflow-hidden rounded-[24px] border border-navy/15 bg-navy text-white shadow-[0_28px_64px_-20px_rgba(6,19,51,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]">
          {/* App Top Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#081945] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cobalt text-xs font-extrabold text-white shadow-xs">
                f
              </span>
              <div>
                <p className="text-xs font-bold leading-tight text-white">
                  {workspace.brandTitle}
                </p>
                <p className="text-[10px] text-slate-300">{phoneMockup.monthLabel}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1 sm:flex">
                {workspace.sources.map((src) => (
                  <span
                    key={src}
                    className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[10px] font-medium text-slate-200"
                  >
                    {src}
                  </span>
                ))}
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold transition-colors",
                  STATE_BADGE_CLASS[activeStateId]
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn("h-1.5 w-1.5 rounded-full", STATE_DOT_CLASS[activeStateId])}
                />
                {activeState.statusText}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-4 p-4 sm:p-5">
            {/* Hero KPI Row */}
            <div className="rounded-2xl border border-cobalt-bright/25 bg-[#0B2054] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-300">
                    {workspace.kpiLabels.safeToKeep}
                  </p>
                  <p
                    className="mt-1 text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl"
                    data-testid="hero-safe-amount"
                  >
                    {activeState.amount}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3 py-1 text-[11px] font-semibold text-white">
                  Auto-chaser active
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-300">{activeState.pace}</p>

              {/* 3 Breakdown Mini-KPIs */}
              <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
                <div>
                  <p className="text-[10px] text-slate-300">{workspace.kpiLabels.inBank}</p>
                  <p className="mt-0.5 text-sm font-bold text-white tabular-nums">
                    {activeState.inBank}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-300">{workspace.kpiLabels.held}</p>
                  <p className="mt-0.5 text-sm font-bold text-white tabular-nums">
                    {activeState.held}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-300">{workspace.kpiLabels.overdue}</p>
                  <p className="mt-0.5 text-sm font-bold text-amberOrb-light tabular-nums">
                    {activeState.overdue}
                  </p>
                </div>
              </div>
            </div>

            {/* Live Action Queue */}
            <div className="space-y-2">
              {workspace.ledgerRows.map((row) => (
                <div
                  key={row.client}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-left"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-white">
                      {row.client}
                    </p>
                    <p className="truncate text-[10px] text-slate-300">{row.meta}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <span
                      className={cn(
                        "hidden rounded-full px-2 py-0.5 text-[10px] font-semibold sm:inline-flex",
                        row.tone === "mint"
                          ? "bg-mint-light/20 text-mint"
                          : row.tone === "amber"
                            ? "bg-amberOrb/20 text-amberOrb-light"
                            : "bg-white/10 text-slate-200"
                      )}
                    >
                      {row.status}
                    </span>
                    <span className="text-xs font-extrabold text-white tabular-nums">
                      {row.amount}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating "Paid Notification" Card (High-converting Fintech Social-Proof Pattern) */}
        <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-cobalt/15 bg-white px-4 py-3 text-navy shadow-[0_14px_32px_-12px_rgba(6,19,51,0.2)] sm:ml-auto sm:-mt-5 sm:mr-4 sm:max-w-[340px]">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint-light/70 text-navy"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 12 5 5L20 7" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold text-navy">{workspace.floatingBadgeTitle}</p>
              <p className="text-[10.5px] text-navy-muted">{workspace.floatingBadgeSub}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Switcher Pill Controls */}
      <div
        role="radiogroup"
        aria-label={orbControls.ariaLabel}
        className="mt-4 inline-flex flex-wrap items-center justify-center gap-1 rounded-pill border border-navy/10 bg-white/95 p-1.5 shadow-soft backdrop-blur-sm"
      >
        {orbControls.states.map((item) => {
          const selected = activeStateId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setActiveStateId(item.id)}
              className={cn(
                "inline-flex min-h-[34px] items-center gap-1.5 rounded-pill px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-1",
                selected
                  ? "bg-cobalt text-white shadow-xs"
                  : "text-navy-muted hover:bg-ice hover:text-navy"
              )}
            >
              <span
                aria-hidden="true"
                className={cn("h-2 w-2 rounded-full", STATE_DOT_CLASS[item.id])}
              />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
