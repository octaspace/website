"use client";

import { useTr } from "@/components/site/ai-t";
import { useEffect, useState } from "react";

import { getOctaNetworkSnapshot, type GpuStat } from "@/lib/octa-network";

// VRAM by model name; the first match wins, so longer names come first.
const memory: [RegExp, number][] = [
  [/PRO 6000/, 96], [/H100|H200/, 80], [/A6000|6000 Ada/, 48], [/5090/, 32], [/4090|3090|A5000/, 24],
  [/4080|5080|A4000|5070 Ti|4070 Ti SUPER/i, 16], [/4070|5070|3080 Ti|3060(?! Ti)/, 12], [/3080/, 10], [/3070|3060|4060|5060|2080/, 8],
];
const vram = (name: string) => Number(name.match(/(\d+)\s?GB/i)?.[1]) || memory.find(([re]) => re.test(name))?.[1] || 0;

const tiers = [
  { gb: 8, title: "8 GB" },
  { gb: 12, title: "12 GB" },
  { gb: 24, title: "24 GB" },
  { gb: 48, title: "48 GB+" },
];

// Keeps a third decimal when there is one, so hours times rate matches the total.
const rate = (n: number) => `$${n.toFixed(3).replace(/0$/, "")}`;

export default function ComfyPicker({ initial, href, t, extra }: { initial: GpuStat[]; href: string; t: string[]; extra: { tiers: string[]; note: string; storage: string } }) {
  const label = useTr();
  const [gpus, setGpus] = useState(initial);
  const [tier, setTier] = useState(2);
  const [hours, setHours] = useState(20);
  const [disk, setDisk] = useState(50);

  useEffect(() => {
    getOctaNetworkSnapshot().then((s) => s.gpus.length && setGpus(s.gpus));
  }, []);

  const fits = gpus
    .filter((g) => /nvidia|rtx|h100|a100/i.test(g.model) && g.price !== null && vram(g.model) >= tiers[tier].gb)
    .sort((a, b) => a.price! - b.price!)
    .slice(0, 5);
  const low = fits[0]?.price ?? null;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-3 sm:grid-cols-4" role="group" aria-label={label("GPU memory")}>
        {tiers.map((tier_, i) => (
          <button key={tier_.gb} type="button" aria-pressed={i === tier} onClick={() => setTier(i)}
            className={`rounded-2xl border p-5 text-left transition ${i === tier ? "border-brand bg-brand/10 shadow-[0_0_40px_-10px_var(--brand)]" : "border-border/10 glass-1"}`}>
            <span className="block text-3xl font-semibold">{tier_.title}</span>
            <span className="text-muted-foreground mt-2 block text-sm">{extra.tiers[i]}</span>
          </button>
        ))}
      </div>
      <p className="text-muted-foreground mx-auto max-w-3xl text-center text-sm">{extra.note}</p>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <ul className="glass-1 border-border/10 divide-border/10 divide-y rounded-2xl border" aria-live="polite">
          {fits.map((g) => (
            <li key={g.model}>
              <a href={href} target="_blank" rel="noopener" className="hover:bg-foreground/[0.04] flex justify-between gap-4 px-6 py-4">
                <span className="font-semibold">{g.label}</span>
                <span className="text-muted-foreground text-sm">{t[13].replace("{n}", String(g.available))}</span>
                <span className="tabular-nums">{t[14]} {rate(g.price!)}/h</span>
              </a>
            </li>
          ))}
          {!fits.length && <li className="text-muted-foreground px-6 py-4">{t[15]}</li>}
        </ul>
        <div className="border-brand/30 flex flex-col gap-4 rounded-2xl border p-6">
          <label className="text-sm">{t[16].replace("{n}", String(hours))}
            <input type="range" min="1" max="200" value={hours} onChange={(e) => setHours(+e.target.value)} className="accent-brand w-full" />
          </label>
          <label className="text-sm">{t[17].replace("{n}", String(disk))}
            <input type="range" min="20" max="200" step="10" value={disk} onChange={(e) => setDisk(+e.target.value)} className="accent-brand w-full" />
          </label>
          <p className="text-brand text-5xl font-semibold tabular-nums">{low === null ? "—" : `$${(low * hours + disk * 0.1).toFixed(2)}`}</p>
          {low !== null && (
            <dl className="border-border/10 flex flex-col gap-1 border-t pt-3 text-sm tabular-nums">
              <div className="flex justify-between gap-3">
                <dt>{fits[0].label}: {hours} h × {rate(low)}</dt>
                <dd>${(low * hours).toFixed(2)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>{extra.storage}: {disk} GB × $0.10</dt>
                <dd>${(disk * 0.1).toFixed(2)}</dd>
              </div>
            </dl>
          )}
          <p className="text-muted-foreground text-sm">
            {t[18]}
          </p>
        </div>
      </div>
    </div>
  );
}
