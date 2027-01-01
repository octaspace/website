"use client";

import { useEffect, useState } from "react";

import StickyCta from "@/components/site/sticky-cta";
import { getOctaNetworkSnapshot, type GpuStat, type NetworkStats } from "@/lib/octa-network";
import { linkTarget } from "@/lib/utils";

type Snapshot = { network: NetworkStats | null; gpus: GpuStat[] };

const sorts = {
  "Going fast": (a: GpuStat, b: GpuStat) => Number(!a.available) - Number(!b.available) || a.available - b.available,
  Cheapest: (a: GpuStat, b: GpuStat) => a.price! - b.price!,
  "Premium": (a: GpuStat, b: GpuStat) => b.price! - a.price!,
};

// Every warning comes from the real counts. Nothing here is invented.
const status = (g: GpuStat) =>
  g.available === 0 ? "All rented" : g.available <= 2 ? `Only ${g.available} left` : g.available / g.total <= 0.35 ? "Going fast" : `${g.available} free`;

export function LiveMarket({ initial, href }: { initial: Snapshot; href: string }) {
  const [{ network: stats, gpus }, setData] = useState(initial);
  const [sort, setSort] = useState<keyof typeof sorts>("Going fast");

  useEffect(() => {
    const refresh = () => {
      if (document.hidden) return;
      getOctaNetworkSnapshot().then((s) => s.gpus.length && setData(s)).catch(() => {});
    };
    refresh();
    const id = setInterval(refresh, 30_000);
    return () => clearInterval(id);
  }, []);

  const listed = gpus.filter((g) => g.price !== null && g.total > 0);
  const rows = [...listed].sort(sorts[sort]).slice(0, 7);
  const low = listed.filter((g) => g.available > 0).sort(sorts.Cheapest)[0];

  return (
    <>
      <div className="glass-1 border-border/10 w-full max-w-5xl overflow-hidden rounded-2xl border text-left shadow-2xl">
        <div className="border-foreground/10 flex flex-wrap items-center justify-between gap-3 border-b p-4">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span className="bg-brand size-2 rounded-full motion-safe:animate-pulse" />
            {stats ? `${stats.sessionsDay.toLocaleString("en-US")} sessions started in the last 24 hours` : "Live GPU stock"}
          </p>
          <div className="flex gap-1">
            {(Object.keys(sorts) as (keyof typeof sorts)[]).map((name) => (
              <button key={name} type="button" aria-pressed={name === sort} onClick={() => setSort(name)} className="text-muted-foreground aria-pressed:bg-foreground aria-pressed:text-background rounded-md px-3 py-1.5 text-xs font-semibold">
                {name}
              </button>
            ))}
          </div>
        </div>
        {rows.length ? (
          <ul>
            {rows.map((g) => {
              const scarce = g.available > 0 && (g.available <= 2 || g.available / g.total <= 0.35);
              return (
                <li key={g.model} className="border-foreground/10 border-b last:border-b-0">
                  <a href={href} {...linkTarget(href)} className="group hover:bg-brand/10 grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 px-4 py-3.5 transition-colors sm:grid-cols-[1fr_12rem_7rem_6rem]">
                    <strong>{g.label}</strong>
                    <span className="flex items-center gap-3 max-sm:order-3">
                      <span aria-hidden className="bg-foreground/10 h-1.5 w-16 overflow-hidden rounded-full sm:w-20">
                        <span className="bg-brand block h-full rounded-full transition-all duration-700" style={{ width: `${(1 - g.available / g.total) * 100}%` }} />
                      </span>
                      <span className={`text-xs whitespace-nowrap ${scarce ? "text-brand font-semibold" : "text-muted-foreground"}`}>{status(g)}</span>
                    </span>
                    <span className="text-right tabular-nums"><strong>${g.price!.toFixed(2)}</strong><span className="text-muted-foreground text-xs">/hr</span></span>
                    <span className="bg-foreground text-background rounded-md py-1.5 text-center text-xs font-semibold max-sm:order-4 max-sm:justify-self-end max-sm:px-4">{g.available ? "Rent →" : "View →"}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-muted-foreground p-8 text-center">Live stock is loading. You can browse the marketplace now.</p>
        )}
        <p className="border-foreground/10 text-muted-foreground border-t p-3 text-center text-xs">Bars show how much of each model is rented. Refreshes every 30 seconds.</p>
      </div>
      <StickyCta href={href} label="Grab a GPU" note={low ? `${low.label} free now from $${low.price!.toFixed(2)}/hr` : "Rent by the minute"} />
    </>
  );
}

export function DeployTabs({ tabs }: { tabs: { name: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex w-full max-w-5xl flex-col gap-6">
      <div className="bg-foreground/5 grid grid-cols-3 gap-1 rounded-xl p-1">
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
