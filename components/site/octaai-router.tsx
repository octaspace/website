"use client";

import T, { useTr } from "@/components/site/ai-t";
import { useEffect, useRef } from "react";

const kinds: Record<string, { label: string; prompt: string; color: string }> = {
  llm: { label: "Chat", prompt: "Summarise this report", color: "#ff2bf5" },
  image: { label: "Image", prompt: "A panther in magenta light", color: "#9d6bff" },
  video: { label: "Video", prompt: "A chrome dragon at sea", color: "#38d9ff" },
  music: { label: "Music", prompt: "Lo-fi beat with soft rain", color: "#3df0a8" },
};

// step: 0 to the queue, 1 waiting, 2 to a node, 3 running, 4 answer on its way back.
type Job = { kind: string; step: number; t: number; node: number; slot: number; run: number };
type P = [number, number];
const SLOTS = 3;

// The same path a request takes on the live dashboard: model, hub queue, node, and back.
// Sample traffic only; the nodes are not real.
export default function OctaRouter({ requests }: { requests: { kind: string; model: string }[] }) {
  const label = useTr();
  const items = requests.filter((r) => kinds[r.kind]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<(kind: string, count: number) => void>(() => {});
  const tr = useTr();
  const queueLabel = tr("Octa queue");
  const list = items.map((r) => `${r.kind}:${r.model.split("/").pop()}`).join("|");

  useEffect(() => {
    const el = canvas.current, c = el?.getContext("2d");
    if (!el || !c || !list) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const models = list.split("|").map((v) => v.split(":"));
    const ids = models.map(([kind]) => kind);
    // Each node runs only some of the models, so it can only pick up those.
    const nodes = [[0, 1], [0, 2], [1, 3], [2, 3]].map((set) => set.map((i) => ids[i % ids.length]));
    let jobs: Job[] = [];
    let answered = 0, frame = 0, last = performance.now(), wait = 0, time = 0, visible = true;
    const flash = models.map(() => 0);
    const add = (kind: string, delay = 0) => jobs.push({ kind, step: 0, t: -delay, node: 0, slot: 0, run: 1.8 + Math.random() * 1.6 });

    const paint = (dt: number) => {
      const dpr = Math.min(devicePixelRatio, 2), w = el.clientWidth, h = el.clientHeight;
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) { el.width = Math.round(w * dpr); el.height = Math.round(h * dpr); }
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h);
      time += dt;
      const small = w < 700, font = getComputedStyle(el).fontFamily;
      const left = small ? 92 : 190, nodeW = small ? 82 : 150, nodeX = w - nodeW - 22, qx = (left + nodeX) / 2;
      const top = 62, hw = small ? 36 : 62, hy = top + (h - top - 30) / 2, lane = (i: number) => hy + (i - (models.length - 1) / 2) * 16, gap = (h - top - 30) / models.length, my = (i: number) => top + gap * (i + 0.5);
      const ngap = (h - top - 30) / nodes.length, ny = (i: number) => top + ngap * (i + 0.5);
      const text = (s: string, x: number, y: number, size: number, alpha = 1, weight = 600, align: CanvasTextAlign = "left") => {
        c.globalAlpha = alpha; c.fillStyle = "#fff"; c.font = `${weight} ${size}px ${font}`; c.textAlign = align; c.textBaseline = "middle";
        c.fillText(s, x, y); c.globalAlpha = 1;
      };
      const box = (x: number, y: number, bw: number, bh: number, r: number, fill: string, stroke?: string) => {
        c.beginPath(); c.roundRect(x, y, bw, bh, r); c.fillStyle = fill; c.fill();
        if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1.5; c.stroke(); }
      };
      // A smooth S-curve between two points, sampled at t.
      const at = (a: P, b: P, t: number): P => {
        const u = 1 - t, m = (a[0] + b[0]) / 2;
        return [u * u * u * a[0] + 3 * u * t * m + t * t * t * b[0], (u * u * u + 3 * u * u * t) * a[1] + (3 * u * t * t + t * t * t) * b[1]];
      };
      const wire = (a: P, b: P, color: string, alpha: number) => {
        const m = (a[0] + b[0]) / 2;
        c.globalAlpha = alpha; c.strokeStyle = color; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(...a); c.bezierCurveTo(m, a[1], m, b[1], ...b); c.stroke(); c.globalAlpha = 1;
      };
      const comet = (a: P, b: P, t: number, color: string, core: string) => {
        c.globalCompositeOperation = "lighter"; c.strokeStyle = color; c.lineCap = "round";
        for (let k = 0; k < 12; k++) {
          c.globalAlpha = 1 - k / 12; c.lineWidth = 6 - k * 0.4;
          c.beginPath(); c.moveTo(...at(a, b, Math.max(t - k * 0.022, 0))); c.lineTo(...at(a, b, Math.max(t - (k + 1) * 0.022, 0))); c.stroke();
        }
        c.globalAlpha = 1; c.shadowColor = color; c.shadowBlur = 18; c.fillStyle = core;
        c.beginPath(); c.arc(...at(a, b, t), 4.5, 0, 7); c.fill();
        c.shadowBlur = 0; c.globalCompositeOperation = "source-over";
      };
      const ease = (t: number) => t * t * (3 - 2 * t);
      const modelAt = (i: number): P => [left, my(i)];
      const hubIn = (i: number): P => [qx - hw, lane(i)];
      const hubOut = (i: number): P => [qx + hw, lane(i)];
      const nodeAt = (i: number): P => [nodeX, ny(i)];

      wait -= dt;
      if (!still && wait < 0) { wait = 0.5; add(ids[Math.floor(Math.random() * ids.length)]); }

      // Oldest first: a free node that runs the model takes the request.
      for (const job of jobs) {
        job.t += dt;
        if (job.step === 0 && job.t >= 0.8) { job.step = 1; job.t = 0; }
        if (job.step === 1) {
          const free = nodes.flatMap((set, n) => {
            if (!set.includes(job.kind)) return [];
            const used = jobs.filter((j) => j.node === n && (j.step === 2 || j.step === 3)).map((j) => j.slot);
            const slot = [0, 1, 2].find((v) => v < SLOTS && !used.includes(v));
            return slot === undefined ? [] : [{ n, slot, load: used.length }];
          }).sort((a, b) => a.load - b.load)[0];
          if (free) { job.step = 2; job.t = 0; job.node = free.n; job.slot = free.slot; }
        }
        if (job.step === 2 && job.t >= 0.6) { job.step = 3; job.t = 0; }
        if (job.step === 3 && job.t >= job.run) { job.step = 4; job.t = 0; }
        if (job.step === 4 && job.t >= 1.3) { job.step = 5; answered++; flash[ids.indexOf(job.kind)] = 1; }
      }
      jobs = jobs.filter((j) => j.step < 5);
      const queued = jobs.filter((j) => j.step === 1);

      models.forEach(([kind], i) => {
        const { color } = kinds[kind];
        wire(modelAt(i), hubIn(i), color, 0.25);
        nodes.forEach((set, n) => { if (set.includes(kind)) wire(hubOut(i), nodeAt(n), color, 0.2); });
      });

      // The hub queue: a small box that holds whatever no node is free to take yet.
      c.shadowColor = "#e100e1"; c.shadowBlur = 18 + Math.min(queued.length, 30);
      box(qx - hw, hy - 58, hw * 2, 116, 18, "#16061c", "#e100e1");
      c.shadowBlur = 0;
      text(queueLabel, qx, hy - 39, small ? 11 : 13, 1, 600, "center");
      const per = small ? 6 : 10;
      for (let k = 0; k < per * 5; k++) {
        const job = queued[k];
        c.fillStyle = job ? kinds[job.kind].color : "rgba(255,255,255,.09)";
        c.beginPath(); c.arc(qx + (k % per - (per - 1) / 2) * 10, hy - 18 + Math.floor(k / per) * 11, 3, 0, 7); c.fill();
      }

      models.forEach(([kind, name], i) => {
        const { color, label } = kinds[kind], y = my(i), lit = flash[i];
        flash[i] = Math.max(lit - dt * 2, 0);
        c.shadowColor = color; c.shadowBlur = lit * 34;
        box(12, y - 30, left - 12, 60, 12, "#100a16", color);
        c.shadowBlur = 0;
        text(tr(label), 22, y - (small ? 8 : 16), 14);
        if (!small) text(name.length > 24 ? `${name.slice(0, 23)}…` : name, 22, y + 1, 11, 0.55, 500);
        // What comes back: lines of text, pixels, frames or a waveform.
        for (let k = 0; k < (small ? 6 : 16); k++) {
          const x = 22 + k * (kind === "video" ? 10 : 7), v = Math.abs(Math.sin(k * 2.3 + i + Math.floor(time * (lit ? 9 : 0))));
          c.globalAlpha = 0.3 + lit * 0.7; c.fillStyle = color;
          if (kind === "music") c.fillRect(x, y + 18 - (2 + v * 8) / 2, 3, 2 + v * 8);
          else if (kind === "video") c.fillRect(x, y + 14, 8, 8);
          else if (kind === "image") { c.globalAlpha *= 0.3 + v * 0.7; c.fillRect(x, y + 15, 6, 6); }
          else c.fillRect(x, y + 17, 2 + v * 4, 3);
        }
        c.globalAlpha = 1;
      });

      nodes.forEach((set, n) => {
        const y = ny(n), running = jobs.filter((j) => j.step === 3 && j.node === n);
        const tint = running.length ? kinds[running[0].kind].color : "rgba(255,255,255,.14)";
        c.shadowColor = tint; c.shadowBlur = running.length * 9;
        box(nodeX, y - 30, nodeW, 60, 12, "#100a16", tint);
        c.shadowBlur = 0;
        text(`Node ${n + 1}`, nodeX + 10, y - 16, 12);
        set.forEach((kind, k) => { c.fillStyle = kinds[kind].color; c.beginPath(); c.arc(nodeX + nodeW - 11 - k * 10, y - 16, 3, 0, 7); c.fill(); });
        for (let slot = 0; slot < SLOTS; slot++) {
          const sy = y - 4 + slot * 10, job = running.find((j) => j.slot === slot);
          box(nodeX + 10, sy, nodeW - 20, 6, 3, "rgba(255,255,255,.08)");
          if (job) box(nodeX + 10, sy, (nodeW - 20) * Math.max(job.t / job.run, 0.06), 6, 3, kinds[job.kind].color);
        }
      });

      for (const job of jobs) {
        const i = ids.indexOf(job.kind), { color } = kinds[job.kind];
        if (job.step === 0 && job.t > 0) comet(modelAt(i), hubIn(i), ease(job.t / 0.8), color, color);
        if (job.step === 2) comet(hubOut(i), nodeAt(job.node), ease(job.t / 0.6), color, color);
        if (job.step === 4) {
          // The answer retraces the route, with a white centre.
          if (job.t < 0.6) comet(nodeAt(job.node), hubOut(i), ease(job.t / 0.6), color, "#fff");
          else comet(hubIn(i), modelAt(i), ease(Math.min((job.t - 0.6) / 0.7, 1)), color, "#fff");
        }
      }

      const stats = [["queued", queued.length], ["running", jobs.filter((j) => j.step === 3).length], ["answered", answered]] as const;
      stats.forEach(([label, value], k) => {
        const x = qx + (k - 1) * (small ? 92 : 120);
        text(String(value), x, 14, small ? 18 : 22, 1, 600, "center");
        text(label, x, 34, 11, 0.55, 500, "center");
      });
      text("Models", 4, top - 10, 11, 0.55, 500);
      text("Nodes", w - 8, top - 10, 11, 0.55, 500, "right");
    };

    api.current = (kind, count) => {
      for (let i = 0; i < count; i++) add(kind, i * 0.05);
      if (still) paint(0);
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) paint(dt);
    };
    const watch = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    watch.observe(el);
    const resize = new ResizeObserver(() => still && paint(0));
    resize.observe(el);
    ids.forEach((kind, i) => add(kind, i * 0.3));
    if (!still) frame = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(frame); watch.disconnect(); resize.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the translation only changes with the page.
  }, [list, queueLabel]);

  return (
    <div className="relative w-full text-white">
      <canvas ref={canvas} role="img" aria-label={label("Requests go from a model to the Octa queue, a node running that model picks them up, and answers come back.")} className="mx-auto block h-[23.5rem] w-full max-w-4xl" />
      <div className="relative flex flex-wrap justify-center gap-2 pt-3 pb-3">
        {items.map(({ kind, model }) => (
          <button key={kind} type="button" onClick={() => api.current(kind, 4)} title={kinds[kind].prompt} className="rounded-full border px-4 py-1.5 text-sm font-semibold transition-transform hover:scale-105" style={{ borderColor: kinds[kind].color, boxShadow: `0 0 24px -8px ${kinds[kind].color}` }}>
            {kinds[kind].label} <span className="font-normal opacity-60">{model.split("/").pop()}</span>
          </button>
        ))}
        <button type="button" onClick={() => items.forEach(({ kind }) => api.current(kind, 14))} className="bg-foreground text-background hover:bg-foreground/85 rounded-full px-6 py-2 text-sm font-semibold transition-colors">
          <T>Flood the queue</T>
        </button>
      </div>
    </div>
  );
}
