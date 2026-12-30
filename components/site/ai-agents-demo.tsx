"use client";

import { Cpu, Search, Square, Terminal } from "lucide-react";
import { useEffect, useState } from "react";

// Sample values from the public example on octa.space. Not live data.
const steps = [
  { icon: Search, tool: "search_machines", result: "RTX 4090 · 24 GB · Germany · $0.47/h" },
  { icon: Cpu, tool: "rent_machine", result: "Limits: 60 minutes, $1" },
  { icon: Terminal, tool: "ssh", result: "Runs Whisper, copies transcripts back" },
  { icon: Square, tool: "stop_session", result: "Stopped after 25 min · $0.21" },
];
const prompt = "Transcribe ./recordings on a rented GPU. Spend at most $1.";

export function AgentDemo() {
  // Starts complete so it reads without JavaScript or motion.
  const [tick, setTick] = useState(prompt.length + 80);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTick((t) => (t > prompt.length + 110 ? 0 : t + 1)), 60);
    return () => clearInterval(id);
  }, []);

  const shown = Math.min(steps.length, Math.max(0, Math.floor((tick - prompt.length) / 18)));
  return (
    <figure className="glass-4 border-brand/30 w-full min-w-0 overflow-hidden rounded-3xl border text-left shadow-[0_0_80px_-30px_var(--brand)]">
      <figcaption className="border-border/10 flex justify-between border-b px-5 py-3 text-sm">
        <span className="font-semibold">Your agent + OctaSpace</span>
        <span className="text-muted-foreground text-xs">Illustration</span>
      </figcaption>
      <p className="min-h-20 px-5 pt-4 font-mono text-sm">
        <span className="text-brand">&gt; </span>
        {prompt.slice(0, tick)}
        <span aria-hidden className="bg-brand ml-0.5 inline-block h-4 w-1.5 align-middle motion-safe:animate-pulse" />
      </p>
      <ol className="flex flex-col gap-2 p-4">
        {steps.map(({ icon: Icon, tool, result }, i) => (
          <li key={tool} className={`border-border/10 flex items-center gap-3 rounded-xl border p-3 transition duration-500 ${i < shown ? "" : "translate-y-2 opacity-15"} ${i === shown - 1 ? "border-brand bg-brand/10" : ""}`}>
            <span className="bg-brand/15 text-brand flex size-10 shrink-0 items-center justify-center rounded-lg">
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="min-w-0">
              <code className="text-brand block font-mono text-xs">{tool}</code>
              <span className="text-sm">{result}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
