"use client";

import { useState } from "react";

import type { AiAgentsCopy } from "@/components/site/ai-agents-copy";

import css from "./ai-agents.module.css";

// Shows which limit ends a rental first. Arithmetic only, no live prices.
export function LimitSimulator({ t }: { t: AiAgentsCopy["limits"] }) {
  const [price, setPrice] = useState(0.47);
  const [maxPrice, setMaxPrice] = useState(0.6);
  const [minutes, setMinutes] = useState(60);
  const [cost, setCost] = useState(1);

  const refused = price > maxPrice + 1e-9;
  const byCost = (cost / price) * 60;
  const stop = Math.floor(Math.min(minutes, byCost));
  const money = (v: number) => `$${v.toFixed(2)}`;

  const sliders = [
    { label: t.price, value: price, set: setPrice, min: 0.1, max: 2, step: 0.01, shown: money(price) + t.perHour },
    { label: t.maxPrice, value: maxPrice, set: setMaxPrice, min: 0.1, max: 2, step: 0.01, shown: money(maxPrice) + t.perHour },
    { label: t.minutes, value: minutes, set: setMinutes, min: 10, max: 240, step: 5, shown: `${minutes} ${t.min}` },
    { label: t.cost, value: cost, set: setCost, min: 0.25, max: 5, step: 0.25, shown: money(cost) },
  ];

  return (
    <div className="border-brand/30 grid w-full overflow-hidden rounded-2xl border lg:grid-cols-2">
      <div className="flex flex-col gap-5 p-5 sm:p-8">
        <h3 className="text-xl font-semibold">{t.heading}</h3>
        {sliders.map((s) => (
          <label key={s.label} className="block">
            <span className="flex justify-between gap-3 text-sm">
              <span className="text-muted-foreground">{s.label}</span>
              <span className="font-semibold tabular-nums">{s.shown}</span>
            </span>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.value} aria-valuetext={s.shown} onChange={(e) => s.set(Number(e.target.value))} className={`${css.range} mt-2 h-6 w-full cursor-pointer`} style={{ "--fill": `${((s.value - s.min) / (s.max - s.min)) * 100}%` } as React.CSSProperties} />
          </label>
        ))}
      </div>
      <div className="bg-foreground/[0.03] border-border/10 flex flex-col justify-center gap-4 border-t p-5 sm:p-8 lg:border-t-0 lg:border-l">
        <div aria-live="polite" className="flex flex-col gap-2">
          {refused ? (
            <>
              <p className="text-brand text-4xl font-semibold tracking-tight">{t.refused}</p>
              <p className="text-muted-foreground">{t.refusedText}</p>
            </>
          ) : (
            <>
              <p className="text-muted-foreground">{t.stops}</p>
              <p className="text-6xl font-semibold tracking-tight tabular-nums">{stop} <span className="text-brand text-2xl">{t.min}</span></p>
              <p>{byCost < minutes ? t.byCost : t.byTime}</p>
              <p className="text-muted-foreground">{t.spend} <span className="text-foreground font-semibold">{money((price * stop) / 60)}</span></p>
            </>
          )}
        </div>
        <div aria-hidden className="bg-foreground/10 h-2 overflow-hidden rounded-full">
          <div className="bg-brand h-full rounded-full transition-[width] duration-300" style={{ width: refused ? 0 : `${(stop / minutes) * 100}%` }} />
        </div>
        <p className="text-muted-foreground text-xs">{t.note}</p>
      </div>
    </div>
  );
}
