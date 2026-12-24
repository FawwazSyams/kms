export type AnalyticsEventName =
  | "play_profile_video"
  | "click_shopee_product"
  | "click_fallback_marketplace"
  | "click_whatsapp_cta"
  | "submit_rfq_form";

export interface AnalyticsPayload {
  label?: string;
  slug?: string;
  brand?: string;
  channel?: string;
  page?: string;
  category?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, unknown>
    ) => void;
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, unknown> }
    ) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  payload: AnalyticsPayload = {}
): void {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, unknown> = { ...payload };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...cleanParams });
  }

  if (typeof window.plausible === "function") {
    window.plausible(eventName, { props: cleanParams });
  }

  if (process.env.NODE_ENV === "development") {
    console.info(`[analytics] ${eventName}`, cleanParams);
  }
}
