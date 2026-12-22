// Privacy-safe analytics event hook (SRS §13).
// Never pass PII (names, emails, phones, message bodies, CVs) into trackEvent.

export type AnalyticsEvent =
  | "page_view"
  | "primary_cta_click"
  | "product_cta_click"
  | "service_enquiry_click"
  | "form_start"
  | "form_submit_success"
  | "form_submit_error"
  | "resource_download"
  | "outbound_click";

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: Record<string, string>) => void;
    plausible?: (eventName: string, options?: { props?: Record<string, string> }) => void;
  }
}

export function trackEvent(
  event: AnalyticsEvent,
  props?: Record<string, string>
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", event, props);
  } else if (typeof window.plausible === "function") {
    window.plausible(event, { props });
  }
}
