"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import type { Dictionary } from "@/lib/i18n";

// Google Analytics, loaded only with consent, the console's rule
// (cube docs/ACQUISITION.md, `regional` mode): outside the EEA, the UK and
// Switzerland it loads without asking; inside them, and wherever the country
// is unknown, only after Accept. A Reject or a closed page loads nothing.
//
// The country comes from Cloudflare's /cdn-cgi/trace on our own domain
// (`loc=`): the site is static, so there is no request header to read.
// Locally (no Cloudflare) the country is unknown and the banner shows.

const GA_ID = "G-CQJXWVFMH5";
const STORAGE_KEY = "octa-cookie-consent";
// Microsoft Clarity project ID (heatmaps and session recordings). Empty keeps it off.
const CLARITY_ID = "";
// Raise when the banner's text changes what is asked: older answers are
// then asked again.
const CONSENT_VERSION = 1;

// The console's `Acquisition::VisitorRegion::CONSENT_COUNTRIES`: keep in step.
const CONSENT_COUNTRIES = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "IS",
  "LI",
  "NO",
  "GB",
  "CH",
  "GF",
  "GP",
  "MQ",
  "RE",
  "YT",
  "MF",
  "AX",
  "GI",
  "JE",
  "GG",
  "IM",
]);

// The footer's "Cookie settings" sends this to open the banner again.
export const OPEN_COOKIE_SETTINGS = "octa:cookie-settings";

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  octaGaLoaded?: boolean;
} & Record<string, unknown>;

const gtagWindow = () => window as unknown as GtagWindow;

export const SOURCE_CONSENT = "octa:source-consent";

export function readChoice(): boolean | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    return saved?.v === CONSENT_VERSION && typeof saved.analytics === "boolean"
      ? saved.analytics
      : null;
  } catch {
    return null;
  }
}

function saveChoice(analytics: boolean) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: CONSENT_VERSION, analytics, at: Date.now() }),
    );
  } catch {
    // Private mode: the answer lasts for this page only.
  }
}

// Fails closed: no answer, an error or an unplaced visitor all need consent.
async function needsConsent(): Promise<boolean> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2000);
  try {
    const response = await fetch("/cdn-cgi/trace", {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!response.ok) return true;
    const loc = /^loc=([A-Z0-9]{2})$/m.exec(await response.text())?.[1];
    if (!loc || loc === "XX" || loc === "T1") return true;
    return CONSENT_COUNTRIES.has(loc);
  } catch {
    return true;
  } finally {
    clearTimeout(timeout);
  }
}

// Same rule as Google Analytics: this only runs where loadAnalytics() does.
function loadClarity() {
  const w = gtagWindow();
  if (!CLARITY_ID || w.clarity) return;
  const clarity = (...args: unknown[]) => ((clarity as { q?: unknown[] }).q ??= []).push(args);
  w.clarity = clarity;
  clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  document.head.appendChild(script);
}

function loadAnalytics() {
  const w = gtagWindow();
  loadClarity();
  w[`ga-disable-${GA_ID}`] = false;
  if (w.octaGaLoaded) return;
  w.octaGaLoaded = true;

  w.dataLayer = w.dataLayer || [];
  // gtag.js reads the `arguments` object itself, not an array.
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

// After a Reject that follows an Accept: stop sending and drop GA's cookies.
function stopAnalytics() {
  gtagWindow()[`ga-disable-${GA_ID}`] = true;
  (gtagWindow().clarity as ((...args: unknown[]) => void) | undefined)?.("consent", false);
  const host = window.location.hostname;
  const domains = [host, `.${host.replace(/^www\./, "")}`];
  document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) => name === "_ga" || name.startsWith("_ga_"))
    .forEach((name) => {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      domains.forEach((domain) => {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
      });
    });
}

