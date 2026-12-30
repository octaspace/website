"use client";

import { Check, Terminal } from "lucide-react";
import { useState } from "react";

import type { AiAgentsCopy } from "@/components/site/ai-agents-copy";

import css from "./ai-agents.module.css";

// The MCP workflow, one step at a time. Every step stays in the HTML (hidden,
// not removed), so search engines and AI assistants can read all of it.
export function WorkflowInspector({ t }: { t: AiAgentsCopy["mcp"] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="border-border/15 rounded-2xl border p-3 sm:p-5">
      <ol aria-label={t.stepsLabel} className="relative flex flex-col gap-1 lg:min-h-[30rem]">
        {t.steps.map((step, i) => {
          const on = i === active;
          return (
            <li key={step.name}>
              <button type="button" aria-expanded={on} aria-controls={`agent-step-${i}`} onClick={() => setActive(i)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors lg:h-[3.5rem] lg:w-72 ${on ? "bg-brand/10" : "hover:bg-foreground/5"}`}>
                <span aria-hidden className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${step.ssh ? "border-brand border-dashed" : "border-brand/40 bg-brand/10"}`}>
                  {step.ssh ? <Terminal className="text-brand size-3.5" /> : <Check className="text-brand size-3.5" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{step.name}</span>
                  <code className="text-muted-foreground block truncate font-mono text-xs">{step.tool}</code>
                </span>
              </button>

              <div id={`agent-step-${i}`} hidden={!on} className={`${css.enter} bg-foreground/[0.03] border-border/10 my-2 rounded-xl border p-5 lg:absolute lg:inset-y-0 lg:right-0 lg:left-80 lg:my-0 lg:content-center lg:overflow-auto lg:p-8`}>
                <p className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${step.ssh ? "border-brand/60 border-dashed" : "border-brand/40 bg-brand/10"}`}>
                  {step.ssh ? t.shellLane : t.toolLane}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{step.name}</h3>
                <p className="text-muted-foreground mt-2 max-w-xl text-pretty">{step.text}</p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {([[t.sends, step.send], [t.returns, step.back]] as const).map(([label, lines]) => (
                    <div key={label} className="bg-background border-border/10 min-w-0 rounded-lg border p-4">
                      <p className="text-muted-foreground text-xs">{label}</p>
                      <ul className="mt-2 flex flex-col gap-1 font-mono text-sm break-words">
                        {lines.map((line) => <li key={line}>{line}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="text-muted-foreground mt-4 text-xs">{t.sample}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
