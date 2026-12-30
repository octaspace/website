"use client";

import { convertCopy } from "@/components/site/mining-convert-copy";
import { useEffect, useState } from "react";

import { miningTools } from "@/components/site/mining-copy-tools";
import type { Locale } from "@/lib/i18n";
import GpuSelect from "@/components/sections/gpu-select";
import { consoleMining } from "@/components/site/mining-links";
import { getOctaNetworkSnapshot, type GpuStat } from "@/lib/octa-network";
import { linkTarget } from "@/lib/utils";

const rentable = (gpus: GpuStat[]) =>
  gpus.filter((g) => g.price !== null && /nvidia/i.test(g.model));

const money = (n: number) => `${n < 0 ? "−" : ""}$${Math.abs(n).toFixed(2)}`;

// Cards miners actually rent, in order of preference for the default.
const preferred = ["4090", "5090", "3090"];

const field =
  "border-border/15 bg-background w-full rounded-md border px-3 py-2 text-base";

export default function MiningCalculator({ initial, locale }: { initial: GpuStat[]; locale: Locale }) {
  const t = miningTools[locale];
  const [gpus, setGpus] = useState(() => rentable(initial));
  const [model, setModel] = useState("");
  const [rate, setRate] = useState<string | null>(null);
  const [count, setCount] = useState("1");
  const [revenue, setRevenue] = useState("");

  useEffect(() => {
    getOctaNetworkSnapshot().then((s) => {
      if (s.gpus.length) setGpus(rentable(s.gpus));
    });
  }, []);

  const gpu =
    gpus.find((g) => g.model === model) ??
    preferred
      .map((p) => gpus.find((g) => new RegExp(`RTX ${p}(?! (Ti|Laptop))`).test(g.label)))
      .find(Boolean) ??
    gpus[0];
  const hourly = rate ?? gpu?.price?.toFixed(3) ?? "";
  const n = Math.max(0, Number(count) || 0);
  const cost = (Number(hourly) || 0) * 24 * n;
  const net = (Number(revenue) || 0) * n - cost;
  const ready = Number(hourly) > 0 && revenue !== "" && n > 0;

  return (
    <div className="glass-1 border-border/10 grid rounded-2xl border md:grid-cols-2">
      <div className="flex flex-col gap-4 p-6">
        {gpus.length > 0 && (
          <GpuSelect
            label={t.gpu}
            options={gpus}
            value={gpu?.model ?? ""}
            onChange={(next) => {
              setModel(next);
              setRate(null);
              setRevenue("");
            }}
          />
        )}
        {gpu && (
          <p className="text-muted-foreground text-sm">
            {t.avail.replace("{n}", String(gpu.available))}
            {n > gpu.available && (
              <span className="text-foreground block">
                {t.fewer.replace("{n}", String(n))}
              </span>
            )}
          </p>
        )}
        {[
          [t.price, hourly, setRate],
          [t.count, count, setCount],
          [t.revenue, revenue, setRevenue],
        ].map(([label, value, set]) => (
          <label key={label as string} className="flex flex-col gap-1 text-sm">
            {label as string}
            <input
              type="number"
              min="0"
              step="any"
              className={field}
              value={value as string}
              onChange={(e) => (set as (v: string) => void)(e.target.value)}
            />
          </label>
        ))}
      </div>
      <div className="flex flex-col justify-center gap-6 p-6 [background:radial-gradient(70%_60%_at_50%_50%,color-mix(in_oklab,var(--brand)_14%,transparent),transparent)]" aria-live="polite">
        {(ready || n !== 1) && (
          <div>
            <p className="text-muted-foreground text-sm">{t.costDay}</p>
            <p className="text-3xl font-semibold tabular-nums">{money(cost)}</p>
          </div>
        )}
        <div>
          <p className="text-muted-foreground text-sm">
            {ready
              ? t.result
              : n === 1
                ? t.breakOne
                : t.breakEach}
          </p>
          <p className={`text-5xl font-semibold tabular-nums ${!ready || net >= 0 ? "text-brand" : ""}`}>
            {money(ready ? net : (Number(hourly) || 0) * 24)}
          </p>
        </div>
        <p className="text-muted-foreground text-sm">
          {ready
            ? t.even.replace("{n}", money(cost / n))
            : t.enter}{" "}
          {t.disclaimer}
        </p>
        <a
          href={consoleMining}
          {...linkTarget(consoleMining)}
          className="bg-foreground text-background hover:bg-foreground/85 mt-2 inline-flex h-12 items-center justify-center rounded-lg px-7 font-semibold transition-colors"
        >
          {gpu ? `${convertCopy[locale].rent.replace("{g}", n > 1 ? `${n}× ${gpu.label}` : gpu.label)} →` : t.nodes}
        </a>
      </div>
    </div>
  );
}
