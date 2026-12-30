"use client";

import { useEffect, useState } from "react";

import type { Locale } from "@/lib/i18n";
import { getOctaNetworkSnapshot, type GpuStat } from "@/lib/octa-network";
import { linkTarget } from "@/lib/utils";

const copy: Record<Locale, { hour: string; free: string; start: string; calm: string }> = {
  en: { hour: "per hour", free: "{n} free now", start: "Start mining on {g}", calm: "Try it for a short while, then stop. Billed by the minute; some nodes have a minimum time." },
  de: { hour: "pro Stunde", free: "{n} jetzt frei", start: "Mining auf {g} starten", calm: "Kurz testen, dann stoppen. Minutengenau abgerechnet; manche Nodes haben eine Mindestzeit." },
  it: { hour: "all’ora", free: "{n} libere ora", start: "Inizia a minare su {g}", calm: "Prova per poco, poi ferma. Fatturazione al minuto; alcuni nodi hanno un tempo minimo." },
  uk: { hour: "за годину", free: "{n} вільні зараз", start: "Почати майнінг на {g}", calm: "Спробуйте ненадовго й зупиніть. Похвилинна оплата; деякі вузли мають мінімальний час." },
  ru: { hour: "в час", free: "{n} свободны сейчас", start: "Начать майнинг на {g}", calm: "Попробуйте недолго и остановите. Поминутная оплата; у некоторых узлов есть минимальное время." },
  zh: { hour: "每小时", free: "现有 {n} 块空闲", start: "用 {g} 开始挖矿", calm: "先短时间试用，随时停止。按分钟计费，部分节点有最短时长。" },
};

// Cards miners know. Any that are fully rented give way to the next one.
const wanted = [/RTX 3090(?! Ti)/, /RTX 4090(?! Laptop)/, /RTX 5090(?! Laptop)/, /RTX 3080/, /RTX 5080/, /RTX 3070/];

export default function MiningPicker({ initial, locale, href }: { initial: GpuStat[]; locale: Locale; href: string }) {
  const [gpus, setGpus] = useState(initial);
  const [chosen, setChosen] = useState("");
  useEffect(() => {
    getOctaNetworkSnapshot()
      .then((s) => { if (s.gpus.length) setGpus(s.gpus); })
      .catch(() => {});
  }, []);

  const open = gpus.filter((g) => g.price !== null && g.available > 0 && /nvidia/i.test(g.model));
  const picks = wanted.flatMap((w) => open.find((g) => w.test(g.label)) ?? []).slice(0, 3);
  // The middle card is preselected: a sensible default between cheap and fast.
  const gpu = picks.find((g) => g.model === chosen) ?? picks[1] ?? picks[0];
  if (!gpu) return null;
  const t = copy[locale];

  return (
    <div className="border-brand/40 bg-background/60 flex w-full max-w-xl flex-col gap-4 rounded-3xl border p-5 shadow-[0_0_60px_-20px_var(--brand)] backdrop-blur">
      <div className="grid grid-cols-3 gap-2">
        {picks.map((g) => (
          <button
            key={g.model}
            type="button"
            aria-pressed={g === gpu}
            onClick={() => setChosen(g.model)}
            className={`rounded-xl border px-2 py-3 text-sm font-semibold transition ${g === gpu ? "border-brand bg-brand/15" : "border-border/15 text-muted-foreground hover:border-brand/50"}`}
          >
            {g.label}
            <span className="block text-xs font-normal tabular-nums">${g.price!.toFixed(2)}</span>
          </button>
        ))}
      </div>
      <p className="flex flex-wrap items-baseline gap-x-3">
        <span className="text-brand text-6xl font-semibold tracking-tight tabular-nums">${gpu.price!.toFixed(2)}</span>
        <span className="text-muted-foreground">{t.hour}</span>
        <span className="ml-auto flex items-center gap-2 text-sm">
          <span className="bg-brand size-2 rounded-full motion-safe:animate-pulse" />
          {t.free.replace("{n}", String(gpu.available))}
        </span>
      </p>
      <a href={href} {...linkTarget(href)} className="bg-foreground text-background hover:bg-foreground/85 flex h-14 items-center justify-center rounded-xl px-4 text-center text-lg font-semibold transition hover:scale-[1.02]">
        {t.start.replace("{g}", gpu.label)} →
      </a>
      <p className="text-muted-foreground text-xs">{t.calm}</p>
    </div>
  );
}
