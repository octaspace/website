"use client";

import { heading } from "@/components/site/gpu-extra";
import { useEffect, useState } from "react";

import { gpuT } from "@/components/site/gpu-copy";
import type { Locale } from "@/lib/i18n";
import { linkTarget } from "@/lib/utils";
import { getOctaNetworkSnapshot, type GpuStat } from "@/lib/octa-network";

let snapshot: ReturnType<typeof getOctaNetworkSnapshot> | undefined;

// The page is static, so fetch current prices once it loads (shared by every block below).
function useGpus(initial: GpuStat[], match: string) {
  const [gpus, setGpus] = useState(initial);
  useEffect(() => {
    (snapshot ??= getOctaNetworkSnapshot()).then((s) => {
      if (s.gpus.length) setGpus(s.gpus);
    });
  }, []);
  return gpus.filter((g) => g.model.includes(match));
}

const lowest = (offers: GpuStat[]) => {
  const prices = offers.flatMap((g) => (g.price === null ? [] : [g.price]));
  return prices.length ? Math.min(...prices) : null;
};

/** Marketplace link filtered to these models, e.g. "H100 80GB HBM3" becomes h100-hbm3. */
function marketplaceUrl(href: string, offers: GpuStat[]) {
  if (!offers.length) return href;
  const url = new URL(href);
  for (const { model } of offers) {
    const slug = model
      .toLowerCase()
      .replace(/^nvidia\s+|geforce\s+|\b\d+\s?gb\b/g, "")
      .trim()
      .replace(/[^a-z0-9]+/g, "-");
    url.searchParams.append("filters[marketplace_nodes][gpu_models][]", slug);
  }
  return url.toString();
}

// White on the dark page: the clearest action without adding more brand colour.
const cta = "inline-flex h-12 items-center justify-center rounded-lg bg-foreground px-7 text-base font-semibold text-background transition-colors hover:bg-foreground/85 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

export function GpuRentButton({ initial, match, href, name, className, locale }: { initial: GpuStat[]; match: string; href: string; name: string; className?: string; locale: Locale }) {
  const url = marketplaceUrl(href, useGpus(initial, match));
  return (
    <a href={url} {...linkTarget(url)} className={`${cta} ${className ?? ""}`}>{gpuT(locale)("Rent {name} now", { name })}</a>
  );
}

export function GpuHeadline({ initial, match, name, className, locale }: { initial: GpuStat[]; match: string; name: string; className: string; locale: Locale }) {
  const t = gpuT(locale);
  const low = lowest(useGpus(initial, match));
  return (
    <div>
    <h1 className={className}>
      <span className="block text-2xl tracking-normal sm:text-3xl">{heading[locale][0]}</span>{" "}
      <span className="block text-[clamp(2.5rem,11vw,4.75rem)] leading-none whitespace-nowrap lg:text-6xl xl:text-[4.75rem]">{name}</span>{" "}
      <span className="block text-2xl tracking-normal sm:text-3xl">{heading[locale][1]}</span>
    </h1>
      {low !== null && (
        <p className="text-muted-foreground mt-5 flex items-baseline gap-3 text-xl font-medium">
          {t("from")}
          <span className="text-brand text-6xl font-semibold tracking-tight tabular-nums sm:text-7xl">${low.toFixed(2)}</span>
          {t("per hour")}
        </p>
      )}
    </div>
  );
}

export function GpuAvailability({ initial, match, locale }: { initial: GpuStat[]; match: string; locale: Locale }) {
  const offers = useGpus(initial, match);
  if (!offers.length) return null;
  const free = offers.reduce((n, g) => n + g.available, 0);
  const total = offers.reduce((n, g) => n + g.total, 0);
  return (
    <p className="flex items-center gap-2 text-sm tabular-nums">
      <span className={`size-2 rounded-full ${free ? "bg-brand shadow-[0_0_10px_var(--brand)]" : "bg-muted-foreground"}`} />
      {gpuT(locale)("{free} of {total} GPUs free on the marketplace", { free, total })}
    </p>
  );
}

function Choice({ label, options, value, onChange }: { label: string; options: [string, number][]; value: number; onChange: (v: number) => void }) {
  return (
    <fieldset>
      <legend className="text-muted-foreground mb-2 text-sm">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([text, v]) => (
          <button key={text} type="button" aria-pressed={v === value} onClick={() => onChange(v)} className="border-border/15 aria-pressed:border-brand aria-pressed:bg-brand/15 focus-visible:ring-brand rounded-lg border px-4 py-2 text-sm outline-none focus-visible:ring-2">
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function GpuOffers({ initial, match, href, memory, locale }: { initial: GpuStat[]; match: string; href: string; memory: number; locale: Locale }) {
  const t = gpuT(locale);
  const offers = useGpus(initial, match);
  const [count, setCount] = useState(1);
  const [hours, setHours] = useState(24);

  if (!offers.length)
    return (
      <p className="text-muted-foreground text-center">
        {t("No live offers for this GPU right now.")} <a className="underline" href={href}>{t("Check the marketplace")}</a>.
      </p>
    );

  const low = lowest(offers);

  return (
    <div className="flex flex-col gap-4">
    {low !== null && (
      <div className="glass-1 border-border/10 grid gap-8 rounded-2xl border p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-col gap-5">
          <Choice label={t("GPUs")} value={count} onChange={setCount} options={[["1", 1], ["2", 2], ["4", 4], ["8", 8]]} />
          <Choice label={t("Rental time")} value={hours} onChange={setHours} options={[[t("1 hour"), 1], [t("1 day"), 24], [t("1 week"), 168], [t("30 days"), 720]]} />
        </div>
        <output className="flex flex-col md:text-right">
          <span className="text-brand text-5xl font-semibold tabular-nums">${(low * count * hours).toFixed(2)}</span>
          <span className="text-muted-foreground text-sm">{t("estimate at {price} per GPU-hour, {mem} GB in total", { price: `$${low.toFixed(2)}`, mem: count * memory })}</span>
          <a href={marketplaceUrl(href, offers)} {...linkTarget(href)} className={`${cta} mt-4`}>{t("Rent {name} now", { name: match })}</a>
        </output>
      </div>
    )}
    <ul className="glass-1 border-border/10 divide-border/10 divide-y rounded-2xl border">
      {offers.map((g) => (
        <li key={g.model}>
          <a href={marketplaceUrl(href, [g])} target="_blank" rel="noopener" className="hover:bg-foreground/[0.04] grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-6 py-5 sm:grid-cols-[1fr_14rem_8rem]">
            <span className="font-semibold">{g.label}</span>
            <span className="order-last col-span-2 flex items-center gap-3 sm:order-none sm:col-span-1">
              <span className="bg-foreground/10 h-1.5 flex-1 overflow-hidden rounded-full">
                <span className="bg-brand block h-full rounded-full shadow-[0_0_12px_var(--brand)]" style={{ width: `${g.total ? (g.available / g.total) * 100 : 0}%` }} />
              </span>
              <span className="text-muted-foreground text-xs tabular-nums">{t("{free} of {total} free", { free: g.available, total: g.total })}</span>
            </span>
            <span className="text-right tabular-nums">{g.price === null ? t("All rented") : `${t("from")} $${g.price.toFixed(2)}/${locale === "en" ? "hr" : "h"}`}</span>
          </a>
        </li>
      ))}
    </ul>
    </div>
  );
}
