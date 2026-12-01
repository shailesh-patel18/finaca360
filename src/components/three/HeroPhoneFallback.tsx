import { COPY } from "@/content/copy";
import { StatusOrb, type OrbStatus } from "@/components/ui";
import { PhoneChassis } from "./PhoneChassis";
import {
  CenterPhoneScreen,
  LeftPhoneScreen,
  RightPhoneScreen,
} from "./PhoneScreens";

interface HeroPhoneFallbackProps {
  orbStatus: OrbStatus;
}

/**
 * Clean 2026 static mobile card matching modern fintech hero proportions
 * and SSR/reduced-motion desktop 3-phone hardware showcase.
 */
export function MobileBudgetPhoneCard({ orbStatus }: HeroPhoneFallbackProps) {
  const { mobilePreview, phoneMockup } = COPY.hero;
  const activeState = phoneMockup.orbStates[orbStatus];

  return (
    <div
      className="mx-auto w-full max-w-[300px] md:hidden"
      data-testid="mobile-hero-phone"
    >
      <div
        className="rounded-[34px] p-[5px] shadow-[0_24px_56px_-16px_rgba(11,27,58,0.34)]"
        style={{
          backgroundImage:
            "linear-gradient(145deg, #434E68 0%, #15213B 26%, #081022 68%, #343F57 100%)",
        }}
      >
        <div className="relative overflow-hidden rounded-[29px] bg-navy p-5 text-white ring-1 ring-black/60">
          <div className="mx-auto mb-3.5 flex h-[14px] w-[58px] items-center justify-end rounded-full bg-[#050914] px-1.5">
            <span className="h-[5px] w-[5px] rounded-full bg-[#15254B]" />
          </div>

          <div className="flex items-center justify-between text-left">
            <div>
              <p className="text-[11px] font-medium text-slate-300">
                {mobilePreview.budgetTitle}
              </p>
              <p className="mt-0.5 font-sans text-base font-bold text-white">
                {phoneMockup.appTitle}
              </p>
            </div>
            <span className="rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-0.5 text-[10px] font-medium text-white/90">
              {activeState.statusText}
            </span>
          </div>

          <div className="my-5 flex justify-center">
            <StatusOrb status={orbStatus} size="lg" />
          </div>

          <div className="rounded-xl border border-cobalt-bright/30 bg-navy-lighter/90 px-4 py-3 text-left">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-300">
                {mobilePreview.safeToSpendLabel}
              </p>
              <span className="text-[10px] font-medium text-slate-300 tabular-nums">
                {activeState.pace}
              </span>
            </div>
            <p className="mt-1 text-3xl font-extrabold tracking-tight text-white tabular-nums">
              {activeState.amount}
            </p>
          </div>

          <div className="mt-2.5 flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 text-navy">
            <span className="text-xs font-semibold">{activeState.recentMerchant}</span>
            <span className="text-xs font-bold tabular-nums">{activeState.recentAmount}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroPhoneFallback({ orbStatus }: HeroPhoneFallbackProps) {
  return (
    <>
      <MobileBudgetPhoneCard orbStatus={orbStatus} />

      <div
        className="relative hidden h-[456px] w-full max-w-[540px] items-center justify-center md:flex"
        data-testid="desktop-hero-fallback"
      >
        {/* Subtle floor ambient shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 h-7 w-[380px] rounded-full"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at center, rgba(11,27,58,0.18) 0%, transparent 70%)",
          }}
        />

        {/* Left tilted device */}
        <div className="relative z-10 -mr-10 mt-10 origin-bottom-right -rotate-[11deg] scale-[0.88] opacity-95">
          <PhoneChassis theme="light" size="hero-side">
            <LeftPhoneScreen />
          </PhoneChassis>
        </div>

        {/* Center flagship upright device */}
        <div className="relative z-30">
          <PhoneChassis theme="dark" size="hero-center">
            <CenterPhoneScreen orbStatus={orbStatus} />
          </PhoneChassis>
        </div>

        {/* Right tilted device */}
        <div className="relative z-20 -ml-10 mt-10 origin-bottom-left rotate-[11deg] scale-[0.88] opacity-95">
          <PhoneChassis theme="light" size="hero-side">
            <RightPhoneScreen orbStatus={orbStatus} />
          </PhoneChassis>
        </div>
      </div>
    </>
  );
}
