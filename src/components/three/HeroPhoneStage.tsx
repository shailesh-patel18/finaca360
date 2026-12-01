"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { COPY } from "@/content/copy";
import type { OrbStatus } from "@/components/ui";
import { cn } from "@/lib/utils";
import { HeroPhoneFallback } from "./HeroPhoneFallback";

const HeroPhoneCanvas = dynamic(() => import("./HeroPhoneCanvas"), {
  ssr: false,
});

function hasWebGLContext(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const PILL_DOT_COLOR: Record<OrbStatus, string> = {
  mint: "bg-mint-dark",
  amber: "bg-amberOrb-dark",
  coral: "bg-coral-dark",
};

export function HeroPhoneStage() {
  const [orbStatus, setOrbStatus] = React.useState<OrbStatus>("mint");
  const [isDesktop, setIsDesktop] = React.useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);
  const [webglSupported, setWebglSupported] = React.useState(false);
  const [is3DReady, setIs3DReady] = React.useState(false);
  const [isInView, setIsInView] = React.useState(true);
  const [webglFailed, setWebglFailed] = React.useState(false);

  const stageRef = React.useRef<HTMLDivElement | null>(null);

  // Detect desktop viewport (>= 768px), reduced motion, and probe WebGL only on desktop
  React.useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateState = () => {
      const desktop = desktopQuery.matches;
      const reduced = motionQuery.matches;
      setIsDesktop(desktop);
      setPrefersReducedMotion(reduced);
      if (desktop && !reduced) {
        setWebglSupported((prev) => prev || hasWebGLContext());
      }
    };

    updateState();
    desktopQuery.addEventListener("change", updateState);
    motionQuery.addEventListener("change", updateState);
    return () => {
      desktopQuery.removeEventListener("change", updateState);
      motionQuery.removeEventListener("change", updateState);
    };
  }, []);

  // Pause R3F frameloop when hero stage leaves viewport
  React.useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const shouldRender3D =
    isDesktop && !prefersReducedMotion && webglSupported && !webglFailed;

  const activeMode = shouldRender3D && is3DReady ? "3d" : "fallback";

  return (
    <div ref={stageRef} className="relative flex flex-col items-center">
      {/* Soft cobalt radial ambient glow behind phones */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[min(340px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[480px] sm:w-[480px]"
        style={{
          background:
            "radial-gradient(circle, rgba(6,41,182,0.16) 0%, rgba(122,162,255,0.12) 40%, transparent 72%)",
        }}
      />

      {/* Reserved-height stage container to prevent CLS */}
      <div
        data-testid="hero-phone-stage"
        data-render-mode={activeMode}
        className="relative w-full min-h-[340px] overflow-hidden md:h-[490px] lg:h-[520px]"
      >
        {/* Static fallback shown immediately & for mobile / reduced-motion / WebGL-disabled */}
        <div
          className={cn(
            "transition-opacity duration-300 md:absolute md:inset-0 md:flex md:items-center md:justify-center",
            shouldRender3D && is3DReady
              ? "md:pointer-events-none md:opacity-0"
              : "opacity-100"
          )}
        >
          <HeroPhoneFallback orbStatus={orbStatus} />
        </div>

        {/* Lazy-loaded R3F 3D Canvas on desktop when WebGL and motion are enabled */}
        {shouldRender3D && (
          <div
            className={cn(
              "hidden h-full w-full transition-opacity duration-500 md:block",
              is3DReady ? "opacity-100" : "opacity-0"
            )}
          >
            <WebGLErrorBoundary onError={() => setWebglFailed(true)}>
              <HeroPhoneCanvas
                orbStatus={orbStatus}
                isInView={isInView}
                onReady={() => setIs3DReady(true)}
              />
            </WebGLErrorBoundary>
          </div>
        )}
      </div>

      {/* Interactive Status Orb selector */}
      <div
        role="group"
        aria-label={COPY.hero.orbControls.ariaLabel}
        className="relative z-20 mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-pill border border-navy/10 bg-white/95 p-1.5 shadow-soft"
      >
        {COPY.hero.orbControls.states.map((state) => {
          const isSelected = orbStatus === state.id;

          return (
            <button
              key={state.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setOrbStatus(state.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-pill px-3.5 py-1.5 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-1",
                isSelected
                  ? "bg-cobalt text-white shadow-sm"
                  : "text-navy-muted hover:bg-ice hover:text-cobalt"
              )}
            >
              <span
                aria-hidden="true"
                className={cn("h-2.5 w-2.5 rounded-full", PILL_DOT_COLOR[state.id])}
              />
              <span>{state.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
