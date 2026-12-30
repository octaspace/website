"use client";

import T, { useTr } from "@/components/site/ai-t";
import { ArrowUp, AudioLines, Box, ImageIcon, MessageSquare, Music, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Media } from "@/components/site/octaai-arts";
import { ChatDemo, SpeechDemo } from "@/components/site/octaai-demos";

const modes = [
  { id: "llm", label: "Chat", icon: MessageSquare, prompt: "Explain attention like I’m new to it" },
  { id: "image", label: "Image", icon: ImageIcon, prompt: "A lighthouse at dusk, painted in oils" },
  { id: "video", label: "Video", icon: Video, prompt: "A chrome dragon bursting out of a black ocean in magenta lightning" },
  { id: "music", label: "Music", icon: Music, prompt: "A deep house loop with a heavy kick" },
  { id: "stt", label: "Speech", icon: AudioLines, prompt: "Transcribe this interview" },
  { id: "3d", label: "3D", icon: Box, prompt: "A T-rex mid-bite, fully textured and animated" },
];

// These fill the stage with their own content once the particles clear.
const real = ["llm", "video", "image", "stt", "3d"];

const N = 9000;
const frac = (n: number) => n - Math.floor(n);
type Point = [x: number, y: number, z: number, hue: number];

/* Where particle i belongs for each kind of output. x is about -1.6..1.6, y about -1..1. */
function shape(id: string, i: number, t: number): Point {
  const a = frac(i * 0.618034), b = frac(i * 0.754877), c = frac(i * 0.569841);
  if (real.includes(id)) {
    // Fly off past the edges and leave the space to the media.
    const rnd = (n: number) => frac(Math.sin((i + n) * 12.9898) * 43758.5453);
    const ang = rnd(1) * Math.PI * 2, far = 2.2 + rnd(2) * 4;
    // Only a few sparks stay visible, and only briefly.
    return [Math.cos(ang) * far, Math.sin(ang) * far, t < 0.4 && i % 5 === 0 ? 0 : -1.5, 270 + 60 * c];
  }
  if (id === "music") {
    // Seven strands of one sound wave, swelling on the beat.
    const strand = i % 7, x = (Math.floor(i / 7) / (N / 7) - 0.5) * 3.2;
    const beat = Math.pow(Math.max(0, Math.sin(t * 6.5)), 4);
    const swell = Math.exp(-x * x * 1.4) * (0.62 - strand * 0.05) * (0.75 + beat * 0.35);
    const y = Math.sin(x * (3.6 + strand * 0.55) - t * (2.4 + strand * 0.3) + strand * 0.8) * swell;
    return [x, y + (c - 0.5) * 0.008, 0, 265 + strand * 13 + x * 12];
  }
  return [0, 0, -1.5, 270];
}

