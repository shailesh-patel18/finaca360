"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { WAITLIST_UPDATED_EVENT } from "@/components/ui/LiveWaitlistCounter";
import { track } from "@/lib/analytics";
import { captureAttributionOnLoad } from "@/lib/attribution";
import type { WaitlistSuccessPayload } from "./WaitlistForm";

const WaitlistModal = dynamic(
  () => import("./WaitlistModal").then((mod) => mod.WaitlistModal),
  { ssr: false }
);

const SuccessModal = dynamic(
  () => import("./SuccessModal").then((mod) => mod.SuccessModal),
  { ssr: false }
);

export interface WaitlistContextValue {
  isOpen: boolean;
  source: string;
  loadedAt: number;
  openWaitlist: (source?: string) => void;
  closeWaitlist: () => void;
  openSuccess: (result: WaitlistSuccessPayload) => void;
}

const WaitlistContext = React.createContext<WaitlistContextValue | null>(null);

function ScrollDepthTracker() {
  React.useEffect(() => {
    const fired = new Set<number>();
    const thresholds = [25, 50, 75, 100] as const;

    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const percent = Math.round((window.scrollY / docHeight) * 100);
      for (const depth of thresholds) {
        if (percent >= depth && !fired.has(depth)) {
          fired.add(depth);
          track("scroll_depth", { depth });
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return null;
}

export function WaitlistProvider({ children }: { children: React.ReactNode }) {
  const [isWaitlistOpen, setIsWaitlistOpen] = React.useState(false);
  const [hasMountedModals, setHasMountedModals] = React.useState(false);
  const [source, setSource] = React.useState("cta");
  const [loadedAt, setLoadedAt] = React.useState<number>(0);
  const [successResult, setSuccessResult] =
    React.useState<WaitlistSuccessPayload | null>(null);

  const triggerElementRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    setLoadedAt(Date.now());
    const timer = window.setTimeout(() => {
      captureAttributionOnLoad();
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  const restoreFocus = React.useCallback(() => {
    const trigger = triggerElementRef.current;
    triggerElementRef.current = null;
    if (trigger && typeof trigger.focus === "function") {
      window.setTimeout(() => trigger.focus(), 20);
    }
  }, []);

  const openWaitlist = React.useCallback((triggerSource = "cta") => {
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      triggerElementRef.current = document.activeElement;
    }
    setSource(triggerSource);
    setHasMountedModals(true);
    setSuccessResult(null);
    setIsWaitlistOpen(true);
    track("waitlist_open", { source: triggerSource });
  }, []);

  const closeWaitlist = React.useCallback(() => {
    setIsWaitlistOpen(false);
    restoreFocus();
  }, [restoreFocus]);

  const openSuccess = React.useCallback((result: WaitlistSuccessPayload) => {
    if (
      !triggerElementRef.current &&
      typeof document !== "undefined" &&
      document.activeElement instanceof HTMLElement
    ) {
      triggerElementRef.current = document.activeElement;
    }
    setHasMountedModals(true);
    setIsWaitlistOpen(false);
    setSuccessResult(result);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(WAITLIST_UPDATED_EVENT));
    }
  }, []);

  const closeSuccess = React.useCallback(() => {
    setSuccessResult(null);
    restoreFocus();
  }, [restoreFocus]);

  const value = React.useMemo(
    () => ({
      isOpen: isWaitlistOpen,
      source,
      loadedAt,
      openWaitlist,
      closeWaitlist,
      openSuccess,
    }),
    [isWaitlistOpen, source, loadedAt, openWaitlist, closeWaitlist, openSuccess]
  );

  return (
    <WaitlistContext.Provider value={value}>
      <ScrollDepthTracker />
      {children}
      {hasMountedModals && (
        <>
          <WaitlistModal
            isOpen={isWaitlistOpen}
            source={source}
            loadedAt={loadedAt}
            onClose={closeWaitlist}
            onSuccess={openSuccess}
          />
          <SuccessModal
            isOpen={Boolean(successResult)}
            referralCode={successResult?.referralCode ?? null}
            position={successResult?.position ?? null}
            welcomeEmailSent={Boolean(successResult?.welcomeEmailSent)}
            onClose={closeSuccess}
          />
        </>
      )}
    </WaitlistContext.Provider>
  );
}

export function useWaitlist(): WaitlistContextValue {
  const context = React.useContext(WaitlistContext);
  if (!context) {
    throw new Error("useWaitlist must be used within a WaitlistProvider");
  }
  return context;
}
