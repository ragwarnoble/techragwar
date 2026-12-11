"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { allowedHost, capabilitySlugs, CONSENT_KEY, GA4_ID, GTM_ID, isGranted, safePage, safeReferrer } from "../lib/analytics-policy";

type AnalyticsWindow = Window & { dataLayer?: unknown[]; "ga-disable-G-MB318QG70K"?: boolean };
type PrivacyNavigator = Navigator & { globalPrivacyControl?: boolean };
const adsDenied = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
const enabled = process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === "true";

function privacySignal() {
  return (navigator as PrivacyNavigator).globalPrivacyControl === true;
}

function readConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

function persist(value: "granted" | "denied") {
  try { localStorage.setItem(CONSENT_KEY, value); return localStorage.getItem(CONSENT_KEY) === value; }
  catch { return false; }
}

function push(value: unknown) {
  const w = window as AnalyticsWindow;
  (w.dataLayer ??= []).push(value);
}

function consentCommand(action: "default" | "update", granted: boolean) {
  // Google expects the arguments object, rather than an event object.
  function gtag(..._args: unknown[]) { push(arguments); }
  gtag("consent", action, { ...adsDenied, analytics_storage: granted ? "granted" : "denied" });
}

function stopAnalytics() {
  const w = window as AnalyticsWindow;
  w[`ga-disable-${GA4_ID}`] = true;
  if (document.getElementById("ragwar-gtm")) consentCommand("update", false);
  // Remove known first-party GA cookies on this host and the parent domain.
  for (const item of document.cookie.split(";")) {
    const name = item.split("=")[0].trim();
    if (!/^_ga(?:_[A-Za-z0-9]+)?$/.test(name)) continue;
    document.cookie = name + "=; Max-Age=0; path=/; Secure; SameSite=Lax";
    document.cookie = name + "=; Max-Age=0; path=/; domain=ragwartech.com; Secure; SameSite=Lax";
  }
}

export function WebsiteAnalytics() {
  const pathname = usePathname();
  const [available, setAvailable] = useState(false);
  const [choice, setChoice] = useState<"unset" | "granted" | "denied">("unset");
  const [error, setError] = useState("");
  const lastPath = useRef<string | null>(null);
  const previousPage = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled || !allowedHost(location.hostname, location.protocol)) return;
    setAvailable(true);
    const saved = readConsent();
    setChoice(isGranted(saved, privacySignal()) ? "granted" : saved === "denied" || privacySignal() ? "denied" : "unset");
    function sync(event: StorageEvent) {
      if (event.key !== CONSENT_KEY && event.key !== null) return;
      if (!isGranted(readConsent(), privacySignal())) {
        stopAnalytics();
        setChoice("denied");
      }
      // A grant in another tab does not start tracking this tab automatically.
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!available || choice !== "granted" || !isGranted(readConsent(), privacySignal())) return;
    const page = safePage(pathname);
    if (!page) { lastPath.current = null; return; }
    const w = window as AnalyticsWindow;
    const pageLocation = location.origin + page;
    const pageReferrer = previousPage.current ?? safeReferrer(document.referrer);
    if (!document.getElementById("ragwar-gtm")) {
      w[`ga-disable-${GA4_ID}`] = false;
      consentCommand("default", false);
      consentCommand("update", true);
      push({ page_location: pageLocation, page_referrer: pageReferrer, page_title: page });
      push({ "gtm.start": Date.now(), event: "gtm.js" });
      const script = document.createElement("script");
      script.id = "ragwar-gtm";
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
      document.head.appendChild(script);
    }
    if (lastPath.current !== pathname) {
      push({ event: "ragwar_page_view", page_location: pageLocation, page_referrer: pageReferrer, page_title: page });
      lastPath.current = pathname;
      previousPage.current = pageLocation;
    }

    function track(event: Event) {
      if (!isGranted(readConsent(), privacySignal())) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (event.type === "toggle") {
        if (target instanceof HTMLDetailsElement && target.open && target.closest("#assistant-evaluation")) {
          push({ event: "evaluation_framework_view" });
        }
        return;
      }
      const link = target.closest("a");
      if (!link) return;
      const capability = link.dataset.analyticsCapability;
      if (capability && capabilitySlugs.has(capability)) {
        push({ event: "service_card_click", capability });
      } else if (link.protocol === "mailto:") {
        push({ event: "contact_click" });
      } else if ((link.protocol === "https:" || link.protocol === "http:") && link.origin !== location.origin) {
        // No destination URL, link text, email address, query string or form values.
        push({ event: "outbound_click" });
      }
    }
    document.addEventListener("click", track, true);
    document.addEventListener("toggle", track, true);
    return () => {
      document.removeEventListener("click", track, true);
      document.removeEventListener("toggle", track, true);
    };
  }, [available, choice, pathname]);

  function update(granted: boolean) {
    if (granted && privacySignal()) {
      setError("Your browser privacy preference prevents analytics.");
      return;
    }
    const saved = persist(granted ? "granted" : "denied");
    if (!granted) {
      stopAnalytics();
      setChoice("denied");
      if (saved && document.getElementById("ragwar-gtm")) location.reload();
    } else if (saved) {
      // A previously stopped container is never restarted in place.
      if (document.getElementById("ragwar-gtm")) { location.reload(); return; }
      setChoice("granted");
    }
    setError(saved ? "" : "Your browser could not save this choice. Analytics remains off in this tab.");
  }

  if (!available) return null;
  return (
    <aside className="analytics-preferences" aria-label="Analytics preferences">
      <p><strong>Optional website analytics</strong> — Google Analytics helps us understand visits and improve our services. Analytics is off unless you allow it. We do not use this integration for advertising. You can change your choice here at any time.</p>
      <div className="analytics-actions">
        <button type="button" onClick={() => update(true)} disabled={choice === "granted" || privacySignal()}>Allow analytics</button>
        <button type="button" onClick={() => update(false)} disabled={choice === "denied"}>Decline / turn off</button>
      </div>
      <p role="status">{error || (choice === "granted" ? "Analytics allowed." : "Analytics off.")}</p>
    </aside>
  );
}
