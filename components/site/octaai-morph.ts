// Particles gather into the shape of the chosen output, then burst to reveal it.
const shapes: Record<string, (c: CanvasRenderingContext2D) => void> = {
  llm: (c) => { c.roundRect(20, 35, 160, 105, 28); c.moveTo(55, 138); c.lineTo(45, 180); c.lineTo(100, 138); },
  image: (c) => { c.rect(20, 35, 160, 130); c.moveTo(35, 150); c.lineTo(80, 85); c.lineTo(115, 130); c.lineTo(140, 100); c.lineTo(168, 150); c.moveTo(150, 70); c.arc(138, 70, 12, 0, 7); },
  video: (c) => { c.arc(100, 100, 82, 0, 7); c.moveTo(75, 58); c.lineTo(145, 100); c.lineTo(75, 142); c.closePath(); },
  music: (c) => { c.moveTo(78, 150); c.lineTo(78, 45); c.lineTo(160, 28); c.lineTo(160, 132); c.moveTo(78, 150); c.ellipse(58, 150, 22, 16, 0, 0, 7); c.moveTo(160, 132); c.ellipse(140, 132, 22, 16, 0, 0, 7); },
  stt: (c) => { [20, 55, 95, 60, 135, 80, 150, 70, 105, 40, 20].forEach((h, i) => { c.moveTo(20 + i * 16, 100 - h / 2); c.lineTo(20 + i * 16, 100 + h / 2); }); },
  "3d": (c) => { const p = [[100, 18], [172, 58], [172, 142], [100, 182], [28, 142], [28, 58]]; p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); [1, 3, 5].forEach((i) => { c.moveTo(100, 100); c.lineTo(p[i][0], p[i][1]); }); },
};

function points(id: string, n: number) {
  const off = document.createElement("canvas");
  off.width = off.height = 200;
  const c = off.getContext("2d")!;
  c.lineWidth = 7;
  c.beginPath();
  shapes[id](c);
  c.stroke();
  const data = c.getImageData(0, 0, 200, 200).data;
  const all: number[][] = [];
  for (let i = 3; i < data.length; i += 4)
    if (data[i] > 128) all.push([((i >> 2) % 200) - 100, Math.floor((i >> 2) / 200) - 100]);
  return Array.from({ length: n }, () => all[Math.floor(Math.random() * all.length)]);
}

export function morph(canvas: HTMLCanvasElement, id: string, color: string) {
  const ctx = canvas.getContext("2d")!;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const { width: w, height: h } = canvas.getBoundingClientRect();
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  const n = w < 500 ? 900 : 2200;
  const scale = (h * 0.8) / 200;
  const dots = points(id, n).map(([x, y]) => {
    const a = Math.random() * Math.PI * 2;
    const r = w * (0.3 + Math.random() * 0.5);
    return { x, y, a, sx: Math.cos(a) * r, sy: Math.sin(a) * r, d: Math.random() * 0.35, s: 0.6 + Math.random() * 1.8 };
  });
  const start = performance.now();
  let frame = 0;
  const draw = (now: number) => {
    const t = (now - start) / 1000;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    const burst = Math.max(0, t - 1.9);
    dots.forEach((p, i) => {
      const k = 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - p.d) / 1.1)), 4);
      const swirl = (1 - k) * 2.5;
      const sx = p.sx * Math.cos(swirl) - p.sy * Math.sin(swirl);
      const sy = p.sx * Math.sin(swirl) + p.sy * Math.cos(swirl);
      const fly = burst * burst * w * 0.5 * p.s;
      const x = w / 2 + sx + (p.x * scale - sx) * k + Math.cos(p.a) * fly;
      const y = h / 2 + sy + (p.y * scale - sy) * k + Math.sin(p.a) * fly + Math.sin(t * 6 + i) * k;
      // A few stay behind as drifting dust over the result.
      const dust = i % 14 === 0;
      ctx.globalAlpha = dust && burst > 0.4 ? 0.35 : Math.max(0, 1 - burst * 1.5);
      ctx.fillStyle = i % 5 ? color : "#ffffff";
      if (dust && burst > 0.4) ctx.fillRect((w / 2 + p.sx + t * 14 * p.s + w) % w, (h / 2 + p.sy * 0.5 + h) % h, p.s, p.s);
      else ctx.fillRect(x, y, p.s, p.s);
    });
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(frame);
}
