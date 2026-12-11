declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type AnalyticsEventName =
  | 'page_view'
  | 'click_interest_form'
  | 'click_whatsapp'
  | 'select_vehicle'
  | 'search_catalog'
  | 'filter_category'
  | 'toggle_favorite'
  | 'toggle_compare'
  | 'complete_consultant'
  | 'submit_contact'
  | 'submit_sell_vehicle'
  | 'share_vehicle';

let gaInitialized = false;

export function initAnalytics(): void {
  if (typeof window === 'undefined' || gaInitialized) return;
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (!measurementId) return;

  gaInitialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {send_page_view: false});

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({event: eventName, ...params});
  }
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined') return;
  document.title = title;
  trackEvent('page_view', {
    page_path: path,
    page_title: title,
  });
}
