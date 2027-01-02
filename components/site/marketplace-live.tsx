"use client";

import { useEffect, useState } from "react";

import { gpuT } from "@/components/site/gpu-copy";
import { marketT } from "@/components/site/marketplace-copy";
import fx from "@/components/site/marketplace-fx.module.css";
import MiningGpuModel from "@/components/site/mining-gpu-model";
import StickyCta from "@/components/site/sticky-cta";
import { getOctaNetworkSnapshot, type GpuStat, type NetworkStats } from "@/lib/octa-network";
import { type Locale, localeTags } from "@/lib/i18n";
import { linkTarget } from "@/lib/utils";

type Snapshot = { network: NetworkStats | null; gpus: GpuStat[] };

const sorts = {
  "Going fast": (a: GpuStat, b: GpuStat) => Number(!a.available) - Number(!b.available) || a.available - b.available,
  Cheapest: (a: GpuStat, b: GpuStat) => a.price! - b.price!,
  "Premium": (a: GpuStat, b: GpuStat) => b.price! - a.price!,
};

// The quick list skips laptop and entry-level cards. The full marketplace still has them.
const weak = /Laptop|Mobile|Max-Q|\bRTX [345]050\b|\bRTX (A400|A500|A1000|A2000|2000 Ada)\b/i;
const amd = /\bAMD\b|Radeon|AI PRO R\d|\bRX \d{4}|Instinct/i;
const strongAmd = /AI PRO R\d|PRO W[67]\d00|\bRX (6[89]|7[789]|90)\d\d|Instinct|\bMI\d/i;
const vendorOf = (g: GpuStat) => (amd.test(g.model) ? "AMD" : /\bIntel\b|\bArc\b/i.test(g.model) ? "Intel" : "NVIDIA");
const ROWS = 7;
// Cards with their own model, as on their GPU pages. Every other card uses the default.
const modelOf = (label: string) => (/H100/.test(label) ? "/h100.glb" : /RTX PRO 6000/.test(label) ? "/pro_graphics_card.glb" : undefined);
// The cards the sticky bar takes turns showing, whenever they are free.
const popular = [/RTX 3090(?! Ti)/, /RTX 4090(?! D)/, /RTX 5090/];

// Every warning comes from the real counts. Nothing here is invented.
const status = (g: GpuStat, t: ReturnType<typeof marketT>) =>
  g.available === 0 ? t("All rented") : g.available <= 2 ? t("Only {n} left", { n: g.available }) : g.available / g.total <= 0.35 ? t("Going fast") : t("{n} free", { n: g.available });

