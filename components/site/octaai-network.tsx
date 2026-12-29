"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// An illustration of requests moving from the queue to machines around the
// world and back. It is not live data, and the node positions are made up.
const colors = ["", "#38bdf8", "#fbbf24", "#34d399"]; // "" takes the brand colour.

type V = [number, number, number];

// Points spread evenly over a sphere.
const spread = (count: number, shift = 0): V[] =>
  Array.from({ length: count }, (_, i) => {
    const y = 1 - ((i + 0.5) / count) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996 + shift;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
const DOTS = spread(1500);
const NODES = spread(46, 1.3);
// Each node is linked to its two nearest neighbours, as points along the surface.
const LINKS: V[][] = (() => {
  const seen = new Set<string>();
  const dist = (a: V, b: V) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  return NODES.flatMap((a, i) =>
    NODES.map((b, j) => ({ j, d: dist(a, b) }))
      .filter(({ j }) => j !== i)
      .sort((x, y) => x.d - y.d)
      .slice(0, 2)
      .flatMap(({ j }) => {
        const key = [i, j].sort().join("-");
        if (seen.has(key)) return [];
        seen.add(key);
        return [
          Array.from({ length: 9 }, (_, k) => {
            const v = a.map((n, x) => n + ((NODES[j][x] - n) * k) / 8);
            const scale = (1 + Math.sin((k / 8) * Math.PI) * 0.04) / Math.hypot(...v);
            return v.map((n) => n * scale) as V;
          }),
        ];
      }),
  );
})();
// Faint points of light around the globe, as fractions of the canvas.
const STARS = Array.from({ length: 90 }, (_, i) => [(i * 0.618034) % 1, (i * 0.754877) % 0.85]);

type Job = { model: number; node: number; born: number; run: number; mine: boolean; stage: number };
const OUT = 1.1;
const BACK = 1;

const status = ["Pick a model to send your own request", "Sent to the queue", "Running on a node", "Answer received"];

export function NetworkFlow({ models }: { models: string[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const send = useRef<(model: number) => void>(() => {});
  const [stage, setStage] = useState(0);
  const [picked, setPicked] = useState(-1);
  const names = models.join("|");

  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext("2d");
    if (!el || !c) return;
    const list = names.split("|");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let jobs: Job[] = [];
    let time = 10;
    let next = 10;
    let last = 0;
    let frame = 0;
    let spin = 0.4;
    let speed = 0.09;
    let drag: number | null = null;
    let pulse = 0;

    // Turn about the vertical axis, then tip the north pole towards the viewer.
    const turn = ([x, y, z]: V): V => {
      const rx = x * Math.cos(spin) + z * Math.sin(spin);
      const rz = z * Math.cos(spin) - x * Math.sin(spin);
      return [rx, y * Math.cos(0.38) - rz * Math.sin(0.38), y * Math.sin(0.38) + rz * Math.cos(0.38)];
    };

    const spawn = (born: number, model = Math.floor(Math.random() * list.length), mine = false) => {
      // Send it to a free machine on the side facing us.
      const free = NODES.map((_, i) => i).filter((i) => {
        const p = turn(NODES[i]);
        return p[2] > 0.3 && Math.abs(p[1]) < 0.85 && !jobs.some((j) => j.node === i);
      });
      if (!free.length) return;
      const node = free[Math.floor(Math.random() * free.length)];
      jobs.push({ model, node, born, run: mine ? 2 : 1.4 + Math.random() * 2.6, mine, stage: 1 });
    };

    const draw = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      const scale = Math.min(devicePixelRatio, 2);
      if (el.width !== Math.round(width * scale) || el.height !== Math.round(height * scale)) {
        el.width = Math.round(width * scale);
        el.height = Math.round(height * scale);
      }
      c.setTransform(scale, 0, 0, scale, 0, 0);
      c.clearRect(0, 0, width, height);

      const style = getComputedStyle(el);
      const brand = style.getPropertyValue("--brand").trim() || "#e10be0";
      const back = style.getPropertyValue("--background").trim() || "#09090b";
      const text = style.color;
      const glow = document.documentElement.classList.contains("dark") ? "lighter" : "source-over";
      const color = (model: number) => colors[model % colors.length] || brand;

      const cx = width / 2;
      const R = Math.min(width * 0.45, height * 0.36);
      const cy = R * 1.25;
      const hub = { x: cx, y: height - 68 };
      const project = (v: V, lift = 1) => {
        const [x, y, z] = turn(v);
        const near = 1 + z * 0.08;
        return { x: cx + x * R * near * lift, y: cy - y * R * near * lift, z };
      };
      const circle = (x: number, y: number, r: number) => {
        c.beginPath();
        c.arc(x, y, Math.max(r, 0), 0, Math.PI * 2);
      };
      const halo = (x: number, y: number, r: number, fill: string, alpha: number) => {
        const g = c.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, fill);
        g.addColorStop(1, "transparent");
        c.globalAlpha = alpha;
        c.fillStyle = g;
        circle(x, y, r);
        c.fill();
      };

      c.fillStyle = text;
      STARS.forEach(([x, y], i) => {
        c.globalAlpha = 0.1 + 0.25 * Math.max(Math.sin(time * 0.9 + i), 0);
        c.fillRect(x * width, y * height, 1.5, 1.5);
      });

      // Two orbits, each drawn in a back and a front half around the globe.
      const orbit = (rx: number, ry: number, tilt: number, way: number, front: boolean) => {
        c.globalAlpha = front ? 0.45 : 0.18;
        c.strokeStyle = brand;
        c.lineWidth = 1;
        c.beginPath();
        c.ellipse(cx, cy, rx, ry, tilt, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
        c.stroke();
        const angle = (((time * way) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        if (angle < Math.PI !== front) return;
        const x = cx + Math.cos(angle) * rx * Math.cos(tilt) - Math.sin(angle) * ry * Math.sin(tilt);
        const y = cy + Math.cos(angle) * rx * Math.sin(tilt) + Math.sin(angle) * ry * Math.cos(tilt);
        halo(x, y, 14, brand, 0.9);
        c.globalAlpha = 1;
        c.fillStyle = text;
        circle(x, y, 2);
        c.fill();
      };
      const orbits = (front: boolean) => {
        orbit(R * 1.42, R * 0.36, -0.22, 0.45, front);
        orbit(R * 1.62, R * 0.5, 0.16, -0.3, front);
      };

      // Atmosphere and body of the globe.
      halo(cx, cy, R * 1.25, brand, 0.55);
      orbits(false);
      c.globalAlpha = 1;
      c.fillStyle = back;
      circle(cx, cy, R);
      c.fill();
      halo(cx - R * 0.3, cy - R * 0.4, R * 1.2, brand, 0.24);
      const rim = c.createRadialGradient(cx, cy, R * 0.72, cx, cy, R);
      rim.addColorStop(0, "transparent");
      rim.addColorStop(1, brand);
      c.globalAlpha = 0.42;
      c.fillStyle = rim;
      circle(cx, cy, R);
      c.fill();

      c.fillStyle = brand;
      for (const dot of DOTS) {
        const p = project(dot);
        if (p.z < 0) continue;
        c.globalAlpha = 0.2 + p.z * 0.7;
        c.fillRect(p.x, p.y, 2, 2);
      }

      c.strokeStyle = brand;
      c.lineWidth = 1;
      for (const link of LINKS) {
        const points = link.map((v) => project(v));
        if (points[4].z < 0.05) continue;
        c.globalAlpha = 0.12 + points[4].z * 0.28;
        c.beginPath();
        points.forEach((p) => c.lineTo(p.x, p.y));
        c.stroke();
      }
      orbits(true);

      // The machines.
      const busy = new Map(jobs.filter((j) => time - j.born >= OUT && time - j.born < OUT + j.run).map((j) => [j.node, j]));
      NODES.forEach((v, i) => {
        const p = project(v);
        if (p.z < 0.05) return;
        const job = busy.get(i);
        const size = 3 + p.z * 4;
        if (job) {
          const fill = color(job.model);
          const age = time - job.born - OUT;
          const rise = Math.min(age * 4, 1) * Math.min((job.run - age) * 4, 1);
          const tip = project(v, 1 + 0.22 * rise);
          const beam = c.createLinearGradient(p.x, p.y, tip.x, tip.y);
          beam.addColorStop(0, fill);
          beam.addColorStop(1, "transparent");
          c.globalCompositeOperation = glow;
          halo(p.x, p.y, 26, fill, 0.55 * rise);
          c.globalAlpha = rise;
          c.strokeStyle = beam;
          c.lineWidth = 3;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(p.x, p.y);
          c.lineTo(tip.x, tip.y);
          c.stroke();
          // Shockwave as the request lands.
          if (age < 0.7) {
            c.strokeStyle = fill;
            c.lineWidth = 1.5;
            c.globalAlpha = 1 - age / 0.7;
            circle(p.x, p.y, 4 + age * 34);
            c.stroke();
          }
          c.globalCompositeOperation = "source-over";
        }
        c.globalAlpha = job ? 1 : 0.25 + p.z * 0.45;
        c.fillStyle = job ? color(job.model) : text;
        c.beginPath();
        c.roundRect(p.x - size / 2, p.y - size / 2, size, size, 1.5);
        c.fill();
      });

      // Requests out, answers back.
      for (const job of jobs) {
        const age = time - job.born;
        const returning = age - OUT - job.run;
        if (age >= OUT && returning < 0) {
          if (!job.mine) continue;
        }
        const p = project(NODES[job.node]);
        const side = p.x < cx ? -1 : 1;
        const a = [hub.x, hub.y - 16];
        const b = [hub.x + side * R * 0.2, hub.y - R * 0.7];
        const d = [p.x + side * R * 0.08, p.y + (hub.y - p.y) * 0.25];
        const at = (t: number) => {
          const u = 1 - t;
          const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
          return [0, 1].map((k) => w[0] * a[k] + w[1] * b[k] + w[2] * d[k] + w[3] * (k ? p.y : p.x));
        };
        const line = (from: number, to: number) => {
          c.beginPath();
          for (let i = 0; i <= 14; i++) {
            const [x, y] = at(from + ((to - from) * i) / 14);
            if (i) c.lineTo(x, y);
            else c.moveTo(x, y);
          }
          c.stroke();
        };
        const fill = color(job.model);
        c.lineCap = "round";
        c.strokeStyle = fill;
        c.globalAlpha = job.mine ? 0.55 : 0.16;
        c.lineWidth = job.mine ? 2 : 1;
        line(0, returning < 0 ? Math.min(age / OUT, 1) : 1);

        if (returning >= 0 || age < OUT) {
          const raw = returning < 0 ? age / OUT : returning / BACK;
          const eased = raw * raw * (3 - 2 * raw);
          const head = returning < 0 ? eased : 1 - eased;
          c.globalCompositeOperation = glow;
          for (let k = 0; k < 9; k++) {
            const s = Math.min(Math.max(head + (returning < 0 ? -k : k) * 0.028, 0), 1);
            const t = Math.min(Math.max(head + (returning < 0 ? -k - 1 : k + 1) * 0.028, 0), 1);
            c.globalAlpha = 1 - k / 9;
            c.strokeStyle = fill;
            c.lineWidth = (job.mine ? 6 : 3.5) * (1 - k / 11);
            line(s, t);
          }
          const [x, y] = at(head);
          halo(x, y, job.mine ? 22 : 13, fill, 0.8);
          c.globalAlpha = 1;
          c.fillStyle = returning < 0 ? fill : text;
          circle(x, y, job.mine ? 4.5 : 2.8);
          c.fill();
          c.globalCompositeOperation = "source-over";
        }

        if (job.mine) {
          const label = returning < 0 ? "Your request" : "Your answer";
          const [x, y] = age < OUT ? at(Math.min(age / OUT, 1)) : returning < 0 ? [p.x, p.y] : at(Math.max(1 - returning / BACK, 0));
          c.font = `600 12px ${style.fontFamily}`;
          const w = c.measureText(label).width + 18;
          const left = Math.min(Math.max(x + 12, 4), width - w - 4);
          c.globalAlpha = 0.92;
          c.fillStyle = back;
          c.beginPath();
          c.roundRect(left, y - 30, w, 24, 12);
          c.fill();
          c.strokeStyle = fill;
          c.lineWidth = 1;
          c.stroke();
          c.globalAlpha = 1;
          c.fillStyle = text;
          c.textBaseline = "middle";
          c.textAlign = "left";
          c.fillText(label, left + 9, y - 18);
        }
      }

      // The queue every request passes through.
      c.globalCompositeOperation = glow;
      halo(hub.x, hub.y, 64 + pulse * 24, brand, 0.5 + pulse * 0.3);
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 1;
      c.fillStyle = back;
      circle(hub.x, hub.y, 17);
      c.fill();
      c.strokeStyle = brand;
      c.lineWidth = 3;
      c.stroke();
      c.lineWidth = 1.5;
      [[26, 1], [33, -0.6]].forEach(([r, way]) => {
        for (let i = 0; i < 3; i++) {
          c.globalAlpha = 0.6;
          c.beginPath();
          c.arc(hub.x, hub.y, r, time * way + i * 2.09, time * way + i * 2.09 + 1.1);
          c.stroke();
        }
      });
      c.globalAlpha = 0.6;
      c.fillStyle = text;
      c.font = `500 12px ${style.fontFamily}`;
      c.textAlign = "left";
      c.textBaseline = "middle";
      c.fillText("Queue", hub.x + 44, hub.y);
      c.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      time += dt;
      if (drag === null) {
        spin += speed * dt;
        speed += (0.09 - speed) * Math.min(dt * 1.5, 1);
      }
      pulse = Math.max(pulse - dt * 2.5, 0);
      if (time >= next && jobs.length < 9) {
        spawn(time);
        next = time + 0.25 + Math.random() * 0.45;
      }
      for (const job of jobs) {
        const age = time - job.born;
        const now = age >= OUT + job.run + BACK ? 3 : age >= OUT ? 2 : 1;
        if (now !== job.stage) {
          job.stage = now;
          if (now === 3) pulse = 1;
          if (job.mine) setStage(now);
        }
      }
      jobs = jobs.filter((j) => j.stage < 3);
      draw();
      frame = requestAnimationFrame(tick);
    };

    // Start with work already under way.
    for (let i = 0; i < 6; i++) spawn(time - 0.3 - Math.random() * 2);

    send.current = (model) => {
      jobs = jobs.filter((j) => !j.mine);
      spawn(time, model, true);
      pulse = 1;
      setPicked(model);
      setStage(still ? 3 : 1);
      if (still) draw();
    };

    const down = (e: PointerEvent) => {
      drag = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (drag === null) return;
      const by = (e.clientX - drag) / 220;
      drag = e.clientX;
      spin += by;
      speed = Math.max(-2, Math.min(by * 30, 2));
      if (still) draw();
    };
    const up = () => (drag = null);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (still) draw();
      else if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(el);
    const resize = new ResizeObserver(() => still && draw());
    resize.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [names]);

  return (
    <figure className="relative flex flex-col items-center gap-4">
      <canvas
        ref={canvas}
        role="img"
        aria-label="A globe of machines. Requests leave a queue, run on a node and return with an answer."
        className="text-foreground block h-[460px] w-full cursor-grab touch-pan-y active:cursor-grabbing sm:h-[680px]"
      />
      <div className="flex flex-wrap justify-center gap-2">
        {models.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={picked === i}
            onClick={() => send.current(i)}
            className={`glass-4 hover:border-brand/60 flex items-center gap-2 rounded-full border py-2 pr-3 pl-4 text-sm font-semibold transition-transform active:scale-95 ${picked === i ? "border-brand" : "border-border/15"}`}
          >
            <span aria-hidden className={`size-2 rounded-full ${colors[i % colors.length] ? "" : "bg-brand"}`} style={{ background: colors[i % colors.length] || undefined }} />
            {name}
            <ArrowUp aria-hidden className="text-muted-foreground size-3.5" />
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-muted-foreground text-sm">{status[stage]}</p>
      <figcaption className="text-muted-foreground/70 text-[11px]">Illustration. Drag to spin the globe.</figcaption>
    </figure>
  );
}
