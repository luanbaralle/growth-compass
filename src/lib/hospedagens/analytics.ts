export type HospedagemEvent =
  | "click_whatsapp"
  | "form_start"
  | "form_submit"
  | "click_case"
  | "scroll_75";

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * Prepares marketing events for an existing dataLayer or gtag.
 * Sends a named event only. Does not fire a Google Ads conversion hit.
 */
export function trackHospedagemEvent(
  event: HospedagemEvent,
  params?: Record<string, string>,
) {
  if (typeof window === "undefined") return;

  const payload = {
    event,
    page: "solucoes_hospedagens",
    ...params,
  };

  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.dataLayer = analyticsWindow.dataLayer ?? [];
  analyticsWindow.dataLayer.push(payload);

  if (typeof analyticsWindow.gtag === "function") {
    analyticsWindow.gtag("event", event, {
      page: "solucoes_hospedagens",
      ...params,
    });
  }
}
