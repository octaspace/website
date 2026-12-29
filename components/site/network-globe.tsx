"use client";

import { useEffect, useRef } from "react";

type P = [number, number, number];
const KINDS = ["Text", "Image", "Video", "Music", "Speech", "3D"];
// Points spread evenly over a sphere.
const DOTS: P[] = Array.from({ length: 900 }, (_, i) => {
  const y = 1 - (i / 899) * 2;
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r];
});

/* A turning globe with requests flying between nodes. Change `burst` to launch a volley. */
export function NetworkGlobe({ burst }: { burst: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const fire = useRef(0);

  useEffect(() => {
    if (burst) fire.current = 8;
  }, [burst]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const css = getComputedStyle(canvas);
    const brand = css.getPropertyValue("--brand").trim();
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let tick = 0;
    let count = 0;
    const arcs: { a: P; b: P; t: number; kind: string }[] = [];

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // A large planet rising from the bottom edge.
      const R = Math.max(w * 0.42, 320);
      const cy = h + R * 0.3;
      const spin = tick * 0.0016;
      const project = ([x, y, z]: P, lift = 1) => {
        const rx = x * Math.cos(spin) + z * Math.sin(spin);
        const rz = z * Math.cos(spin) - x * Math.sin(spin);
        return { x: w / 2 + rx * R * lift, y: cy - (y * 0.92 - rz * 0.39) * R * lift, z: rz * 0.92 + y * 0.39 };
      };

      ctx.fillStyle = brand;
      for (const dot of DOTS) {
        const p = project(dot);
        if (p.z < 0) continue;
        ctx.globalAlpha = 0.15 + p.z * 0.7;
        ctx.fillRect(p.x, p.y, 2, 2);
      }

      if (tick % 34 === 0 || fire.current > 0) {
        const visible = DOTS.filter((d) => project(d).z > 0.35 && project(d).y < h - 30);
        const pick = () => visible[Math.floor(Math.random() * visible.length)];
        if (visible.length) arcs.push({ a: pick(), b: pick(), t: 0, kind: KINDS[count++ % KINDS.length] });
        if (fire.current > 0) fire.current -= 1;
      }

      for (let i = arcs.length - 1; i >= 0; i--) {
        const arc = arcs[i];
        arc.t += 0.009;
        if (arc.t > 1.8) {
          arcs.splice(i, 1);
          continue;
        }
        const at = (s: number) => {
          const m = arc.a.map((v, k) => v * (1 - s) + arc.b[k] * s) as P;
          const len = Math.hypot(...m) || 1;
          return project(m.map((v) => v / len) as P, 1 + Math.sin(s * Math.PI) * 0.22);
        };
        const head = Math.min(arc.t, 1);
        ctx.strokeStyle = brand;
        ctx.lineWidth = 2;
        ctx.shadowColor = brand;
        ctx.shadowBlur = 12;
        ctx.globalAlpha = Math.min(1, (1.8 - arc.t) * 1.5);
        ctx.beginPath();
        for (let s = Math.max(0, head - 0.45); s <= head; s += 0.025) {
          const p = at(s);
          ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        // The result lands: a ring and a label.
        if (arc.t > 1) {
          const end = at(1);
          ctx.beginPath();
          ctx.arc(end.x, end.y, (arc.t - 1) * 34, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = css.color;
          ctx.font = "600 13px sans-serif";
          ctx.fillText(arc.kind, end.x + 10, end.y - 10 - (arc.t - 1) * 18);
          ctx.fillStyle = brand;
        }
      }
      ctx.globalAlpha = 1;
      tick += 1;
      if (!still) frame = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} aria-hidden className="text-foreground absolute inset-0 size-full" />;
}