// Our other products and the docs: AI Studio, the installation guide and so on.
function trackProductClick(w: GtagWindow, link: HTMLAnchorElement, url: URL) {
  if (!url.hostname.endsWith(".octa.space")) return;
  w.gtag!("event", url.hostname.startsWith("docs.") ? "docs_click" : "product_click", {
    placement:
      link.closest<HTMLElement>("[data-placement]")?.dataset.placement ??
      link.closest<HTMLElement>("section[id]")?.id ??
      "other",
    link_url: link.href.split(/[?#]/)[0],
  });
}

// One event per page when someone tries a calculator. No values are sent.
function trackCalculators() {
  const used = new Set<string>();
  const onChange = (event: Event) => {
    const w = gtagWindow();
    if (!w.octaGaLoaded || w[`ga-disable-${GA_ID}`] || !w.gtag) return;
    if (!(event.target as Element | null)?.closest?.("#calculator")) return;
    const page = window.location.pathname;
    if (used.has(page)) return;
    used.add(page);
    w.gtag("event", "calculator_use");
  };
  document.addEventListener("change", onChange, true);
  return () => document.removeEventListener("change", onChange, true);
}

// Which questions people open, to show what the pages leave unclear.
function trackQuestions() {
  const onToggle = (event: Event) => {
    const w = gtagWindow();
    if (!w.octaGaLoaded || w[`ga-disable-${GA_ID}`] || !w.gtag) return;
    const item = event.target;
    if (!(item instanceof HTMLDetailsElement) || !item.open) return;
    const question = item.querySelector("summary")?.textContent?.trim().slice(0, 100);
    w.gtag("event", "faq_open", { question });
  };
  // "toggle" does not bubble, so listen in the capture phase.
  document.addEventListener("toggle", onToggle, true);
  return () => document.removeEventListener("toggle", onToggle, true);
}

// Which link to the console was used, by its place on the page (the nearest
// `data-placement`). An event, not UTM: UTM on a link from octa.space would
// turn the console's `internal_landing` channel into `referral`.
function trackConsoleClicks() {
  const consoleHost = new URL(siteConfig.console.home).host;
  const onClick = (event: MouseEvent) => {
    const w = gtagWindow();
    if (!w.octaGaLoaded || w[`ga-disable-${GA_ID}`] || !w.gtag) return;
    const link = (event.target as Element | null)?.closest?.("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    const url = new URL(link.href);
    if (url.host !== consoleHost) {
      trackProductClick(w, link, url);
      return;
    }
    const origin = new URLSearchParams(url.hash.slice(1)).get("octa_origin");
    const placement =
      link.closest<HTMLElement>("[data-placement]")?.dataset.placement ??
      link.closest<HTMLElement>("section[id]")?.id ??
      "other";
    w.gtag("event", "console_click", {
      placement,
      // Aggregate delivery diagnostics only. Keep the referring host and
      // website visit time out of the GA click payload.
      website_origin:
        origin === null ? "absent" : origin ? "external" : "unknown",
      link_url: link.href.split(/[?#]/)[0],
      link_text: link.textContent?.trim().slice(0, 100),
    });
  };
  document.addEventListener("click", onClick, { capture: true });
  return () =>
    document.removeEventListener("click", onClick, { capture: true });
}

export default function CookieConsent({ t }: { t: Dictionary["consent"] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const choice = readChoice();
    if (choice === true) loadAnalytics();
    if (choice === null) {
      needsConsent().then((needed) => {
        if (cancelled) return;
        if (needed) setOpen(true);
        else loadAnalytics();
      });
    }

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    const untrack = trackConsoleClicks();
    const untrackCalculators = trackCalculators();
    const untrackQuestions = trackQuestions();
    return () => {
      cancelled = true;
      window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
      untrack();
      untrackCalculators();
      untrackQuestions();
    };
  }, []);

  const answer = (analytics: boolean) => {
    saveChoice(analytics);
    window.dispatchEvent(
      new CustomEvent(SOURCE_CONSENT, { detail: analytics }),
    );
    if (analytics) loadAnalytics();
    else stopAnalytics();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="region"
      aria-label={t.label}
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl"
    >
      <div className="bg-background/95 border-border dark:border-border/15 flex flex-col gap-4 rounded-xl border p-4 shadow-lg backdrop-blur-lg sm:flex-row sm:items-center">
        <p className="text-muted-foreground text-sm">
          {t.text}{" "}
          <a
            href={siteConfig.links.privacy}
            target="_blank"
            rel="noopener"
            className="text-foreground underline underline-offset-4"
          >
            {t.privacy}
          </a>
          .
        </p>
        {/* Rejecting is as easy as accepting: the same button, side by side. */}
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" onClick={() => answer(false)}>
            {t.reject}
          </Button>
          <Button variant="outline" onClick={() => answer(true)}>
            {t.accept}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
      className={className}
    >
      {label}
    </button>
  );
}
