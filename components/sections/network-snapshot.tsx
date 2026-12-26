"use client";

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

import Pricing from "./pricing/custom";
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
  const plans = offered(useNetworkSnapshot().gpus)
    .slice(0, PRICING_CARDS)
    .map((gpu) => ({
      name: gpu.label,
      description: format(t.available, { count: gpu.available }),
      price: dollars(gpu.price),
      priceLabel: t.from,
      priceNote: t.perHour,
      detailsHref: pulseGpuUrl(gpu.model),
      detailsLabel: t.details,
      cta: {
        label: t.rent,
        href: siteConfig.console.compute,
        variant: "glow" as const,
      },
    }));

  if (plans.length === 0) {
    return null;
  }

  return (
    <Pricing
      title={t.title}
      description={t.description}
      plans={plans}
      more={{ label: t.more, href: siteConfig.console.pulse }}
      className={className}
    />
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
