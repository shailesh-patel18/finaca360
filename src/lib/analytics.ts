export type AnalyticsEventName =
  | "cta_click"
  | "waitlist_open"
  | "waitlist_submit"
  | "waitlist_success"
  | "waitlist_error"
  | "waitlist_pain_vote"
  | "share_click"
  | "faq_open"
  | "pricing_toggle"
  | "scroll_depth";

export type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string | number | boolean> }
    ) => void;
  }
}

export function track(event: AnalyticsEventName, props?: AnalyticsPayload): void {
  if (typeof window === "undefined") return;

  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();
  if (!domain) return;

  const cleanProps: Record<string, string | number | boolean> = {};
  if (props) {
    for (const [key, value] of Object.entries(props)) {
      if (value !== undefined) {
        cleanProps[key] = value;
      }
    }
  }

  if (typeof window.plausible === "function") {
    window.plausible(event, { props: cleanProps });
  }
}
