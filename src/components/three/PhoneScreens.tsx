import * as React from "react";
import { COPY } from "@/content/copy";
import { StatusOrb, type OrbStatus } from "@/components/ui";
import { STATUS_ORB_GRADIENTS } from "@/styles/tokens";

const ORB_BACKDROP_GLOW: Record<OrbStatus, string> = {
  mint: "radial-gradient(circle, rgba(168,230,207,0.36) 0%, rgba(127,209,174,0.10) 54%, transparent 74%)",
  amber:
    "radial-gradient(circle, rgba(246,198,103,0.38) 0%, rgba(242,169,59,0.10) 54%, transparent 74%)",
  coral:
    "radial-gradient(circle, rgba(245,160,151,0.36) 0%, rgba(238,127,115,0.10) 54%, transparent 74%)",
};

const ORB_STATUS_DOT: Record<OrbStatus, string> = {
  mint: "bg-mint-dark",
  amber: "bg-amber-dark",
  coral: "bg-coral-dark",
};

export function CenterPhoneScreen({
  orbStatus,
  orbSlot,
}: {
  orbStatus: OrbStatus;
  orbSlot?: React.ReactNode;
}) {
  const { phoneMockup } = COPY.hero;
  const activeState = phoneMockup.orbStates[orbStatus];

  return (
    <div className="flex h-full w-full flex-col justify-between px-3.5 pt-1.5 pb-1.5 text-white select-none">
      {/* Header Row */}
      <div className="flex items-center justify-between">
        <div>
          <p className="font-sans text-[13px] font-bold tracking-tight text-white">
            {phoneMockup.appTitle}
          </p>
          <p className="text-[9px] font-medium text-slate-300/80">{phoneMockup.monthLabel}</p>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.07] px-2 py-0.5 text-[9px] font-medium text-white/95">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${ORB_STATUS_DOT[orbStatus]}`}
          />
          {activeState.statusText}
        </span>
      </div>

      {/* Central Status Orb Viewport */}
      <div
        className="relative my-auto flex h-[126px] w-full items-center justify-center rounded-full transition-all duration-500"
        style={{ backgroundImage: ORB_BACKDROP_GLOW[orbStatus] }}
      >
        {orbSlot ? (
          <div className="relative h-[120px] w-[120px]">{orbSlot}</div>
        ) : (
          <StatusOrb status={orbStatus} size="md" />
        )}
      </div>

      {/* Bottom Telemetry Cards */}
      <div className="space-y-2">
        <div className="rounded-[14px] border border-cobalt-bright/30 bg-navy-lighter/95 px-3 py-2.5 shadow-[0_6px_18px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9.5px] font-medium tracking-wide text-slate-300">
                {phoneMockup.safeToSpendLabel}
              </p>
              <p className="mt-0.5 text-[22px] font-extrabold leading-none tracking-tight text-white tabular-nums">
                {activeState.amount}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="h-6 w-6 shrink-0 rounded-full ring-2 ring-white/15 transition-all duration-500"
              style={{ backgroundImage: STATUS_ORB_GRADIENTS[orbStatus] }}
            />
          </div>
          <p className="mt-1.5 text-[9px] font-medium text-slate-300/90 tabular-nums">
            {activeState.pace}
          </p>
        </div>

        <div className="rounded-[12px] bg-white px-3 py-2 text-navy shadow-sm">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-semibold text-navy">{activeState.recentMerchant}</span>
            <span className="font-bold text-navy tabular-nums">{activeState.recentAmount}</span>
          </div>
          <div className="mt-1 flex items-center justify-between border-t border-navy/10 pt-1 text-[8.5px] text-navy-muted">
            <span>{phoneMockup.salaryDayLabel}</span>
            <span className="font-semibold text-navy">{phoneMockup.salaryDayValue}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LeftPhoneScreen() {
  const { phoneMockup } = COPY.hero;

  return (
    <div className="flex h-full w-full flex-col justify-between px-3.5 pt-2 pb-1.5 text-navy select-none">
      <div className="my-auto flex flex-col items-center text-center">
        <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl border border-cobalt/20 bg-cobalt-soft text-cobalt shadow-xs">
          <svg
            width="20"
            height="20"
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
        <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-mint-light/70 px-2 py-0.5 text-[8.5px] font-semibold text-navy">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint-dark" />
          On-device check
        </span>
        <p className="text-[11px] font-bold leading-snug text-navy">
          {phoneMockup.permissionTitle}
        </p>
        <p className="mt-1.5 text-[9px] leading-relaxed text-navy-muted">
          {phoneMockup.permissionBody}
        </p>
      </div>

      <div className="space-y-1.5">
        <div className="rounded-pill bg-cobalt py-1.5 text-center text-[10px] font-semibold text-white shadow-xs">
          {phoneMockup.allowButton}
        </div>
        <div className="rounded-pill border border-navy/15 bg-white py-1 text-center text-[9.5px] font-medium text-navy-muted">
          {phoneMockup.skipButton}
        </div>
      </div>
    </div>
  );
}

export function RightPhoneScreen({ orbStatus }: { orbStatus: OrbStatus }) {
  const { phoneMockup } = COPY.hero;
  const activeState = phoneMockup.orbStates[orbStatus];

  return (
    <div className="flex h-full w-full flex-col justify-between px-3.5 pt-2 pb-1.5 text-navy select-none">
      <div className="my-auto space-y-2">
        <div className="rounded-[12px] border border-navy/10 bg-white px-3 py-2 shadow-xs">
          <p className="text-[9px] font-medium text-navy-muted">
            {phoneMockup.monthlyIncomeLabel}
          </p>
          <p className="mt-0.5 text-[13px] font-bold text-navy tabular-nums">
            {phoneMockup.monthlyIncomeValue}
          </p>
        </div>

        <div className="rounded-[12px] border border-navy/10 bg-white px-3 py-2 shadow-xs">
          <p className="text-[9px] font-medium text-navy-muted">
            {phoneMockup.fixedBillsLabel}
          </p>
          <p className="mt-0.5 text-[13px] font-bold text-navy tabular-nums">
            {phoneMockup.fixedBillsValue}
          </p>
        </div>

        <div className="flex items-center justify-between rounded-[12px] border border-navy/12 bg-white px-3 py-2 shadow-xs">
          <div>
            <p className="text-[8.5px] font-medium text-navy-muted">
              {phoneMockup.safeToSpendLabel}
            </p>
            <p className="mt-0.5 text-[14px] font-extrabold text-navy tabular-nums">
              {activeState.amount}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="h-5 w-5 rounded-full transition-all duration-500"
            style={{ backgroundImage: STATUS_ORB_GRADIENTS[orbStatus] }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between rounded-full border border-navy/8 bg-white/80 px-2.5 py-1 text-[9px] font-medium text-navy-muted">
        <span>{activeState.statusText}</span>
        <span className="inline-flex items-center gap-1">
          <span className={`h-1.5 w-1.5 rounded-full ${ORB_STATUS_DOT[orbStatus]}`} />
          <span>{phoneMockup.livePreviewLabel}</span>
        </span>
      </div>
    </div>
  );
}
