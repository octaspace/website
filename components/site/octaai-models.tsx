"use client";

import { AudioLines, Box, ImageIcon, MessageSquare, Music, Video } from "lucide-react";
import { useState } from "react";

type Group = { title: string; models: { id: string; name: string; note: string; prices: string[] }[] };

const icons: Record<string, typeof Box> = { "Language models": MessageSquare, Images: ImageIcon, Video, Music, "Speech to text": AudioLines, "3D mesh": Box };

export function ModelTable({ groups }: { groups: Group[] }) {
  const filled = groups.filter((g) => g.models.length);
  const [filter, setFilter] = useState("All");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        {["All", ...filled.map((g) => g.title)].map((title) => (
          <button
            key={title}
            type="button"
            aria-pressed={filter === title}
            onClick={() => setFilter(title)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${filter === title ? "border-brand bg-brand/15 text-brand" : "border-border/15 text-muted-foreground"}`}
          >
            {title}
          </button>
        ))}
      </div>
      {/* Every row stays in the HTML for search engines; the filter only hides. */}
      <ul className="glass-1 border-border/10 overflow-hidden rounded-2xl border">
        {filled.flatMap((g) =>
          g.models.map((m) => (
            <li key={`${g.title}-${m.id}`} hidden={filter !== "All" && filter !== g.title} className="border-border/10 hover:bg-brand/5 border-b last:border-0">
              <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 px-5 py-4 text-sm sm:grid-cols-[auto_1fr_auto]">
                <Icon title={g.title} />
                <div className="min-w-0">
                  <h3 className="font-semibold">{m.name}</h3>
                  <p className="text-muted-foreground truncate text-xs">{m.note}</p>
                </div>
                <p className="flex flex-wrap gap-x-6 gap-y-1 tabular-nums max-sm:col-start-2">
                  {m.prices.map((p) => <span key={p}>{p}</span>)}
                </p>
              </div>
            </li>
          )),
        )}
      </ul>
    </div>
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
