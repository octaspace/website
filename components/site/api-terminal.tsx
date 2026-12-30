"use client";

import { useEffect, useState } from "react";

import { paint } from "@/components/site/code-paint";
import { CopyButton } from "@/components/site/copy-button";
import Glow from "@/components/ui/glow";

const examples = (base: string): Record<string, string> => ({
  curl: `curl ${base}/v1/audio/transcriptions \\
  -H "Authorization: Bearer $OCTA_API_KEY" \\
  -F model=openai/whisper-large-v3-turbo \\
  -F file=@meeting.mp3`,
  Python: `import os
from openai import OpenAI

client = OpenAI(
    base_url="${base}/v1",
    api_key=os.environ["OCTA_API_KEY"],
)

result = client.audio.transcriptions.create(
    model="openai/whisper-large-v3-turbo",
    file=open("meeting.mp3", "rb"),
)
print(result.text)`,
  JavaScript: `import fs from "node:fs";
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "${base}/v1",
  apiKey: process.env.OCTA_API_KEY,
});

const result = await client.audio.transcriptions.create({
  model: "openai/whisper-large-v3-turbo",
  file: fs.createReadStream("meeting.mp3"),
});
console.log(result.text);`,
});

export function ApiTerminal({ base }: { base: string }) {
  const all = examples(base);
  const [tab, setTab] = useState("curl");
  const [length, setLength] = useState(0);
  const code = all[tab];

  // Type the example out once, or show it at once for reduced motion.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setInterval(() => setLength((n) => (still ? code.length : Math.min(n + 2, code.length))), 20);
    return () => clearInterval(timer);
  }, [code]);

  return (
    <div className="relative w-full">
      <Glow variant="center" className="opacity-40" />
      <div className="border-border/10 bg-muted/60 relative overflow-hidden rounded-xl border shadow-2xl">
        <div className="border-border/10 flex items-center gap-2 border-b px-4 py-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="bg-foreground/10 hidden size-3 rounded-full sm:block" />
          ))}
          {Object.keys(all).map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === tab}
              onClick={() => { setTab(name); setLength(0); }}
              className={`rounded-md px-3 py-1.5 text-xs ${name === tab ? "glass-4 text-foreground shadow-md" : "text-muted-foreground"}`}
            >
              {name}
            </button>
          ))}
          <span className="ml-auto"><CopyButton text={code} /></span>
        </div>
        {/* All examples share one cell, so the box fits the longest: no scrollbar, no jumping. */}
        <div className="text-foreground/80 grid p-3 text-left font-mono text-[11px] leading-relaxed sm:p-5 sm:text-[13px]">
          {Object.entries(all).map(([name, text]) => (
            <pre key={name} aria-hidden={name !== tab} className={`col-start-1 row-start-1 min-w-0 break-words whitespace-pre-wrap ${name === tab ? "" : "invisible"}`}>
              <code translate="no">
                {paint(name === tab ? text.slice(0, length) : text)}
                <span className="text-foreground animate-pulse">▍</span>
              </code>
            </pre>
          ))}
        </div>
      </div>
    </div>
  );
}
