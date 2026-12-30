import { convertCopy } from "@/components/site/mining-convert-copy";
import { consoleMining } from "@/components/site/mining-links";
import { miningTools } from "@/components/site/mining-copy-tools";
import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/config/site";
import type { GpuStat, NetworkStats } from "@/lib/octa-network";
import { linkTarget } from "@/lib/utils";

import { Section } from "../ui/section";

const num = (n: number) => Math.round(n).toLocaleString("en-US");
// Marketplace-style view of live network data. Renders nothing it has no data for.
export default function MiningMarket({ stats, gpus, locale }: { stats: NetworkStats | null; gpus: GpuStat[]; locale: Locale }) {
  const t = miningTools[locale];
  const offers = gpus.filter((g) => g.price !== null && /nvidia/i.test(g.model)).slice(0, 7);
  const rent = consoleMining;

  const cards = stats
    ? [
        { label: t.online, value: num(stats.gpus), note: t.nodesN.replace("{n}", num(stats.nodes)) },
        { label: t.cores, value: num(stats.cpuCores), note: t.forCpu },
        { label: t.sessions, value: num(stats.sessionsRunning), note: t.started.replace("{n}", num(stats.sessionsDay)) },
        { label: t.countries, value: num(stats.countries), note: t.withNodes },
      ]
    : [];

  if (!stats && !offers.length) return null;

  return (
    <Section className="md:py-10">
      <div className="max-w-container mx-auto flex flex-col gap-6">
        <h2 className="text-center text-3xl font-semibold text-balance sm:text-5xl">{t.title}</h2>

        <div className="glass-1 border-border/10 overflow-hidden rounded-2xl border">
          <dl className="border-border/10 grid grid-cols-2 border-b lg:grid-cols-4">
            {cards.map(({ label, value, note }) => (
              <div key={label} className="p-6">
                <dt className="text-muted-foreground text-sm">{label}</dt>
                <dd className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">{value}</dd>
                <dd className="text-muted-foreground mt-1 text-xs">{note}</dd>
              </div>
            ))}
          </dl>
          <ul className="divide-border/10 divide-y">
            {offers.map((g, i) => (
              <li key={g.model}>
                <a
                  href={rent}
                  {...linkTarget(rent)}
                  className="hover:bg-foreground/[0.04] grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-6 py-4 transition-colors sm:grid-cols-[1fr_16rem_8rem]"
                >
                  <span className="flex flex-wrap items-center gap-3 font-semibold">
                    {g.label}
                    {i === 0 && (
                      <span className="border-brand/40 bg-brand/15 rounded-full border px-2 py-0.5 text-xs font-medium">{t.fastest}</span>
                    )}
                  </span>
                  <span className="order-last col-span-2 flex items-center gap-3 sm:order-none sm:col-span-1">
                    <span className="bg-foreground/10 h-1 flex-1 overflow-hidden rounded-full">
                      <span className="bg-brand block h-full rounded-full" style={{ width: `${Math.min(100, (g.available / g.total) * 100)}%` }} />
                    </span>
                    <span className="text-muted-foreground w-20 text-xs tabular-nums">{t.free.replace("{n}", String(g.available)).replace("{m}", String(g.total))}</span>
                  </span>
                  <span className="text-muted-foreground text-right text-sm tabular-nums">{t.from.replace("{n}", `$${g.price!.toFixed(2)}`)}<span className="text-brand block text-xs font-semibold">{convertCopy[locale].row} →</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
