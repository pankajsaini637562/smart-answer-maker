// Single source of truth for the public site origin.
// Change this when a custom domain is connected.
export const SITE_URL = 'https://smartaiomr.us.ci';
export const SITE_NAME = 'Smart AI OMR Analysis';
export const HOME_TITLE = 'Smart AI OMR Analysis | Free Online NEET & JEE OMR Sheet Checker';
export const HOME_DESCRIPTION = 'Check NEET, JEE and coaching OMR practice responses online. Enter your answer key and answers manually for instant scores, negative marking and subject-wise insights.';
export const SHARE_IMAGE_URL = `${SITE_URL}/og-smart-ai-omr.jpg`;
export const SHARE_IMAGE_ALT = 'Smart AI OMR Analysis — enter OMR practice responses and check scores online';
export const CONTACT_EMAIL = 'pankajsaini636741@gmail.com';

/** Send a GA4 event if the existing Google tag is loaded. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === 'function') w.gtag('event', name, params);
}
