// An illustration of the scheduler: requests go from model to the queue to a node, answers come back.
const colors = ["#e600f5", "#8b5cff", "#38bdf8", "#34d399"];
const y = (i: number) => 70 + i * 100;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export function flowSvg(models: string[]) {
  const names = models.slice(0, 4).map((m) => esc(m.split("/").pop()!.slice(0, 22)));
  let out = `<defs><radialGradient id="core"><stop stop-color="#fff"/><stop offset=".25" stop-color="#e600f5"/><stop offset="1" stop-color="#e600f5" stop-opacity="0"/></radialGradient>
  <linearGradient id="card" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".09"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient></defs>`;

  // Routes, with comets running along them. Any node can take any model.
  [[0, 0], [1, 2], [2, 1], [3, 3], [0, 2], [2, 3], [1, 0], [3, 1]].forEach(([m, n], j) => {
    if (!names[m]) return;
    const c = colors[m];
    const d = `M250 ${y(m)} C380 ${y(m)} 390 220 500 220 S620 ${y(n)} 750 ${y(n)}`;
    out += `<path d="${d}" fill="none" stroke="${c}" stroke-opacity=".16" stroke-width="1.5"/>`;
    // Three stacked strokes of different lengths make a fading tail.
    [[14, 2, 0.25], [7, 3.5, 0.6], [1, 6, 1]].forEach(([len, width, o]) => {
      out += `<path class="dot" d="${d}" pathLength="100" fill="none" stroke="${c}" stroke-width="${width}" stroke-opacity="${o}" stroke-linecap="round" stroke-dasharray="${len} 200" stroke-dashoffset="${len}" style="filter:drop-shadow(0 0 6px ${c})"><animate attributeName="stroke-dashoffset" values="${len};-100;-100" keyTimes="0;.55;1" dur="4s" begin="${j * 0.5}s" repeatCount="indefinite"/></path>`;
    });
    // The answer: a white spark going back.
    out += `<circle class="dot" r="3" fill="#fff" opacity="0" style="filter:drop-shadow(0 0 8px ${c})"><animateMotion path="${d}" dur="4s" begin="${j * 0.5 + 2.2}s" repeatCount="indefinite" keyPoints="1;0;0" keyTimes="0;.45;1" calcMode="linear"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.44;.46;1" dur="4s" begin="${j * 0.5 + 2.2}s" repeatCount="indefinite"/></circle>`;
  });

  const card = (x: number, i: number, c: string, body: string) =>
    `<g transform="translate(${x} ${y(i) - 34})"><rect width="240" height="68" rx="18" fill="#100e15"/><rect width="240" height="68" rx="18" fill="url(#card)" stroke="${c}" stroke-opacity=".55"/><rect x="${x < 500 ? 237 : 0}" y="18" width="3" height="32" rx="1.5" fill="${c}" style="filter:drop-shadow(0 0 8px ${c})"/>${body}</g>`;
  const text = (x: number, a: string, b: string) =>
    `<text x="${x}" y="31" fill="#fff" font-size="15" font-weight="600">${a}</text><text x="${x}" y="50" fill="#fff" fill-opacity=".5" font-size="12">${b}</text>`;

  names.forEach((name, i) => {
    out += card(10, i, colors[i], `<circle cx="34" cy="34" r="14" fill="${colors[i]}" fill-opacity=".18"/><circle cx="34" cy="34" r="5" fill="${colors[i]}"/>` + text(60, name, "model"));
  });
  [0, 1, 2, 3].forEach((i) => {
    const c = colors[(i + 1) % 4];
    // The 3D graphics card is laid over the left side of each node card.
    out += card(750, i, c, text(118, `Node ${"ABCD"[i]}`, "GPU machine"));
  });

  // The queue: a pulsing core inside counter-rotating rings.
  out += `<circle cx="500" cy="220" r="90" fill="url(#core)" opacity=".55"><animate attributeName="r" values="80;100;80" dur="3s" repeatCount="indefinite"/></circle><circle cx="500" cy="220" r="42" fill="#14091a" stroke="#e600f5" stroke-width="2"/>`;
  [[56, "4 10", 14], [70, "60 30", -22]].forEach(([r, dash, s]) => {
    out += `<circle cx="500" cy="220" r="${r}" fill="none" stroke="#e600f5" stroke-opacity=".55" stroke-dasharray="${dash}"><animateTransform attributeName="transform" type="rotate" from="0 500 220" to="${Number(s) > 0 ? 360 : -360} 500 220" dur="${Math.abs(Number(s))}s" repeatCount="indefinite"/></circle>`;
  });
  out += `<text x="500" y="217" text-anchor="middle" fill="#fff" font-size="15" font-weight="700">Octa</text><text x="500" y="235" text-anchor="middle" fill="#fff" fill-opacity=".7" font-size="12">queue</text>`;

  return `<svg viewBox="0 0 1000 440" role="img" aria-label="Requests flow from models through a queue to GPU machines, and answers come back" style="width:100%;min-width:720px">${out}</svg>`;
}
