declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Push a structured analytics event to Google Tag Manager (dataLayer) and Meta Pixel
 * without throwing if blockers or SSR are active. Skips admin routes automatically.
 */
export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const { pathname, hostname } = window.location;
  if (pathname.startsWith("/admin") || hostname === "admin.7wingsimmigration.com") return;

  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
  } catch {
    // ignore analytics push errors
  }
}