export function OctaGenesis({ studio, facts, prices }: { studio: string; facts: string; prices: Record<string, string> }) {
  const tr = useTr();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [typed, setTyped] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const current = useRef({ id: modes[0].id, burst: false, quiet: true, t: 0 });
  const moved = useRef(false);
  const mode = modes[active];
  const frameRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState("");

  useEffect(() => {
    // No particles on first load; they start with the first change of mode.
    if (active !== 0) moved.current = true;
    current.current = { id: modes[active].id, burst: moved.current, quiet: !moved.current, t: 0 };
    setTyped(0);
    setShown("");
    // Let the burst play before the file appears.
    const reveal = setTimeout(() => setShown(modes[active].id), 450);
    let n = 0;
    const type = setInterval(() => setTyped(++n), 26);
    const next = auto ? setTimeout(() => setActive((active + 1) % modes.length), 7500) : undefined;
    return () => { clearInterval(type); clearTimeout(next); clearTimeout(reveal); };
  }, [active, auto]);

  useEffect(() => {
    const el = canvas.current, stage = box.current;
    const ctx = el?.getContext("2d");
    if (!el || !stage || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const p = Array.from({ length: N }, () => ({ x: (Math.random() - 0.5) * 5, y: (Math.random() - 0.5) * 3, vx: 0, vy: 0 }));
    const mouse = { x: 99, y: 99 };
    let w = 0, h = 0, s = 1, cy = 0, frame = 0, seen = true;

    const size = () => {
      const dpr = Math.min(devicePixelRatio, 1.5);
      const r = el.getBoundingClientRect(), m = stage.getBoundingClientRect();
      w = r.width; h = r.height;
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s = Math.min(w / 3.3, m.height / 2.3);
      cy = m.top - r.top + m.height * 0.46;
      const fr = frameRef.current;
      if (fr) Object.assign(fr.style, { width: `${2 * Math.round(s * 1.36)}px`, height: `${2 * Math.round(s * 0.765)}px`, top: `${Math.round(m.height * 0.46)}px` });
    };
    const draw = () => {
      const now = current.current;
      now.t += 0.016;
      // Fading the last frame instead of clearing it leaves light trails.
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < N; i++) {
        const q = p[i];
        const [x, y, z, hue] = shape(now.id, i, now.t);
        if (still) { q.x = x; q.y = y; }
        if (now.burst && !still) {
          const ang = Math.atan2(q.y, q.x) + 1.3, f = 0.012 + (i % 100) * 0.0005;
          q.vx += Math.cos(ang) * f; q.vy += Math.sin(ang) * f;
        }
        const k = 0.045 + (i % 37) * 0.0012;
        q.vx = (q.vx + (x - q.x) * k) * 0.76;
        q.vy = (q.vy + (y - q.y) * k) * 0.76;
        const dx = q.x - mouse.x, dy = q.y - mouse.y, d = dx * dx + dy * dy;
        if (d < 0.09) { q.vx += dx * 0.05; q.vy += dy * 0.05; }
        q.x += q.vx; q.y += q.vy;
        if (z < -1 || now.quiet) continue;
        const dot = i % 90 === 0 ? 3.4 : 1.7 + z * 0.5;
        ctx.fillStyle = `hsl(${hue} 95% ${62 + z * 16}% / 0.8)`;
        ctx.fillRect(w / 2 + q.x * s, cy + q.y * s, dot, dot);
      }
      now.burst = false;
      if (seen && !still) frame = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.x = (e.clientX - r.left - w / 2) / s; mouse.y = (e.clientY - r.top - cy) / s;
    };
    const resize = () => { size(); if (still) draw(); };
    // Stops drawing while the hero is off screen.
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      seen = entry.isIntersecting;
      if (seen) draw();
    });
    size();
    watch.observe(el);
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(frame); watch.disconnect(); removeEventListener("resize", resize); removeEventListener("pointermove", move); };
  }, []);

  return (
    <section className="relative flex min-h-[max(34rem,calc(100svh-4.25rem))] sm:min-h-[max(40rem,calc(100svh-4rem))] flex-col items-center overflow-hidden px-4 pt-3 pb-4 text-center sm:pt-8 sm:pb-6">
      <div aria-hidden className="absolute inset-0 [background:radial-gradient(55%_45%_at_50%_52%,color-mix(in_oklab,var(--brand)_20%,transparent),transparent)]" />
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />

      {facts && (
        <p className="border-brand/30 bg-background/60 relative flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm backdrop-blur">
          <span className="bg-brand size-2 rounded-full motion-safe:animate-pulse" />
          {facts}
        </p>
      )}
      <h1 className="relative mt-3 text-4xl font-semibold tracking-[-0.045em] text-balance sm:mt-4 sm:text-6xl">
        <T>Chat, create and build with AI.</T>
      </h1>
      <p className="relative mt-1 text-xl font-medium sm:text-2xl">
        <T>Watch your prompt</T> <span className="text-[color-mix(in_oklab,var(--brand)_45%,var(--foreground))]"><T>take shape</T></span>
      </p>
      <p className="text-muted-foreground relative mt-2 max-w-xl text-sm sm:mt-3 sm:text-base">
        <T>Private access to open models for chat, images, video, music, speech and 3D. No subscription, pay for what you use.</T>
      </p>

      <div ref={box} className="relative grid w-full flex-1 py-3 sm:py-4">
        {/* Both text demos stay in one cell, so the stage is always as tall as the taller one. */}
        {([["llm", ChatDemo], ["stt", SpeechDemo]] as const).map(([id, Demo]) => (
          <div key={id} aria-hidden={shown !== id} className={`col-start-1 row-start-1 flex min-w-0 items-center justify-center ${shown === id ? "animate-appear" : "invisible"}`}>
            <Demo play={shown === id} />
          </div>
        ))}
        <div ref={frameRef} className={`absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden transition-all duration-1000 ${shown === "image" ? "[&>*]:scale-[1.45]" : ""} ${["video", "image", "3d"].includes(shown) ? "filter-none scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0 blur-2xl"}`}>
          {["video", "image", "3d"].includes(shown) && (
            <div className={`size-full ${shown === "video" ? "[clip-path:inset(3px)] [mask-composite:intersect] [mask-repeat:no-repeat] [mask-image:linear-gradient(90deg,transparent_3px,black_10%,black_90%,transparent_calc(100%-3px)),linear-gradient(transparent_3px,black_12%,black_88%,transparent_calc(100%-3px))] [&_*]:rounded-none" : "flex items-center justify-center"}`}>
              <Media key={shown} id={shown} />
            </div>
          )}
        </div>
      </div>

      <a href={studio} className="border-foreground/15 bg-background/70 relative flex w-full max-w-3xl items-center gap-3 rounded-2xl border py-2 pr-2 pl-4 text-left sm:pl-5 shadow-2xl backdrop-blur-xl">
        <span className="min-w-0 flex-1">
          <span className="text-muted-foreground block text-xs font-semibold"><T>{mode.label}</T> · {prices[mode.id]}</span>
          <span className="block truncate text-sm sm:text-base">{tr(mode.prompt).slice(0, typed)}<span className="bg-brand ml-0.5 inline-block h-4 w-0.5 align-middle motion-safe:animate-pulse" /></span>
        </span>
        <span className="bg-foreground text-background hover:bg-foreground/85 flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-3.5 text-sm sm:px-4 font-semibold whitespace-nowrap transition-colors">
          <span className="max-sm:sr-only"><T>Try in AI Studio</T></span> <ArrowUp aria-hidden className="size-4" />
        </span>
      </a>
      <div role="group" aria-label={tr("Output type")} className="relative mt-3 flex flex-wrap justify-center gap-2">
        {modes.map(({ id, label, icon: Icon }, i) => (
          <button key={id} type="button" aria-pressed={i === active} onClick={() => { setActive(i); setAuto(false); }}
            className={`flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${i === active ? "border-foreground bg-foreground text-background" : "border-border/15 bg-background/60 text-muted-foreground"}`}>
            <Icon aria-hidden className="size-4" /> <T>{label}</T>
          </button>
        ))}
      </div>
    </section>
  );
}
