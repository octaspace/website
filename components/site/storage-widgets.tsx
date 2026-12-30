"use client";

import { useState } from "react";

export function StorageCalculator({ t }: { t: string[] }) {
  const [gb, setGb] = useState(100);
  return (
    <div className="glass-1 border-foreground/10 flex w-full max-w-2xl flex-col items-center gap-6 rounded-3xl border p-6 sm:p-10">
      <output className="text-6xl font-semibold tracking-tight tabular-nums">${(gb * 0.1).toFixed(2)}</output>
      <p className="text-muted-foreground">{gb} GB · {t[45]}</p>
      <label className="flex w-full flex-col gap-2 text-sm">
        {t[44]}
        <input type="range" min={10} max={500} step={10} value={gb} onChange={(e) => setGb(Number(e.target.value))} className="accent-brand w-full" />
      </label>
      <div className="flex flex-wrap justify-center gap-2">
        {[50, 100, 250, 500].map((size) => (
          <button key={size} type="button" aria-pressed={gb === size} onClick={() => setGb(size)} className="border-foreground/15 aria-pressed:bg-foreground aria-pressed:text-background rounded-lg border px-4 py-2 text-sm tabular-nums">
            {size} GB · ${size / 10}
          </button>
        ))}
      </div>
    </div>
  );
}

// Loss framed, but from the visitor's own numbers.
export function DownloadCost({ n, price }: { n: string[]; price: number | null }) {
  const [gb, setGb] = useState(100);
  const [mbps, setMbps] = useState(300);
  const minutes = (gb * 8000) / mbps / 60;
  return (
    <div className="glass-1 border-brand/40 grid w-full max-w-4xl gap-8 rounded-3xl border p-6 sm:p-10 md:grid-cols-2">
      <div className="flex flex-col justify-center gap-6">
        {([[n[5], gb, setGb, 10, 500, "GB"], [n[6], mbps, setMbps, 50, 1000, "Mbit/s"]] as const).map(([label, value, set, min, max, unit]) => (
          <label key={label} className="flex flex-col gap-2 text-sm">
            <span className="flex justify-between gap-3"><span>{label}</span><strong className="tabular-nums">{value} {unit}</strong></span>
            <input type="range" min={min} max={max} step={10} value={value} onChange={(e) => set(Number(e.target.value))} className="accent-brand w-full" />
          </label>
        ))}
        <p className="text-muted-foreground text-xs">{n[9]}</p>
      </div>
      <output className="flex flex-col items-center justify-center gap-2 text-center tabular-nums">
        <span className="text-brand text-6xl font-semibold tracking-tight">{Math.round(minutes)} min</span>
        <span>{n[7]}</span>
        {price !== null && (
          <span className="text-muted-foreground mt-3 text-sm"><strong className="text-foreground text-2xl">${((minutes / 60) * price).toFixed(2)}</strong><br />{n[8].replace("{p}", `$${price.toFixed(2)}`)}</span>
        )}
      </output>
    </div>
  );
}
