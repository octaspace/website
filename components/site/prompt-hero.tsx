"use client";

import { ArrowDown, ArrowUp, ImageIcon, MessageSquare, Music, Video } from "lucide-react";
import { useEffect, useState } from "react";

import fx from "@/components/site/inference.module.css";
import { NetworkGlobe } from "@/components/site/network-globe";

// If AI Studio can prefill a prompt from the URL, put the parameter name here.
const promptParam = "";

const modes = [
  { label: "Chat", icon: MessageSquare, example: "Explain how attention works, with a small example" },
  { label: "Image", icon: ImageIcon, example: "A lighthouse at dusk, painted in oils" },
  { label: "Video", icon: Video, example: "Slow drone shot over a misty pine forest" },
  { label: "Music", icon: Music, example: "Lo-fi beat with warm piano and soft rain" },
];

export function PromptHero({ studio, facts }: { studio: string; facts: string }) {
  const [mode, setMode] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [typed, setTyped] = useState(0);
  const [burst, setBurst] = useState(0);
  const { example } = modes[mode];

  useEffect(() => {
    let n = 0;
    const timer = setInterval(() => {
      n += 1;
      // Hold the finished sentence, then move to the next mode.
      if (n > example.length + 40) setMode((m) => (m + 1) % modes.length);
      else setTyped(Math.min(n, example.length));
    }, 55);
    return () => clearInterval(timer);
  }, [example]);

  const open = () => {
    const url = new URL(studio);
    if (promptParam) url.searchParams.set(promptParam, prompt || example);
    window.location.assign(url.toString());
  };

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-start overflow-hidden px-4 pt-16 pb-80">
      <NetworkGlobe burst={burst} />

      <div className="relative flex w-full max-w-3xl flex-col items-center gap-6 text-center">
        {facts && (
          <p className="glass-1 border-brand/30 flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm">
            <span className="bg-brand size-2 animate-pulse rounded-full" />
            {facts}
          </p>
        )}
        <h1 className="from-foreground via-foreground to-brand bg-linear-to-b bg-clip-text pb-2 text-5xl font-semibold tracking-[-0.04em] text-balance text-transparent sm:text-7xl">
          Your prompt, running on a global GPU network
        </h1>
        <p className="text-muted-foreground text-lg">
          Chat, images, video and music with open AI models. No subscription, pay for what you use.
        </p>
        <div className="glass-1 border-brand/30 shadow-brand/20 focus-within:border-brand flex w-full items-center gap-3 rounded-full border py-2 pr-2 pl-6 shadow-2xl">
          <input
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && open()}
            placeholder={example.slice(0, typed)}
            aria-label="Your prompt"
            className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none sm:text-lg"
          />
          <button type="button" onClick={open} aria-label="Open AI Studio" className="bg-brand text-background flex size-12 shrink-0 items-center justify-center rounded-full">
            <ArrowUp className="size-5" />
          </button>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {modes.map(({ label, icon: Icon }, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === mode}
              onClick={() => { setMode(i); setTyped(0); setBurst((n) => n + 1); }}
              className={`glass-1 flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${i === mode ? "border-brand" : "border-border/15 text-muted-foreground"}`}
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <a href="#more" className="text-muted-foreground absolute bottom-6 flex items-center gap-2 text-sm">
        See models and prices <ArrowDown className="size-4" />
      </a>
    </section>
  );
}
