"use client";

import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import css from "@/components/site/marketplace-journey.module.css";

// x and y say which part of each screen the slow zoom moves towards.
const scenes = [
  { tab: "Hunt", title: "You spot your card.", text: "Drag VRAM to what your model needs, set a price ceiling and the list shrinks to machines worth renting.", file: "filters", alt: "Marketplace filters beside matching GPU machines", x: 15, y: 30 },
  { tab: "Deploy", title: "You make it yours.", text: "Choose the GPU, CPU and RAM. Use a saved app or your own Docker image, set the startup script, variables, ports and SSH, then deploy.", file: "custom-image", alt: "Configure Deployment screen with the Image name field", x: 55, y: 20 },
  { tab: "Run", title: "It’s your machine now.", text: "Every session sits in one list with its time, traffic and cost. Chat with the host from the same row.", file: "sessions", alt: "Session list with duration, cost and host chat buttons", x: 80, y: 40 },
  { tab: "Debug", title: "Something broke. You can see why.", text: "Container output sits beside the system log, so you find the line that matters without guessing.", file: "logs", alt: "System logs and container logs side by side", x: 75, y: 95 },
  { tab: "Ask", title: "Or just ask.", text: "The AI Assistant reads the failed session and tells you what to check next.", file: "assistant", alt: "AI Assistant explaining a failed session", x: 50, y: 45 },
];

export default function Journey({ href }: { href: string }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const scene = scenes[active];

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  return (
    <section className="px-4 py-16 sm:py-24">
      <div className="max-w-container mx-auto flex flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-brand text-sm font-semibold tracking-widest uppercase">Your first rental</p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">See it before you spend a cent.</h2>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {scenes.map((s, i) => (
            <button key={s.tab} type="button" aria-pressed={i === active} onClick={() => { setActive(i); setPlaying(false); }} className="flex flex-col gap-2 text-left">
              <span className="bg-foreground/10 h-1 w-full overflow-hidden rounded-full">
                {/* The bar filling is also the timer: when it ends, the next scene starts. */}
                {i === active && (
                  <span className={`bg-brand block h-full ${playing ? css.progress : "w-full"}`} onAnimationEnd={() => setActive((active + 1) % scenes.length)} />
                )}
              </span>
              <span className={`text-xs font-semibold sm:text-sm ${i === active ? "text-foreground" : "text-muted-foreground"}`}>{s.tab}</span>
            </button>
          ))}
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[1fr_2.2fr]">
          <div key={scene.tab} className="animate-appear flex flex-col items-start gap-4">
            <h3 className="text-2xl font-semibold tracking-tight sm:text-4xl">{scene.title}</h3>
            <p className="text-muted-foreground text-lg">{scene.text}</p>
            <a href={href} target="_blank" rel="noopener" className="bg-foreground text-background inline-flex min-h-12 items-center gap-2 rounded-lg px-6 font-semibold">
              Try it on a live machine <ArrowRight aria-hidden className="size-4" />
            </a>
            <button type="button" onClick={() => setPlaying(!playing)} className="text-muted-foreground flex items-center gap-2 text-sm">
              {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
              {playing ? "Pause the tour" : "Play the tour"}
            </button>
          </div>
          <a href={`/gpu-marketplace/${scene.file}.webp`} target="_blank" rel="noopener" aria-label={`Open full size: ${scene.alt}`}
            className="border-brand/30 bg-background relative block aspect-[16/11] overflow-hidden rounded-2xl border shadow-[0_0_90px_-30px_var(--brand)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={scene.file} src={`/gpu-marketplace/${scene.file}.webp`} alt={scene.alt} className={`${css.zoom} size-full object-contain`} style={{ transformOrigin: `${scene.x}% ${scene.y}%` }} />
          </a>
        </div>
      </div>
    </section>
  );
}
