"use client";

import StickyCta from "@/components/site/sticky-cta";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { pulseGpuUrl, siteConfig } from "@/config/site";
import { type Dictionary, format } from "@/lib/i18n";
import {
  fallbackOctaNetworkSnapshot,
  getOctaNetworkSnapshot,
  type GpuStat,
  type OctaNetworkSnapshot,
  type StatItem,
} from "@/lib/octa-network";
import { linkTarget } from "@/lib/utils";

import Stats from "./stats/default";
import StatsGridBoxed from "./stats/grid-boxed";

// How many models the pricing section shows; the rest are on Pulse.
const PRICING_CARDS = 10;
// How many models the host section gives earnings for.
const HOST_MODELS = 3;
// The platform keeps 15% of what renters pay (docs.octa.space, Billing).
const HOST_SHARE = 0.85;

const NetworkSnapshotContext = createContext<OctaNetworkSnapshot>(
  fallbackOctaNetworkSnapshot,
);

export function NetworkSnapshotProvider({
  children,
  initialSnapshot,
}: {
  children: React.ReactNode;
  initialSnapshot: OctaNetworkSnapshot;
}) {
  const [snapshot, setSnapshot] = useState(initialSnapshot);

  useEffect(() => {
    let active = true;

    getOctaNetworkSnapshot().then((nextSnapshot) => {
      // A failed refresh keeps what the page was built with.
      if (active && nextSnapshot.network) {
        setSnapshot(nextSnapshot);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(() => snapshot, [snapshot]);

  return (
    <NetworkSnapshotContext.Provider value={value}>
      {children}
    </NetworkSnapshotContext.Provider>
  );
}

function useNetworkSnapshot() {
  return useContext(NetworkSnapshotContext);
}

const count = (n: number, intl: string) => Math.round(n).toLocaleString(intl);
// "156M", "156 млн", "1.56亿": for figures too long for a card. Three digits, so
// that 158 million is not "2亿" in Chinese, which counts in hundreds of millions.
const compact = (n: number, intl: string) =>
  n.toLocaleString(intl, { notation: "compact", maximumSignificantDigits: 3 });
// "15.6 TB", "15,6 ТБ": bytes in decimal terabytes.
const terabytes = (bytes: number, intl: string) =>
  (bytes / 1e12).toLocaleString(intl, {
    style: "unit",
    unit: "terabyte",
    maximumSignificantDigits: 3,
  });
const dollars = (n: number) => n.toFixed(2);

const offered = (gpus: GpuStat[]) =>
  gpus.filter((gpu): gpu is GpuStat & { price: number } => gpu.price !== null);

function stat(
  value: string,
  text: { label: string; description: string },
): StatItem {
  return { value, ...text };
}

export function NetworkStatsGridBoxed({
  t,
  intl,
}: {
  t: Dictionary["stats"];
  intl: string;
}) {
  const { network } = useNetworkSnapshot();
  const items = network
    ? [
        stat(count(network.gpus, intl), t.gpus),
        stat(compact(network.sessions, intl), {
          label: t.sessions.label,
          description: format(t.sessions.description, {
            count: count(network.sessionsDay, intl),
          }),
        }),
        stat(count(network.sessionsRunning, intl), t.running),
        stat(compact(network.aiTokens, intl), t.tokens),
      ]
    : [t.fallback.gpus, t.fallback.nodes, t.fallback.access];

  return (
    <StatsGridBoxed title={t.title} description={t.description} items={items} />
  );
}

export function NetworkStatsStrip({
  t,
  intl,
  className,
}: {
  t: Dictionary["stats"];
  intl: string;
  className?: string;
}) {
  const { network } = useNetworkSnapshot();
  const items = network
    ? [
        stat(count(network.tflops, intl), t.tflops),
        stat(count(network.countries, intl), t.countries),
        stat(count(network.frames, intl), t.frames),
        stat(count(network.cpuCores, intl), t.cores),
        stat(terabytes(network.memory, intl), t.memory),
        stat(terabytes(network.disk, intl), t.disk),
      ]
    : [t.fallback.power, t.fallback.reach, t.fallback.frames];

  return <Stats className={className} items={items} />;
}

// The hero's live line: two popular models' lowest prices and the network.
// Shows nothing until there are figures, rather than a placeholder.
export function HeroOffer({
  t,
  intl,
}: {
  t: Dictionary["hero"];
  intl: string;
}) {
  const { network, gpus } = useNetworkSnapshot();
  const offers = offered(gpus);
  const featured = ["NVIDIA GeForce RTX 4090", "NVIDIA GeForce RTX 5090"]
    .map((model) => offers.find((gpu) => gpu.model === model))
    .filter((gpu) => gpu !== undefined);
  const shown = featured.length > 0 ? featured : offers.slice(0, 2);

  const parts = [
    ...shown.map((gpu) =>
      format(t.offer, { model: gpu.label, price: dollars(gpu.price) }),
    ),
    ...(network
      ? [
          format(t.online, {
            gpus: count(network.gpus, intl),
            countries: count(network.countries, intl),
          }),
        ]
      : []),
  ];

  if (parts.length === 0) return null;

  return (
    <span className="text-foreground block font-semibold">
      {parts.join(" · ")}
    </span>
  );
}

export function NetworkPricing({
  t,
  className,
}: {
  t: Dictionary["pricing"];
  className?: string;
}) {
  const cards = offered(useNetworkSnapshot().gpus).slice(0, PRICING_CARDS);

  if (cards.length === 0) {
    return null;
  }

  return (
    <section className={`px-4 py-12 sm:py-20 ${className ?? ""}`}>
      <div className="max-w-container mx-auto flex flex-col gap-10">
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{t.title}</h2>
          <p className="text-muted-foreground max-w-2xl text-lg text-balance">{t.description}</p>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(13.5rem,1fr))] gap-3">
          {cards.map((gpu) => {
            const scarce = gpu.available <= 3;
            return (
              <li
                key={gpu.model}
                className={`group bg-foreground/[0.03] hover:border-brand/60 flex flex-col gap-4 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 motion-reduce:transform-none ${scarce ? "border-brand/40" : "border-foreground/10"}`}
              >
                <h3 className="min-h-10 leading-5 font-semibold">{gpu.label}</h3>
                <div>
                  <span className="text-muted-foreground block text-xs">{t.from}</span>
                  <p className="flex items-baseline gap-1.5">
                    <strong className="text-4xl font-semibold tracking-tight tabular-nums">${dollars(gpu.price)}</strong>
                    <span className="text-muted-foreground text-sm">{t.perHour}</span>
                  </p>
                </div>
                <p className={`flex items-center gap-2 text-xs ${scarce ? "text-brand font-semibold" : "text-muted-foreground"}`}>
                  <span aria-hidden className={`size-2 rounded-full ${scarce ? "bg-brand motion-safe:animate-pulse" : "bg-foreground/40"}`} />
                  {format(t.available, { count: gpu.available })}
                </p>
                <a
                  href={siteConfig.console.compute}
                  {...linkTarget(siteConfig.console.compute)}
                  className="border-foreground/20 group-hover:bg-foreground group-hover:text-background inline-flex min-h-11 items-center justify-center rounded-lg border text-sm font-semibold transition-colors"
                >
                  {t.rent}
                </a>
                <a
                  href={pulseGpuUrl(gpu.model)}
                  {...linkTarget(pulseGpuUrl(gpu.model))}
                  className="text-muted-foreground hover:text-foreground -mt-2 text-center text-xs underline-offset-4 hover:underline"
                >
                  {t.details}
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href={siteConfig.console.pulse}
          {...linkTarget(siteConfig.console.pulse)}
          className="self-center text-sm font-medium underline underline-offset-4"
        >
          {t.more}
        </a>
      </div>
    </section>
  );
}

// What a rented GPU of the most common models earns its owner in a day, at
// the median price renters paid. A day of rental, not a month: a month would
// hinge on how often the node is rented, which the note says.
export function HostEarnings({ t }: { t: Dictionary["host"] }) {
  const models = useNetworkSnapshot()
    .gpus.filter(
      (gpu): gpu is GpuStat & { rentedPrice: number } =>
        gpu.rentedPrice !== null,
    )
    .sort((a, b) => b.total - a.total)
    .slice(0, HOST_MODELS);

  if (models.length === 0) return null;

  return (
    <div className="glass-2 flex flex-col gap-4 rounded-2xl p-6">
      <h3 className="font-semibold">{t.earningsTitle}</h3>
      <ul className="flex flex-col gap-3">
        {models.map((gpu) => (
          <li
            key={gpu.model}
            className="flex items-baseline justify-between gap-4"
          >
            <a
              href={pulseGpuUrl(gpu.model)}
              {...linkTarget(pulseGpuUrl(gpu.model))}
              className="underline-offset-4 hover:underline"
            >
              {gpu.label}
            </a>
            <span className="text-xl font-bold whitespace-nowrap">
              {format(t.perDay, {
                amount: dollars(gpu.rentedPrice * 24 * HOST_SHARE),
              })}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground text-xs">{t.earningsNote}</p>
    </div>
  );
}

// Words for the urgency band and the sticky button. {n} is a count.
const urgency: Record<string, { started: string; lead: string; left: string; cta: string; note: string }> = {
  en: { started: "{n} sessions started in the last 24 hours", lead: "Renters are picking machines while you read. These are running low:", left: "{n} left", cta: "Grab a GPU", note: "free right now" },
  de: { started: "{n} Sitzungen in den letzten 24 Stunden gestartet", lead: "Während du liest, werden Rechner vergeben. Hier wird es knapp:", left: "noch {n}", cta: "GPU sichern", note: "jetzt frei" },
  it: { started: "{n} sessioni avviate nelle ultime 24 ore", lead: "Mentre leggi, le macchine vengono scelte. Queste stanno finendo:", left: "ne restano {n}", cta: "Prendi una GPU", note: "libere ora" },
  uk: { started: "{n} сесій запущено за останні 24 години", lead: "Поки ви читаєте, машини розбирають. Цих залишилося мало:", left: "лишилось: {n}", cta: "Взяти GPU", note: "вільно зараз" },
  ru: { started: "{n} сессий запущено за последние 24 часа", lead: "Пока вы читаете, машины разбирают. Этих осталось мало:", left: "осталось: {n}", cta: "Взять GPU", note: "свободно сейчас" },
  zh: { started: "过去 24 小时启动了 {n} 个会话", lead: "您浏览时，机器正在被租走。以下型号所剩不多：", left: "剩 {n}", cta: "立即租用 GPU", note: "当前空闲" },
};

/* Live demand and the scarcest cards. Shows nothing without real figures. */
export function DemandBand({ locale, href }: { locale: string; href: string }) {
  const { network, gpus } = useNetworkSnapshot();
  const t = urgency[locale] ?? urgency.en;
  if (!network?.sessionsDay) return null;
  // gpus arrive fastest first, so the strongest scarce cards lead.
  const scarce = gpus.filter((g) => g.price && g.available > 0 && g.available <= 3).slice(0, 3);

  return (
    <div className="px-4 py-6">
      <div className="max-w-container border-brand/30 bg-brand/5 mx-auto flex flex-col items-center gap-4 rounded-2xl border px-5 py-8 text-center">
        <p className="flex items-center gap-3 text-xl font-semibold text-balance sm:text-3xl">
          <span aria-hidden className="bg-brand size-2.5 shrink-0 rounded-full motion-safe:animate-pulse" />
          {t.started.replace("{n}", network.sessionsDay.toLocaleString(locale))}
        </p>
        {scarce.length > 0 && (
          <>
            <p className="text-muted-foreground">{t.lead}</p>
            <ul className="flex flex-wrap justify-center gap-2">
              {scarce.map((g) => (
                <li key={g.model} className="border-foreground/15 bg-background rounded-full border px-4 py-2 text-sm">
                  <strong>{g.label}</strong>
                  <span className="text-brand ml-2 font-semibold">{t.left.replace("{n}", String(g.available))}</span>
                  <span className="text-muted-foreground ml-2">${g.price!.toFixed(2)}/h</span>
                </li>
              ))}
            </ul>
          </>
        )}
        <a href={href} target="_blank" rel="noopener" className="bg-foreground text-background inline-flex min-h-12 items-center rounded-lg px-7 font-semibold">{t.cta} →</a>
      </div>
    </div>
  );
}

export function DemandSticky({ locale, href }: { locale: string; href: string }) {
  const { gpus } = useNetworkSnapshot();
  const t = urgency[locale] ?? urgency.en;
  const top = gpus.find((g) => g.price && g.available > 0);
  if (!top) return null;
  return <StickyCta href={href} label={t.cta} note={`${top.label}: ${top.available} ${t.note}, $${top.price!.toFixed(2)}/h`} />;
}
