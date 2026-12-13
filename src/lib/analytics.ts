export const GA_MEASUREMENT_ID = "G-0W8TN966DZ";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackPageView(pagePath: string, pageTitle: string) {
  if (typeof window === "undefined" || !import.meta.env.PROD) {
    return;
  }

  window.gtag?.("event", "page_view", {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href,
  });
}
