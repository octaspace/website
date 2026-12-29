"use client";

import T from "@/components/site/ai-t";
import { amount, price, type Model } from "@/components/site/octaai-prices";
import { AudioLines, Box, ImageIcon, MessageSquare, Music, Video } from "lucide-react";
import { useState } from "react";

type Group = { title: string; models: Model[] };

const icons: Record<string, typeof Box> = { "Language models": MessageSquare, Images: ImageIcon, Video, Music, "Speech to text": AudioLines, "3D mesh": Box };

export function ModelTable({ groups }: { groups: Group[] }) {
  const filled = groups.filter((g) => g.models.length);
  const [filter, setFilter] = useState("All");
  const tokens = filter === "All" || filter === "Language models";
  const columns = "sm:grid-cols-[2.25rem_1fr_8rem_8rem]";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {["All", ...filled.map((g) => g.title)].map((title) => (
          <button
            key={title}
            type="button"
            aria-pressed={filter === title}
            onClick={() => setFilter(title)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${filter === title ? "border-foreground bg-foreground text-background" : "border-border/15 text-muted-foreground"}`}
          >
            <T>{title}</T>
          </button>
        ))}
      </div>
      {/* Every row stays in the HTML for search engines; the filter only hides. */}
      <ul className="glass-1 border-border/10 overflow-hidden rounded-2xl border">
        {/* The unit is said once here, so the rows carry only the numbers. */}
        <li className={`bg-brand/10 grid gap-x-4 px-5 py-3 text-xs font-semibold max-sm:hidden ${columns}`}>
          <span className="col-span-2"><T>Model</T></span>
          {tokens ? (
            <>
              <span className="text-right"><T>Input</T> / 1M tokens</span>
              <span className="text-right"><T>Output</T> / 1M tokens</span>
            </>
          ) : (
            <span className="col-span-2 text-right"><T>Price</T></span>
          )}
        </li>
        {filled.flatMap((g) =>
          g.models.map((m) => (
            <li key={`${g.title}-${m.id}`} hidden={filter !== "All" && filter !== g.title} className="border-border/10 hover:bg-brand/5 border-b last:border-0">
              <div className={`grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 px-5 py-4 text-sm ${columns}`}>
                <Icon title={g.title} />
                <div className="min-w-0">
                  <h3 className="font-semibold">{m.name}</h3>
                  <p className="text-muted-foreground truncate text-xs">{m.context_tokens ? `${Math.round(m.context_tokens / 1024)}K context` : m.id}</p>
                </div>
                <Prices model={m} />
              </div>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}

function Prices({ model }: { model: Model }) {
  const find = (label: string) => model.prices.find((p) => p.label === label);
  const input = find("Input tokens");
  const output = find("Output tokens");

  if (input && output)
    return (
      <>
        {[["Input", input], ["Output", output]].map(([label, p]) => (
          <p key={label as string} className="tabular-nums max-sm:col-start-2 sm:text-right">
            <span className="text-muted-foreground mr-2 sm:hidden"><T>{label as string}</T></span>
            {amount(p as typeof input)}
            <span className="text-muted-foreground ml-1 sm:hidden">/ 1M</span>
          </p>
        ))}
      </>
    );

  return (
    <p className="tabular-nums max-sm:col-start-2 sm:col-span-2 sm:text-right">
      {model.prices.filter((p) => p.label !== "Cached input tokens" && p.unit !== "fetch").map(price).join(", ")}
    </p>
  );
}

function Icon({ title }: { title: string }) {
  const Glyph = icons[title] ?? Box;
  return (
    <span aria-hidden className="bg-brand/10 flex size-9 items-center justify-center rounded-full">
      <Glyph className="text-brand size-4" strokeWidth={1.5} />
    </span>
  );
}
