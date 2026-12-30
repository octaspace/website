"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import type { AiAgentsCopy } from "@/components/site/ai-agents-copy";

import css from "./ai-agents.module.css";

// Phases: 0 prompt, 1 search, 2 rent, 3 run, 4 stop. Sample values, not live data.
const LAST = 4;
const meters = [[0, 0], [0, 0], [1, 0.01], [18, 0.15], [25, 0.21]];

export function AgentDemo({ t }: { t: AiAgentsCopy["demo"] }) {
  // Starts finished, so it reads in full without JavaScript or motion.
  const [phase, setPhase] = useState(LAST);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase(0);
    setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setPhase((p) => (p === LAST ? 0 : p + 1)), phase === LAST ? 5000 : 2400);
    return () => clearTimeout(id);
  }, [playing, phase]);

  const [minutes, cost] = meters[phase];

  return (
    <figure aria-label={t.label} className={`${css.console} border-border/15 bg-background w-full min-w-0 overflow-hidden rounded-2xl border text-left shadow-2xl`}>
      <figcaption className="border-border/10 flex items-center justify-between gap-3 border-b px-4 py-2 sm:px-5">
        <span className="text-muted-foreground text-xs">{t.badge}</span>
        <button type="button" onClick={() => setPlaying((p) => !p)} className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium">
          {playing ? <Pause aria-hidden className="size-3.5" /> : <Play aria-hidden className="size-3.5" />}
          {playing ? t.pause : t.play}
        </button>
      </figcaption>

      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="flex min-w-0 flex-col gap-4 p-4 font-mono text-xs sm:p-5 sm:text-sm">
          <p className="bg-foreground/5 rounded-lg p-3 leading-relaxed">
            <span aria-hidden className="text-brand">&gt; </span>{t.prompt}
          </p>
          <ol className="flex flex-col gap-3">
            {t.calls.map(([tool, result], i) => (
              <li key={tool} className={`flex gap-3 transition-opacity duration-500 ${phase > i ? "" : "opacity-0"}`}>
                <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${phase === i + 1 && i < 3 ? `bg-brand ${css.live}` : "bg-emerald-400"}`} />
                <span className="min-w-0">
                  <span className="text-brand block">{tool}</span>
                  <span className="text-muted-foreground block">{result}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="border-border/10 bg-foreground/[0.02] flex min-w-0 flex-col gap-3 border-t p-4 sm:p-5 lg:border-t-0 lg:border-l">
          <p className="text-sm font-semibold">{t.market}</p>
          <ul className="flex flex-col gap-2">
            {t.machines.map(([name, memory, price, miss]) => {
              const out = phase >= 1 && miss !== "";
              const chosen = miss === "" && phase >= 1;
              const state = !chosen ? (out ? miss : "") : [t.states.match, t.states.rented, t.states.running, t.states.stopped][phase - 1];
              const held = chosen && (phase === 2 || phase === 3);
              return (
                <li key={name} className={`grid grid-cols-[1fr_auto] items-center gap-x-3 rounded-xl border px-3 py-2.5 transition duration-500 ${held ? "border-brand bg-brand/10" : chosen ? "border-brand/50" : "border-border/10"} ${out ? "opacity-40" : ""}`}>
                  <span className="truncate text-sm font-semibold">{name} <span className="text-muted-foreground font-normal">{memory}</span></span>
                  <span className="text-sm tabular-nums">{price}/h</span>
                  <span className={`col-span-2 flex min-h-4 items-center gap-1.5 text-xs ${chosen ? "text-brand" : "text-muted-foreground"}`}>
                    {held && <span aria-hidden className={`bg-brand size-1.5 rounded-full ${css.live}`} />}
                    {state}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto grid grid-cols-2 gap-4 pt-1">
            {[
              [t.time, `${minutes} / 60 min`, minutes / 60],
              [t.cost, `$${cost.toFixed(2)} / $1.00`, cost],
            ].map(([label, value, fill]) => (
              <div key={label as string}>
                <p className="text-muted-foreground flex flex-wrap justify-between gap-x-2 text-xs"><span>{label}</span><span className="text-foreground tabular-nums">{value}</span></p>
                <div aria-hidden className="bg-foreground/10 mt-1.5 h-1.5 overflow-hidden rounded-full">
                  <div className="bg-brand h-full rounded-full transition-[width] duration-[1200ms]" style={{ width: `${(fill as number) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-border/10 grid grid-cols-4 border-t">
        {t.phases.map((name, i) => (
          <button key={name} type="button" aria-pressed={phase === i + 1} onClick={() => { setPlaying(false); setPhase(i + 1); }} className="text-muted-foreground hover:text-foreground aria-pressed:text-foreground relative py-3 text-sm font-medium">
            <span aria-hidden className={`absolute inset-x-0 top-0 h-0.5 transition-colors ${phase > i ? "bg-brand" : "bg-transparent"}`} />
            {name}
          </button>
        ))}
      </div>
    </figure>
  );
}
