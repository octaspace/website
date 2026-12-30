"use client";

import { useEffect, useState } from "react";

import { convertCopy } from "@/components/site/mining-convert-copy";
import StickyCta from "@/components/site/sticky-cta";
import type { Locale } from "@/lib/i18n";
import { getOctaNetworkSnapshot, type GpuStat } from "@/lib/octa-network";

// Real availability and price. The page is static, so it refreshes once loaded.
function useOffer(initial: GpuStat[], locale: Locale) {
  const [gpus, setGpus] = useState(initial);
  useEffect(() => {
    getOctaNetworkSnapshot()
      .then((s) => { if (s.gpus.length) setGpus(s.gpus); })
      .catch(() => {});
  }, []);
  const open = gpus.filter((g) => /nvidia/i.test(g.model) && g.price !== null && g.available > 0);
  if (!open.length) return "";
  const free = open.reduce((sum, g) => sum + g.available, 0);
  const low = Math.min(...open.map((g) => g.price!));
  return convertCopy[locale].offer.replace("{n}", String(free)).replace("{p}", `$${low.toFixed(2)}`);
}

export function HeroOffer({ initial, locale }: { initial: GpuStat[]; locale: Locale }) {
  const offer = useOffer(initial, locale);
  if (!offer) return null;
  return (
    <p className="border-brand/30 bg-background/50 flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm tabular-nums">
      <span className="bg-brand size-2 rounded-full motion-safe:animate-pulse" />
      {offer}
    </p>
  );
}

export function MiningSticky({ initial, locale, href, label }: { initial: GpuStat[]; locale: Locale; href: string; label: string }) {
  const offer = useOffer(initial, locale);
  return <StickyCta href={href} label={label} note={offer} />;
}
