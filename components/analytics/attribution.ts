// Keep in step with cube's `Acquisition::WebsiteOrigin::LANDINGS`, which ignores
// the origin of a visitor who came through a page it does not know.
// The only public entry pages of the static export. Do not forward arbitrary
// paths, queries, or the path of the referring page.
const LOCALES = ["", "/de", "/it", "/ru", "/uk", "/zh"];
// Every page under app/. Add new ones here, and to cube's list.
const PAGES = [
  "", "/ai-agents", "/ai-fine-tuning", "/ai-inference", "/comfyui",
  "/gpu-marketplace", "/gpu-mining", "/gpu/h100", "/gpu/rtx-4090", "/gpu/rtx-5090",
  "/gpu/rtx-pro-6000", "/host-gpu", "/persistent-storage",
];
const LANDINGS = LOCALES.flatMap((locale) => PAGES.map((page) => locale + page || "/"));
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
const PREFIX = "#octa_origin=";
const TTL = 3600;

function externalHost(referrer: string) {
  try {
    const url = new URL(referrer);
    const host = url.hostname.toLowerCase().replace(/^www\.|\.$/g, "");
    if (!["https:", "http:"].includes(url.protocol)) return "";
    if (host === "octa.space" || host.endsWith(".octa.space")) return "";
    return /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(
      host,
    ) && host.length <= 253
      ? host
      : "";
  } catch {
    return "";
  }
}

function sameOrigin(referrer: string, page: URL) {
  try {
    return new URL(referrer).origin === page.origin;
  } catch {
    return false;
  }
}

export function entry(page: URL, referrer: string, now: number) {
  const landing = page.pathname.replace(/\/$/, "") || "/";
  if (!LANDINGS.includes(landing)) return;

  // A language switch crosses root layouts (a full page load). Carry the
  // first page and its clock through it without writing browser storage.
  if (page.hash.startsWith(PREFIX) && page.hash.length <= 512) {
    const params = new URLSearchParams(page.hash.slice(1));
    const first = params.get("landing");
    const at = Number(params.get("at"));
    const host = params.get("octa_origin") || "";
    if (
      first &&
      LANDINGS.includes(first) &&
      Number.isInteger(at) &&
      at <= now &&
      now - at <= TTL &&
      (!host || externalHost("https://" + host) === host) &&
      sameOrigin(referrer, page)
    )
      return { host, landing: first, at };
  }
  return { host: externalHost(referrer), landing, at: now };
}

export function destination(
  url: URL,
  page: URL,
  consoleOrigin: string,
  origin: ReturnType<typeof entry>,
  now: number,
) {
  if (url.origin !== consoleOrigin && url.origin !== page.origin) return;
  if (url.username || url.password || url.hash.startsWith(PREFIX)) return;
  if (url.origin === page.origin && !LANDINGS.includes(url.pathname)) return;
  if (SOURCE_PARAMS.some((key) => url.searchParams.has(key))) return;

  for (const key of SOURCE_PARAMS) {
    const value = page.searchParams.get(key);
    if (value) url.searchParams.set(key, value);
  }
  if (origin && now - origin.at <= TTL) {
    const fragment = new URLSearchParams({
      octa_origin: origin.host,
      landing: origin.landing,
      at: String(origin.at),
    });
    if (url.hash) fragment.set("anchor", url.hash.slice(1));
    url.hash = fragment.toString();
  }
  return url.href;
}
