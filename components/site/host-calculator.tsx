"use client";

import { useState } from "react";

// key, label, start, max, step
const fields = [
  ["price", "Base price per hour ($)", 0.5, 5, 0.05],
  ["hours", "Rented hours per month", 200, 744, 1],
  ["gb", "Storage allocated (GB)", 0, 1000, 10],
  ["gbPrice", "Storage price per GB per hour ($)", 0, 0.001, 0.00001],
  ["traffic", "Traffic used (GB)", 100, 5000, 10],
  ["trafficPrice", "Traffic price per GB ($)", 0.0001, 0.01, 0.0001],
  ["ai", "Your guess for AI jobs, before fee ($)", 0, 500, 5],
] as const;

const usd = (n: number) => `$${n.toFixed(2)}`;

export function HostCalculator() {
  const [v, setV] = useState<Record<string, number>>(Object.fromEntries(fields.map(([k, , d]) => [k, d])));
  const rental = v.hours * (v.price + v.gb * v.gbPrice) + v.traffic * v.trafficPrice;
  const gross = rental + v.ai;

  return (
    <div className="glass-1 border-foreground/10 grid overflow-hidden rounded-3xl border lg:grid-cols-[1.3fr_1fr]">
      <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-10">
        {fields.map(([key, label, , max, step]) => (
          <label key={key} className="flex flex-col justify-end gap-2 text-sm">
            <span className="flex justify-between gap-2"><span className="text-muted-foreground">{label}</span><strong className="tabular-nums">{v[key]}</strong></span>
            <input type="range" min={0} max={max} step={step} value={v[key]} onChange={(e) => setV({ ...v, [key]: Number(e.target.value) })} className="accent-brand w-full" />
          </label>
        ))}
      </div>
      <output className="bg-brand/10 flex flex-col justify-center gap-4 p-6 tabular-nums sm:p-10">
        <span className="text-muted-foreground">Your estimated share per month</span>
        <span className="text-6xl font-semibold tracking-tight sm:text-7xl">{usd(gross * 0.85)}</span>
        <span className="flex h-3 gap-1" aria-hidden><span className="bg-brand rounded-full" style={{ flex: 85 }} /><span className="bg-foreground/20 rounded-full" style={{ flex: 15 }} /></span>
        <span className="flex justify-between text-sm"><span>You 85%</span><span className="text-muted-foreground">Platform {usd(gross * 0.15)}</span></span>
        <p className="text-muted-foreground text-xs">Rental revenue {usd(rental)} plus your AI guess {usd(v.ai)}. An illustration, not a promise: electricity, internet and hardware wear are not included.</p>
      </output>
    </div>
  );
}
