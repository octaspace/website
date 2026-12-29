"use client";

import { ArrowUp, AudioLines, Box, ImageIcon, MessageSquare, Music, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { isDrawn, Media } from "@/components/site/octaai-arts";
import fx from "@/components/site/octaai-stage.module.css";

const modes = [
  { id: "llm", label: "Chat", icon: MessageSquare, prompt: "Explain how attention works, with a small example" },
  { id: "image", label: "Image", icon: ImageIcon, prompt: "A lighthouse at dusk, painted in oils" },
  { id: "video", label: "Video", icon: Video, prompt: "A chrome dragon bursting out of a black ocean in magenta lightning" },
  { id: "music", label: "Music", icon: Music, prompt: "Lo-fi beat with warm piano and soft rain" },
  { id: "stt", label: "Speech to text", icon: AudioLines, prompt: "Transcribe this interview with timestamps" },
  { id: "3d", label: "3D mesh", icon: Box, prompt: "A T-rex mid-bite, fully textured and animated" },
];

export function OctaStudio({ studio, facts, prices }: { studio: string; facts: string; prices: Record<string, string> }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [run, setRun] = useState(0);
  const mode = modes[active];
  const [typed, setTyped] = useState(mode.prompt.length);

  const canvas = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(true);

  // Light streams from the prompt bar up into the stage.
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const color = getComputedStyle(el).color;
    const dots = Array.from({ length: 150 }, () => ({ t: Math.random(), x: Math.random() * 2 - 1, v: 0.002 + Math.random() * 0.005 }));
    let frame = 0;
    const draw = () => {
      const w = (el.width = el.clientWidth);
      const h = (el.height = el.clientHeight);
      ctx.strokeStyle = color;
      ctx.lineCap = "round";
      for (const d of dots) {
        d.t = (d.t + d.v) % 1;
        const at = (t: number) => [w / 2 + d.x * w * (0.04 + 0.5 * t * t), h * (1 - t)] as const;
        ctx.globalAlpha = Math.sin(d.t * Math.PI) * 0.8;
        ctx.lineWidth = 1 + d.t * 1.5;
        ctx.beginPath();
        ctx.moveTo(...at(d.t));
        ctx.lineTo(...at(Math.max(0, d.t - d.v * 9)));
        ctx.stroke();
      }
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  // Retypes the prompt whenever a tab is chosen, including the current one.
  useEffect(() => {
    const { length } = modes[active].prompt;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(length);
      setDone(true);
      return;
    }
    setTyped(0);
    setDone(false);
    let n = 0;
    const id = setInterval(() => {
      n += 1;
      setTyped(n);
      if (n >= length) {
        clearInterval(id);
        setDone(true);
      }
    }, 28);
    return () => clearInterval(id);
  }, [active, run]);

  // Tours the modes until the visitor picks one.
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % modes.length), 5500);
    return () => clearInterval(id);
  }, [auto]);

  const pick = (i: number) => {
    setActive(i);
    setAuto(false);
    setRun((r) => r + 1);
  };

  return (
    <section className="relative overflow-hidden px-4 pt-14 pb-12">
      <div aria-hidden className={fx.sky} />
      <div aria-hidden className={fx.floor} />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-5 text-center">
        {facts && (
          <p className="border-brand/30 bg-background/50 flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm backdrop-blur">
            <span className="bg-brand size-2 rounded-full motion-safe:animate-pulse" />
            {facts}
          </p>
        )}
        <h1 className="text-5xl font-semibold tracking-[-0.05em] text-balance sm:text-8xl sm:leading-[0.95]">
          One prompt.
          <span className={`${fx.shine} block pb-4`}>Anything out.</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl text-lg">
          OctaAI runs open models for chat, images, video, music, speech to text and 3D. No subscription, pay for what you use.
        </p>
      </div>

      <div className="relative mt-20 sm:mt-32">
        {/* A big outlined word peeking over the cards, like the VRAM figure on the GPU pages. */}
        <span key={mode.id} aria-hidden className={`${fx.word} animate-appear`}>
          {["CHAT", "IMAGE", "VIDEO", "MUSIC", "SPEECH", "3D MESH"][active]}
        </span>
        <div className={`${fx.stage} relative z-10 mx-auto`}>
        {modes.map(({ id, label, icon: Icon }, i) => {
          // Shortest way round the ring, from -2 to 3.
          const off = ((i - active + 8) % 6) - 2;
          const front = off === 0;
          return (
            <div
              key={id}
              className={`${fx.card} ${front ? fx.front : ""}`}
              style={{
                transform: `translateX(-50%) translateX(${off * 58}%) translateZ(${-Math.abs(off) * 220}px) rotateY(${-Math.sign(off) * 38}deg)`,
                opacity: Math.abs(off) > 2 ? 0 : 1 - Math.abs(off) * 0.35,
                zIndex: 10 - Math.abs(off),
              }}
              onClick={front ? undefined : () => pick(i)}
              aria-hidden={!front}
            >
              <div className={fx.screen}>
                {Math.abs(off) <= 1 ? (
                  <div key={front ? run : "side"} className={`flex size-full items-center justify-center ${front ? (done ? fx.resolve : fx.noisy) : ""}`}>
                    <Media id={id} />
                  </div>
                ) : (
                  <Icon className="text-brand size-16" strokeWidth={1} />
                )}
                <span className="bg-background/70 absolute top-3 left-3 flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur">
                  <Icon className="text-brand size-3.5" aria-hidden />
                  {front && !done ? "Generating" : label}
                </span>
                {front && <span className="bg-background/70 text-brand absolute top-3 right-3 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur">{prices[id]}</span>}
                {front && isDrawn(id) && <span className="text-muted-foreground/70 absolute bottom-2 left-4 text-[11px]">Illustration</span>}
              </div>
            </div>
          );
        })}
      </div>

      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        <canvas ref={canvas} aria-hidden className="text-brand pointer-events-none absolute inset-x-0 -top-24 h-28 w-full opacity-40" />
        <a href={studio} className={`${fx.bar} group relative flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center sm:pl-6`}>
          <span className="sr-only">{mode.prompt}</span>
          <span aria-hidden className="min-h-12 min-w-0 flex-1 text-left sm:min-h-0">
            {mode.prompt.slice(0, typed)}
            <span className="bg-brand ml-0.5 inline-block h-[1.1em] w-0.5 align-text-bottom motion-safe:animate-pulse" />
          </span>
          <span className="bg-brand text-background flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold shadow-[0_0_20px_-6px_var(--brand)] transition-transform group-hover:scale-105">
            Try in AI Studio
            <ArrowUp className="size-4" aria-hidden />
          </span>
        </a>
        <div role="group" aria-label="Generation type" className="mt-4 flex flex-wrap justify-center gap-2">
          {modes.map(({ id, label, icon: Icon }, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={i === active}
              onClick={() => pick(i)}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${i === active ? "border-brand bg-brand/20 text-brand" : "border-border/15 bg-background/60 text-muted-foreground hover:text-foreground"}`}
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
