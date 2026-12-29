"use client";

import { useEffect, useRef, useState } from "react";

import fx from "@/components/site/inference.module.css";
import OctaTrex from "@/components/site/octaai-trex";

// Put files in public/inference/ and set the paths, for example "/inference/image.webp".
// A file set here replaces the drawn illustration for that mode.
const media: Record<string, string> = { llm: "", image: "/img/Lighthouse.png", video: "/video.webm", music: "", stt: "", "3d": "" };

export function Media({ id }: { id: string }) {
  const src = media[id];
  const Art = arts[id as keyof typeof arts];
  if (/\.(mp4|webm)$/.test(src)) return <video src={src} autoPlay muted loop playsInline preload="metadata" className="size-full object-cover" />;
  if (src.endsWith(".mp3")) return <audio src={src} controls preload="none" className="w-4/5" />;
  // eslint-disable-next-line @next/next/no-img-element
  if (src) return <img src={src} alt={`Example ${id} output`} loading="lazy" className="size-full object-cover" />;
  return <Art />;
}

// Progress from 0 to 1 over `seconds`, then holds for `hold` and starts again.
// Runs only while on screen. With reduced motion it shows the finished result.
function useProgress(seconds: number, hold = 4.5) {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }
    let frame = 0;
    let visible = false;
    let elapsed = 0;
    let last = 0;
    let drawn = 0;
    const tick = (now: number) => {
      elapsed = (elapsed + Math.min(now - last, 100) / 1000) % (seconds + hold);
      last = now;
      // 30 updates a second are plenty for these.
      if (now - drawn > 32) {
        drawn = now;
        setP(Math.min(elapsed / seconds, 1));
      }
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [seconds, hold]);
  return [ref, p] as const;
}

const solid = "bg-background rounded-2xl";
const glass = "glass-4 border-border/10 rounded-2xl border shadow-xl";
const cursor = <span className="bg-brand ml-0.5 inline-block h-[1em] w-0.5 align-text-bottom motion-safe:animate-pulse" />;

/* Chat: the example the prompt asks for, written out with its attention arcs. */

const answer = "Each word scores the others, then takes in more of the ones that score highest.".split(" ");
const words = ["The", "cat", "sat", "on", "the", "mat"];
// How much "sat" attends to each other word.
const weights = [[0, 0.3], [1, 1], [3, 0.45], [4, 0.2], [5, 0.7]];
const centre = (i: number) => 25 + i * 50;

