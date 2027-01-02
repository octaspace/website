"use client";

import { useState, type ReactNode } from "react";

/* All panels stay in the HTML, so search engines can read the hidden ones. */
export default function Tabs({ names, panels }: { names: string[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {names.map((name, i) => (
          <button key={name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
            className={`min-w-0 rounded-xl border p-3 text-center text-xs break-words hyphens-auto transition sm:rounded-2xl sm:p-5 sm:text-left sm:text-base ${i === active ? "border-brand bg-brand/15 shadow-[0_0_40px_-18px_var(--brand)]" : "border-foreground/10 text-muted-foreground hover:border-brand/50"}`}>
            <span className="text-brand block font-mono text-sm max-sm:hidden">0{i + 1}</span>
            <span className="font-semibold">{name}</span>
          </button>
        ))}
      </div>
      {panels.map((panel, i) => <div key={names[i]} hidden={i !== active} className="animate-appear">{panel}</div>)}
    </div>
  );
}
