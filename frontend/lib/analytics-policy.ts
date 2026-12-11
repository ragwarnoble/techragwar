import { capabilities } from "./capabilities";

export const CONSENT_KEY = "ragwar-analytics-v1";
export const GTM_ID = "GTM-WV7QHK3V";
export const GA4_ID = "G-MB318QG70K";
export const capabilitySlugs = new Set(capabilities.map(({ slug }) => slug));

export function allowedHost(host: string, protocol: string): boolean {
  return protocol === "https:" && (host === "ragwartech.com" || host === "www.ragwartech.com");
}

export function safePage(path: string): string | null {
  const normalized = path.replace(/\/$/, "") || "/";
  if (["/", "/articles", "/demo"].includes(normalized)) return normalized;
  if (/^\/articles\/[^/]+$/.test(normalized)) return "/articles/detail";
  const match = /^\/capabilities\/([^/]+)$/.exec(normalized);
  return match && capabilitySlugs.has(match[1]) ? normalized : null;
}

export function safeReferrer(referrer: string): string {
  try {
    const url = new URL(referrer);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin + "/" : "";
  } catch { return ""; }
}

export function isGranted(stored: string | null, globalPrivacyControl: boolean): boolean {
  return stored === "granted" && !globalPrivacyControl;
}