function ChatArt() {
  const [ref, p] = useProgress(4);
  const said = Math.round(Math.min(p / 0.6, 1) * answer.length);
  const arcs = Math.max(0, (p - 0.5) / 0.5);
  return (
    <div ref={ref} aria-hidden className="flex w-full max-w-md flex-col px-5">
      <p className="min-h-12 text-left text-sm sm:text-base">
        {answer.slice(0, said).join(" ")}
        {said < answer.length && cursor}
      </p>
      <svg viewBox="0 0 300 104" className="mt-2 w-full overflow-visible" fill="none">
        {weights.map(([to, weight], i) => {
          const from = centre(2);
          const x = centre(to);
          const top = 74 - Math.abs(x - from) * 0.55;
          const d = `M${from} 74 C${from} ${top} ${x} ${top} ${x} 74`;
          const shown = Math.min(Math.max(arcs * 2.2 - i * 0.2, 0), 1);
          return (
            <g key={to} style={{ opacity: shown ? 1 : 0 }}>
              <path d={d} pathLength={100} strokeDasharray="100" strokeDashoffset={100 - shown * 100} stroke="var(--brand)" strokeWidth={0.75 + weight * 3} strokeOpacity={0.25 + weight * 0.6} strokeLinecap="round" />
              {shown === 1 && <path d={d} pathLength={100} className={fx.current} stroke="white" strokeWidth={1.25} strokeLinecap="round" style={{ animationDelay: `${i * -0.4}s` }} />}
            </g>
          );
        })}
        {words.map((word, i) => (
          <g key={i}>
            <rect x={centre(i) - 21} y={76} width={42} height={24} rx={8} fill="var(--background)" />
            <rect x={centre(i) - 21} y={76} width={42} height={24} rx={8} fill={i === 2 ? "var(--brand)" : "currentColor"} fillOpacity={i === 2 ? 0.35 : 0.07} stroke={i === 2 ? "var(--brand)" : "currentColor"} strokeOpacity={i === 2 ? 1 : 0.15} />
            <text x={centre(i)} y={92} textAnchor="middle" fontSize={12} fill="currentColor">{word}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* Image: a painted lighthouse resolving out of noise. */

const W = 320;
const H = 200;

// Small seeded generator, so every visitor gets the same picture.
function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

function paintLighthouse() {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d")!;
  const r = random(7);
  const fill = (color: string | CanvasGradient, points: number[][]) => {
    c.fillStyle = color;
    c.beginPath();
    points.forEach(([x, y]) => c.lineTo(x, y));
    c.fill();
  };
  const strokes = (count: number, x: number, y: number, w: number, h: number, colors: string[], length: number, tilt = 0) => {
    for (let i = 0; i < count; i++) {
      c.strokeStyle = colors[Math.floor(r() * colors.length)];
      c.globalAlpha = 0.25 + r() * 0.5;
      c.lineWidth = 1 + r() * 3;
      const sx = x + r() * w;
      const sy = y + r() * h;
      c.beginPath();
      c.moveTo(sx, sy);
      c.lineTo(sx + length * (0.4 + r()), sy + tilt * (r() - 0.5) * length);
      c.stroke();
    }
    c.globalAlpha = 1;
  };

  const sky = c.createLinearGradient(0, 0, 0, 132);
  sky.addColorStop(0, "#1c1347");
  sky.addColorStop(0.5, "#6d2a78");
  sky.addColorStop(0.82, "#e0567a");
  sky.addColorStop(1, "#ffb26b");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);
  strokes(140, -20, 0, W, 60, ["#2a1b5e", "#4a2070", "#160f38"], 26, 0.3);
  strokes(90, -20, 60, W, 55, ["#b8407f", "#f0766f", "#7d2e7c"], 30, 0.2);

  const sun = c.createRadialGradient(84, 128, 2, 84, 128, 56);
  sun.addColorStop(0, "#fff3c4");
  sun.addColorStop(0.2, "rgba(255,206,120,.95)");
  sun.addColorStop(1, "rgba(255,140,110,0)");
  c.fillStyle = sun;
  c.fillRect(20, 70, 130, 62);

  const sea = c.createLinearGradient(0, 130, 0, H);
  sea.addColorStop(0, "#7a2f68");
  sea.addColorStop(1, "#130d33");
  c.fillStyle = sea;
  c.fillRect(0, 130, W, H - 130);
  strokes(260, -10, 132, W, 68, ["#2b1b57", "#4d2468", "#140e36", "#8b3a73"], 18);
  strokes(70, 62, 133, 34, 60, ["#ffb26b", "#ff8a70", "#ffe0a0"], 12);

  fill("#140c24", [[170, H], [192, 160], [214, 146], [246, 140], [270, 146], [W, 138], [W, H]]);
  strokes(90, 196, 148, 115, 48, ["#3a2147", "#0b0716", "#5a2b52"], 10, 1);

  // Beam first, so the tower sits in front of it.
  const beam = c.createLinearGradient(241, 0, 60, 0);
  beam.addColorStop(0, "rgba(255,236,180,.8)");
  beam.addColorStop(1, "rgba(255,236,180,0)");
  fill(beam, [[241, 52], [40, 24], [40, 76], [241, 60]]);

  fill("#efe3e6", [[232, 142], [237, 68], [253, 68], [260, 142]]);
  fill("#b3809c", [[246, 68], [253, 68], [260, 142], [248, 142]]);
  fill("#c9336f", [[235.6, 90], [254.6, 90], [255.8, 104], [234.6, 104]]);
  fill("#c9336f", [[233.6, 120], [257.4, 120], [258.7, 134], [232.6, 134]]);
  fill("#1b1030", [[232, 68], [232, 63], [258, 63], [258, 68]]);
  fill("#fff3c4", [[237, 63], [237, 50], [253, 50], [253, 63]]);
  fill("#1b1030", [[234, 50], [245, 39], [256, 50]]);
  const lamp = c.createRadialGradient(245, 56, 1, 245, 56, 26);
  lamp.addColorStop(0, "rgba(255,240,190,.9)");
  lamp.addColorStop(1, "rgba(255,240,190,0)");
  c.fillStyle = lamp;
  c.fillRect(219, 30, 52, 52);
  return canvas;
}

function ImageArt() {
  const [ref, p] = useProgress(3.8, 3.5);
  const canvas = useRef<HTMLCanvasElement>(null);
  const source = useRef<HTMLCanvasElement | null>(null);
  const done = Math.min(p / 0.9, 1);

  useEffect(() => {
    const out = canvas.current?.getContext("2d");
    if (!out) return;
    source.current ??= paintLighthouse();
    // Coarse blocks first, then finer, with the noise fading out.
    const block = [40, 32, 20, 16, 10, 8, 5, 4, 2, 1][Math.min(Math.floor(done * 10), 9)];
    out.imageSmoothingEnabled = block > 1;
    out.drawImage(source.current, 0, 0, W / block, H / block);
    out.imageSmoothingEnabled = false;
    out.drawImage(out.canvas, 0, 0, W / block, H / block, 0, 0, W, H);
    const noise = (1 - done) ** 1.4;
    if (noise > 0) {
      const image = out.getImageData(0, 0, W, H);
      const r = random(11 + Math.floor(done * 30));
      for (let i = 0; i < image.data.length; i += 8) {
        const n = (r() - 0.5) * 420 * noise;
        for (let k = 0; k < 8; k++) if (k % 4 !== 3) image.data[i + k] += n;
      }
      out.putImageData(image, 0, 0);
    }
  }, [done]);

  return (
    <div ref={ref} aria-hidden className="flex size-full items-center justify-center p-4">
      <div className="border-border/15 shadow-brand/30 relative aspect-[8/5] max-h-full w-full max-w-sm overflow-hidden rounded-xl border shadow-2xl">
        <canvas ref={canvas} width={W} height={H} className="size-full object-cover" />
        <span className="bg-brand absolute bottom-0 left-0 h-0.5" style={{ width: `${done * 100}%`, opacity: done < 1 ? 1 : 0 }} />
      </div>
    </div>
  );
}

/* Video: film frames, shown only when no video file is set. */

function VideoArt() {
  return (
    <div aria-hidden className="w-full overflow-hidden">
      <div className={`${fx.film} flex w-max`}>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="border-brand/40 mr-3 flex h-20 w-28 items-end overflow-hidden rounded-lg border">
            <span className="bg-brand/40 w-full rounded-t-full" style={{ height: `${25 + (i % 6) * 10}%` }} />
          </span>
        ))}
      </div>
    </div>
  );
}

/* Music: the three parts of the prompt as tracks, filled in as the song plays. */

const piano = [[2, 14, 62], [2, 14, 34], [19, 9, 48], [30, 16, 18], [30, 16, 56], [49, 7, 40], [58, 18, 66], [58, 18, 28], [79, 9, 44], [90, 8, 12]];
const drums = Array.from({ length: 32 }, (_, i) => (i % 8 === 0 ? 100 : i % 8 === 4 ? 75 : i % 2 ? 0 : 30));
const rain = Array.from({ length: 56 }, (_, i) => Math.round(18 + ((i * 37) % 23) * 1.6 + Math.sin(i / 5) * 14));

function Lane({ name, children, at }: { name: string; children: React.ReactNode; at: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-muted-foreground w-12 shrink-0 text-right text-xs">{name}</span>
      <div className="bg-foreground/5 relative h-12 flex-1 overflow-hidden rounded-lg">
        <div className="absolute inset-0 opacity-25">{children}</div>
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>{children}</div>
        <span className="bg-foreground absolute inset-y-0 w-px" style={{ left: `${at}%` }} />
      </div>
    </div>
  );
}

function MusicArt() {
  const [ref, p] = useProgress(5, 1.5);
  const at = p * 100;
  return (
    <div ref={ref} aria-hidden className="flex w-full max-w-md flex-col gap-2 px-4">
      <Lane name="Piano" at={at}>
        {piano.map(([x, w, y], i) => (
          <span key={i} className="bg-brand absolute h-2 rounded-full" style={{ left: `${x}%`, width: `${w}%`, top: `${y}%`, boxShadow: at >= x && at <= x + w ? "0 0 12px 2px var(--brand)" : "none" }} />
        ))}
      </Lane>
      <Lane name="Drums" at={at}>
        <div className="flex h-full items-center justify-between px-1">
          {drums.map((h, i) => (
            <span key={i} className="bg-brand w-1 rounded-full" style={{ height: `${(h * 0.8).toFixed(2)}%` }} />
          ))}
        </div>
      </Lane>
      <Lane name="Rain" at={at}>
        <div className="flex h-full items-center justify-between px-1">
          {rain.map((h, i) => (
            <span key={i} className="bg-foreground/70 w-px" style={{ height: `${h.toFixed(2)}%` }} />
          ))}
        </div>
      </Lane>
    </div>
  );
}

/* Speech to text: the recording plays and the lines appear with timestamps. */

const lines = [
  ["00:00", "Thanks for making the time today."],
  ["00:03", "Happy to. Where should we start?"],
  ["00:06", "With how the project began."],
];
const voice = Array.from({ length: 56 }, (_, i) => 12 + Math.abs(Math.sin(i * 1.7) * Math.sin(i / 4.3)) * 88);

function SpeechArt() {
  const [ref, p] = useProgress(4.2, 2.5);
  return (
    <div ref={ref} aria-hidden className="flex w-full max-w-md flex-col gap-4 px-5">
      <div className="flex h-12 items-center justify-between">
        {voice.map((h, i) => {
          const near = Math.abs(i / voice.length - p) < 0.04 && p < 1;
          return <span key={i} className={`w-[3px] rounded-full ${i / voice.length <= p ? "bg-brand" : "bg-foreground/20"}`} style={{ height: `${Math.min(h * (near ? 1.4 : 1), 100).toFixed(2)}%` }} />;
        })}
      </div>
      <ul className="flex flex-col gap-2 text-left text-xs sm:text-sm">
        {lines.map(([time, text], i) => {
          const part = Math.min(Math.max(p * lines.length - i, 0), 1);
          return (
            <li key={time} className="bg-foreground/5 flex gap-3 rounded-lg px-3 py-2 transition-opacity duration-500" style={{ opacity: part ? 1 : 0 }}>
              <span className="text-muted-foreground shrink-0 tabular-nums">{time}</span>
              <span className="truncate">
                {text.slice(0, Math.round(part * text.length))}
                {part > 0 && part < 1 && cursor}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* 3D mesh: a low-poly chest with iron bands, built face by face while it turns. */

type Point = [number, number, number];
type Face = { points: Point[]; band: boolean };

function chest(): Face[] {
  const faces: Face[] = [];
  // Cross-section of the box and the rounded lid, as [z, y] pairs.
  const lid = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 5) * Math.PI;
    return [-Math.cos(a) * 0.7, 0.1 + Math.sin(a) * 0.55];
  });
  // Slices across the width; the narrow ones are the bands.
  const cuts = [-1.15, -0.85, -0.67, -0.22, 0.22, 0.67, 0.85, 1.15];
  cuts.slice(1).forEach((x1, i) => {
    const x0 = cuts[i];
    const band = i === 1 || i === 5;
    const grow = band ? 1.05 : 1;
    const profile = [[-0.7, -0.7], ...lid, [0.7, -0.7]].map(([z, y]) => [z * grow, y * grow]);
    profile.forEach(([z, y], k) => {
      const [nz, ny] = profile[(k + 1) % profile.length];
      faces.push({ band, points: [[x0, y, z], [x1, y, z], [x1, ny, nz], [x0, ny, nz]] });
    });
  });
  for (const x of [-1.15, 1.15]) {
    faces.push({ band: false, points: [[x, -0.7, -0.7], [x, 0.1, -0.7], [x, 0.1, 0.7], [x, -0.7, 0.7]] });
    faces.push({ band: false, points: lid.map(([z, y]) => [x, y, z] as Point) });
  }
  // The lock plate.
  faces.push({ band: true, points: [[-0.16, -0.12, 0.76], [0.16, -0.12, 0.76], [0.16, 0.24, 0.76], [-0.16, 0.24, 0.76]] });
  return faces;
}

const arts = { llm: ChatArt, image: ImageArt, video: VideoArt, music: MusicArt, stt: SpeechArt, "3d": OctaTrex };

// True when the mode shows a drawing rather than a real file.
export const isDrawn = (id: string) => !media[id];
