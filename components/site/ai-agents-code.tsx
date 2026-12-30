"use client";

import { ArrowUpRight, BookOpen } from "lucide-react";
import { useState } from "react";

import T from "@/components/site/ai-t";
import { paint } from "@/components/site/code-paint";
import { CopyButton } from "@/components/site/copy-button";

export function CodeTabs({ tabs }: { tabs: { name: string; file: string; code: string }[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];
  return (
    <div className="border-brand/30 bg-muted/40 w-full min-w-0 overflow-hidden rounded-2xl border text-left shadow-[0_0_60px_-30px_var(--brand)]">
      <div className="border-border/10 flex flex-wrap items-center gap-1 border-b p-2">
        {tabs.map(({ name }, i) => (
          <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="text-muted-foreground aria-pressed:bg-brand/15 aria-pressed:text-brand rounded-md px-3 py-1.5 text-sm font-medium">
            <T>{name}</T>
          </button>
        ))}
        <span className="text-muted-foreground ml-auto px-2 font-mono text-xs">{tab.file}</span>
      </div>
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed sm:p-5 sm:text-[13px]">
        <code key={tab.name} translate="no">{paint(tab.code)}</code>
      </pre>
      <div className="border-border/10 flex justify-center border-t p-3">
        <CopyButton key={tab.name} text={tab.code} />
      </div>
    </div>
  );
}

// The same guide banner the other landing pages use.
export function GuideButton({ href, title }: { href: string; title: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="border-brand/40 bg-brand/5 hover:border-brand group flex w-full flex-wrap items-center gap-4 rounded-2xl border p-4 transition-colors sm:p-5">
      <span className="bg-brand/15 text-brand flex size-11 items-center justify-center rounded-xl">
        <BookOpen aria-hidden className="size-5" />
      </span>
      <span className="min-w-0 flex-1 text-left font-semibold">{title}</span>
      <span className="bg-foreground text-background flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold">
        <T>Open the guide</T>
        <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
