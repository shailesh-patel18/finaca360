export interface AttributionData {
  referredBy?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  landingPath?: string;
  referrer?: string;
  device?: string;
  locale?: string;
}

const STORAGE_KEY = "finaca_attribution";

function detectDevice(width: number): "mobile" | "tablet" | "desktop" {
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}

export function captureAttributionOnLoad(): AttributionData {
  if (typeof window === "undefined") return {};

  let stored: AttributionData = {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      stored = JSON.parse(raw) as AttributionData;
    }
  } catch {
    stored = {};
  }

  const params = new URLSearchParams(window.location.search);
  const next: AttributionData = {
    referredBy: params.get("ref")?.trim() || stored.referredBy,
    utmSource: params.get("utm_source")?.trim() || stored.utmSource,
    utmMedium: params.get("utm_medium")?.trim() || stored.utmMedium,
    utmCampaign: params.get("utm_campaign")?.trim() || stored.utmCampaign,
    landingPath: stored.landingPath || window.location.pathname,
    referrer: stored.referrer || document.referrer || undefined,
    device: detectDevice(window.innerWidth),
    locale: navigator.language || stored.locale,
  };

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota/privacy mode errors
  }

  return next;
}

export function getStoredAttribution(): AttributionData {
  if (typeof window === "undefined") return {};

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as AttributionData;
    }
  } catch {
    // Ignore storage access errors
  }

  return captureAttributionOnLoad();
}
