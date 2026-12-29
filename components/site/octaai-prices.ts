// Shared by the server render and the browser refresh, so both format prices the same way.
export type Price = { label: string; unit: string; usd: number; per: number };
export type Model = { id: string; name: string; prices: Price[]; context_tokens: number | null; tasks: string[]; description: string };

export const NETWORK_URL = "https://api.octa.space/network";

// Not models to pick from: Stitch is our own tool for joining clips, and embedding models don't write text.
export const listed = (m: Model) => !m.tasks.includes("stitch") && !/stitch|embedding/i.test(`${m.id} ${m.name}`) && !(m.tasks.includes("embed") && !m.tasks.includes("chat"));

export const inGroup = (catalog: Model[], tasks: string[]) => catalog.filter((m) => m.tasks.some((t) => tasks.includes(t)));

export const amount = ({ usd, unit }: Price) =>
  unit === "token" && usd >= 0.01 ? `$${usd.toFixed(2)}` : `$${Number(usd.toFixed(5))}`;

export function price(p: Price) {
  if (p.per === 1_000_000) return `${amount(p)} / 1M ${p.unit}s`;
  if (p.per === 60) return `${amount(p)} / minute`;
  return `${amount(p)} / ${p.unit}`;
}

// The lowest price of a kind.
export function cheapest(models: Model[], t: (english: string) => string) {
  const [low] = models
    // SD Turbo is described in the catalog as a small model for tests, so it sets no headline price.
    .filter((m) => m.id !== "stabilityai/sd-turbo")
    .flatMap((m) => m.prices.filter((p) => p.label === "Output tokens" || (p.unit !== "token" && p.unit !== "fetch")))
    .sort((a, b) => a.usd / a.per - b.usd / b.per);
  if (!low) return t("Pricing in AI Studio");
  return `${t("from")} ${price(low).replace(/ \/ 1M tokens$/, ` / 1M ${t("output tokens")}`)}`;
}