export function LiveMarket({ initial, href, locale }: { initial: Snapshot; href: string; locale: Locale }) {
  const t = marketT(locale);
  const [{ network: stats, gpus }, setData] = useState(initial);
  const [sort, setSort] = useState<keyof typeof sorts>("Going fast");

  const [vendor, setVendor] = useState("All");
  const [turn, setTurn] = useState(0);
  const [pick, setPick] = useState<string | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTurn((n) => n + 1), 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const refresh = () => {
      if (document.hidden) return;
      getOctaNetworkSnapshot().then((s) => s.gpus.length && setData(s)).catch(() => {});
    };
    refresh();
    const id = setInterval(refresh, 30_000);
    return () => clearInterval(id);
  }, []);

  const listed = gpus.filter((g) => g.price !== null && g.total > 0 && !weak.test(g.model) && (vendorOf(g) !== "AMD" || strongAmd.test(g.model)));
  const present = ["NVIDIA", "AMD", "Intel"].filter((v) => listed.some((g) => vendorOf(g) === v));
  const ranked = listed.filter((g) => vendor === "All" || vendorOf(g) === vendor).sort(sorts[sort]);
  // The mixed view always keeps up to two AMD cards on screen.
  const keep = ranked.filter((g) => vendorOf(g) === "AMD").slice(0, vendor === "All" ? 2 : 0);
  const filler = ranked.filter((g) => !keep.includes(g)).slice(0, ROWS - keep.length);
  const rows = ranked.filter((g) => keep.includes(g) || filler.includes(g));
  const free = listed.filter((g) => g.available > 0).sort(sorts.Cheapest);
  const picks = popular.flatMap((name) => free.find((g) => name.test(g.label)) ?? []);
  // With none of those free, fall back to the three cheapest.
  const rotation = picks.length ? picks : free.slice(0, 3);
  const offer = rotation[turn % rotation.length];
  // The card on the stage: whatever the visitor points at, otherwise the popular ones take turns.
  const star = listed.find((g) => g.model === pick) ?? offer ?? rows[0];

  // A viewer stays mounted once used: rebuilding WebGL on every switch would leak contexts.
  const model = star ? modelOf(star.label) : undefined;
  const [models, setModels] = useState<(string | undefined)[]>([]);
  if (star && !models.includes(model)) setModels([...models, model]);

  return (
    <>
      {listed.length > 0 && (
        <div aria-hidden className={`${fx.ticker} border-foreground/10 w-screen overflow-hidden border-y py-3 text-sm`}>
          <div className={fx.track}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0">
                {listed.slice(0, 14).map((g) => (
                  <span key={g.model} className="flex items-center gap-2 px-6 whitespace-nowrap">
                    <span className={`size-1.5 rounded-full ${g.available ? "bg-brand" : "bg-foreground/25"}`} />
                    <strong>{g.label}</strong>
                    <span className="tabular-nums">${g.price!.toFixed(2)}{t("/hr")}</span>
                    <span className="text-muted-foreground">{status(g, t)}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      {star && (
        <div className="relative grid w-full max-w-5xl items-center gap-2 md:grid-cols-[1.4fr_1fr]">
          <div className="relative aspect-[5/3]">
            <span aria-hidden className="absolute inset-0 [background:radial-gradient(closest-side,color-mix(in_oklab,var(--brand)_32%,transparent),transparent)]" />
            <svg aria-hidden viewBox="-250 -60 500 120" className="text-brand absolute inset-x-0 bottom-0 w-full overflow-visible" fill="none" stroke="currentColor">
              <ellipse rx="230" ry="46" opacity=".2" />
              <ellipse rx="170" ry="34" opacity=".45" strokeDasharray="2 8" />
              <ellipse rx="110" ry="22" opacity=".8" fill="currentColor" fillOpacity=".14" />
            </svg>
            {models.map((src) => (
              // Parked off screen, a viewer keeps its size and stops drawing.
              <div key={src ?? "default"} aria-hidden={src !== model} className={`absolute inset-0 ${src === model ? "" : "-translate-x-[300vw]"}`}>
                <MiningGpuModel src={src} autoOrient={Boolean(src)} zoom={1.08} />
              </div>
            ))}
            {model === "/h100.glb" && (
              <a href="https://sketchfab.com/3d-models/gpu-a18beb963ad1434db56bad6d911daedb" target="_blank" rel="noopener" className="text-muted-foreground absolute right-0 bottom-0 text-[10px] underline">
                {gpuT(locale)("3D model")}: SCAYLE, CC BY 4.0, {gpuT(locale)("modified")}
              </a>
            )}
          </div>
          <div key={star.model} className="relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl p-4 text-center md:items-start md:text-left">
            <span aria-hidden className={fx.sweep} />
            <strong className="text-3xl font-semibold tracking-tight sm:text-4xl">{star.label}</strong>
            <p className="tabular-nums"><span className="text-brand text-6xl font-semibold tracking-tight sm:text-7xl">${star.price!.toFixed(2)}</span><span className="text-muted-foreground">{t("/hr")}</span></p>
            <p className="flex items-center gap-2 text-sm font-semibold"><span className="bg-brand size-2 rounded-full motion-safe:animate-pulse" />{status(star, t)}</p>
            <a href={href} {...linkTarget(href)} className="bg-foreground text-background hover:bg-foreground/90 inline-flex min-h-12 items-center rounded-lg px-9 font-semibold">{star.available ? t("Rent →") : t("View →")}</a>
          </div>
        </div>
      )}
      <div className="glass-1 border-border/10 w-full max-w-5xl overflow-hidden rounded-2xl border text-left shadow-2xl">
        <div className="border-foreground/10 flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span className="bg-brand size-2 rounded-full motion-safe:animate-pulse" />
            {stats ? t("{n} sessions started in the last 24 hours", { n: stats.sessionsDay.toLocaleString(localeTags[locale].intl) }) : t("Live GPU stock")}
          </p>
          <div className="flex gap-1">
            {(Object.keys(sorts) as (keyof typeof sorts)[]).map((name) => (
              <button key={name} type="button" aria-pressed={name === sort} onClick={() => setSort(name)} className="text-muted-foreground aria-pressed:bg-foreground aria-pressed:text-background rounded-md px-3 py-1.5 text-xs font-semibold">
                {t(name)}
              </button>
            ))}
          </div>
        </div>
        {present.length > 1 && (
          <div role="group" aria-label={t("GPU vendor")} className="border-foreground/10 flex flex-wrap gap-2 border-b px-4 py-2.5">
            {["All", ...present].map((name) => (
              <button key={name} type="button" aria-pressed={name === vendor} onClick={() => setVendor(name)} className="border-border/15 aria-pressed:border-brand aria-pressed:bg-brand/15 rounded-full border px-3.5 py-1 text-xs font-semibold">
                {t(name)}
              </button>
            ))}
          </div>
        )}
        {rows.length ? (
          <ul>
            {rows.map((g) => {
              const scarce = g.available > 0 && (g.available <= 2 || g.available / g.total <= 0.35);
              return (
                <li key={g.model} onPointerEnter={() => setPick(g.model)} onFocus={() => setPick(g.model)} className="border-foreground/10 border-b last:border-b-0">
                  <a href={href} {...linkTarget(href)} className="group hover:bg-brand/10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-2 px-4 py-3.5 transition-colors sm:grid-cols-[1fr_12rem_7rem_6rem]">
                    <span className="flex items-center gap-2">
                      <strong>{g.label}</strong>
                      {vendorOf(g) !== "NVIDIA" && <span className="border-brand/40 text-muted-foreground rounded border px-1.5 text-[10px] font-semibold">{vendorOf(g)}</span>}
                    </span>
                    <span className="flex min-w-0 items-center gap-3 max-sm:order-3">
                      <span aria-hidden className="bg-foreground/10 h-1.5 w-10 shrink-0 overflow-hidden rounded-full sm:w-20">
                        <span className="bg-brand block h-full rounded-full transition-all duration-700" style={{ width: `${(1 - g.available / g.total) * 100}%` }} />
                      </span>
                      <span className={`min-w-0 text-xs sm:whitespace-nowrap ${scarce ? "text-brand font-semibold" : "text-muted-foreground"}`}>{status(g, t)}</span>
                    </span>
                    <span className="text-right tabular-nums"><strong>${g.price!.toFixed(2)}</strong><span className="text-muted-foreground text-xs">{t("/hr")}</span></span>
                    <span className="bg-foreground text-background rounded-md py-1.5 text-center text-xs font-semibold max-sm:order-4 max-sm:justify-self-end max-sm:px-4">{g.available ? t("Rent →") : t("View →")}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-muted-foreground p-8 text-center">{t("Live stock is loading. You can browse the marketplace now.")}</p>
        )}
        <p className="border-foreground/10 text-muted-foreground border-t p-3 text-center text-xs">{t("A selection of models. Bars show how much of each is rented. Refreshes every 30 seconds.")}</p>
      </div>
      <StickyCta href={href} label={t("Grab a GPU")} note={offer ? t("{label} free now from ${price}/hr", { label: offer.label, price: offer.price!.toFixed(2) }) : t("Rent by the minute")} />
    </>
  );
}

export function DeployTabs({ tabs }: { tabs: { name: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex w-full max-w-5xl flex-col gap-6">
      <div className="bg-foreground/5 grid gap-1 rounded-xl p-1 sm:grid-cols-3">
        {tabs.map((tab, i) => (
          <button key={tab.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="text-muted-foreground aria-pressed:bg-foreground aria-pressed:text-background rounded-lg px-2 py-3 text-sm font-semibold">
            {tab.name}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => <div key={tab.name} hidden={i !== active}>{tab.content}</div>)}
    </div>
  );
}
