"use client";

import { useEffect } from "react";

import { siteConfig } from "@/config/site";

import { destination, entry } from "./attribution";
import { readChoice, SOURCE_CONSENT } from "./consent";

const consoleOrigin = new URL(siteConfig.console.home).origin;
const now = () => Math.floor(Date.now() / 1000);

// Patch the actual link so Enter, middle-click and the context menu all work.
// Keep the original address for a later rejection and for expiring fragments.
export default function SourceParams() {
  useEffect(() => {
    const page = new URL(window.location.href);
    let rejected = readChoice() === false;
    let origin = rejected ? undefined : entry(page, document.referrer, now());
    if (page.hash.startsWith("#octa_origin=")) {
      page.hash = "";
      history.replaceState(history.state, "", page.href);
    }
    const changed = new Map<HTMLAnchorElement, string>();
    const restore = () => {
      changed.forEach((href, link) => {
        link.href = href;
      });
      changed.clear();
    };
    const answer = (event: Event) => {
      rejected = !(event as CustomEvent<boolean>).detail;
      if (rejected) {
        origin = undefined;
        restore();
      }
    };
    const passSource = (event: Event) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (rejected || readChoice() === false) return restore();
      if (link.getAttribute("href")?.startsWith("#")) return;
      const href = changed.get(link) ?? link.href;
      const target = destination(
        new URL(href),
        page,
        consoleOrigin,
        origin,
        now(),
      );
      if (target && target !== href) {
        changed.set(link, href);
        link.href = target;
      } else if (changed.delete(link)) link.href = href;
    };
    const events = ["click", "auxclick", "contextmenu"];
    events.forEach((name) => document.addEventListener(name, passSource, true));
    window.addEventListener(SOURCE_CONSENT, answer);
    return () => {
      restore();
      events.forEach((name) =>
        document.removeEventListener(name, passSource, true),
      );
      window.removeEventListener(SOURCE_CONSENT, answer);
    };
  }, []);

  return null;
}
