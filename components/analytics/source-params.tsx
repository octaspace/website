"use client";

import { useEffect } from "react";

import { siteConfig } from "@/config/site";

// Where a visitor came from, kept on the way to the console: a page opened with
// source parameters (`/?utm_source=chatgpt.com`) hands them to the link that is
// followed, to the console or to the page in another language. Without them the
// console sees only the Referer, octa.space, and its channel is
// `internal_landing` (cube docs/ACQUISITION.md).
//
// Read from the address at the moment of the click and stored nowhere, so it
// needs no consent: what the console may keep is the console's own rule.

// The console's `Acquisition::Touch::SOURCE_PARAMS`: keep in step.
const SOURCE_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "ref",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
  "ttclid",
];

function passSource(event: Event) {
  const link = (event.target as Element | null)?.closest?.("a[href]");
  if (!(link instanceof HTMLAnchorElement)) return;

  const url = new URL(link.href);
  const consoleOrigin = new URL(siteConfig.console.home).origin;
  if (url.origin !== consoleOrigin && url.origin !== window.location.origin)
    return;
  // `#pricing` and the like: not a visit
  if (link.getAttribute("href")?.startsWith("#")) return;
  // A link marked by hand keeps its own source
  if (SOURCE_PARAMS.some((name) => url.searchParams.has(name))) return;

  const here = new URLSearchParams(window.location.search);
  const found = SOURCE_PARAMS.filter((name) => here.get(name));
  if (found.length === 0) return;
  found.forEach((name) => url.searchParams.set(name, here.get(name)!));
  link.href = url.href;
}

// click: the left button and Enter; auxclick: the middle one; contextmenu:
// "Open in new tab" and "Copy link".
const EVENTS = ["click", "auxclick", "contextmenu"];

export default function SourceParams() {
  useEffect(() => {
    EVENTS.forEach((name) =>
      document.addEventListener(name, passSource, { capture: true }),
    );
    return () =>
      EVENTS.forEach((name) =>
        document.removeEventListener(name, passSource, { capture: true }),
      );
  }, []);

  return null;
}
