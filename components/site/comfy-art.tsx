import fx from "@/components/site/comfy-art.module.css";

const sky = ["#1b1040", "#4a1a6b", "#a32a7c", "#ee6a5f"];

/* One lighthouse scene, shared by the image and upscaling cards. */
function Scene() {
  return (
    <g>
      {sky.map((c, i) => <rect key={c} y={i * 30} width="200" height="31" fill={c} />)}
      <circle cx="62" cy="120" r="24" fill="#ffd27a" />
      <rect y="120" width="200" height="80" fill="#1a1238" />
      {[130, 142, 156, 172].map((y, i) => <path key={y} d={`M${40 + i * 6} ${y}h${44 - i * 12}`} stroke="#ffb36b" strokeWidth="3" />)}
      <path d="M110 200 128 138l30-10 42 22v50z" fill="#0b0814" />
      <path d="M138 132l5-70h16l5 70z" fill="#f4eef8" />
      <path d="M141 92h20M140 112h23" stroke="#c2255c" strokeWidth="9" />
      <rect x="142" y="50" width="18" height="12" fill="#ffe9a8" />
      <path d="M140 50h22l-11-11z" fill="#0b0814" />
      <path d="M142 56 0 24v40z" fill="#ffe9a8" opacity=".22" />
    </g>
  );
}

// A fixed scatter, so the server and browser draw the same noise.
const rnd = (n: number) => Math.abs(Math.sin(n * 12.9898) * 43758.5453) % 1;
const tiles = Array.from({ length: 400 }, (_, i) => ({ x: (i % 20) * 10, y: Math.floor(i / 20) * 10, hue: Math.round(230 + rnd(i) * 130), light: Math.round(10 + rnd(i + 400) * 60), delay: Math.round(rnd(i + 800) * 110) / 100 }));

function Flux() {
  return (
    <>
      <Scene />
      {tiles.map((t, i) => <rect key={i} x={t.x} y={t.y} width="10" height="10" fill={`hsl(${t.hue} 60% ${t.light}%)`} className={fx.noise} style={{ animationDelay: `${t.delay}s` }} />)}
    </>
  );
}

function Wan() {
  const wave = (y: number) => `M0 ${y}${" q20 -16 40 0 t40 0".repeat(4)}V200H0z`;
  return (
    <>
      <rect width="200" height="200" fill="#120c2b" />
      <circle cx="148" cy="46" r="18" fill="#f3e9ff" />
      {["#3b1d66", "#6a1f7a", "#a3217f"].map((c, i) => <path key={c} d={wave(98 + i * 24)} fill={c} className={fx.wave} style={{ animationDuration: `${6 - i * 1.6}s` }} />)}
      <rect y="168" width="200" height="32" fill="#08060f" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={6 + i * 24} y="174" width="20" height="20" rx="3" fill="#2a1c48" />)}
      <rect x="4" y="172" width="24" height="24" rx="4" fill="none" stroke="#fff" strokeWidth="2" className={fx.head} />
    </>
  );
}

/* A person drawn from joints, so the pose and the result move together. */
function Person({ x, skeleton }: { x: number; skeleton?: boolean }) {
  const line = (d: string, color: string) => <path d={d} fill="none" stroke={skeleton ? color : "#e9b8f5"} strokeWidth={skeleton ? 4 : 13} strokeLinecap="round" />;
  return (
    <g transform={`translate(${x} 78)`}>
      <circle cy="-22" r="13" fill={skeleton ? "none" : "#ffd9c2"} stroke={skeleton ? "#ff4fd8" : "none"} strokeWidth="3" />
      {line("M0 -6V44", "#4f7cff")}
      {line("M0 44l-16 54", "#2fd6a0")}
      {line("M0 44l16 54", "#22c3d6")}
      {line("M0 2l-22 22-6 26", "#ff9f43")}
      <g transform="translate(0 2)"><g className={fx.arm}>{line("M0 0l24 20 8 24", "#b7e34a")}</g></g>
      {skeleton && [[0, 2], [-22, 24], [-28, 50], [0, 44], [-16, 98], [16, 98]].map(([cx, cy]) => <circle key={`${cx}.${cy}`} cx={cx} cy={cy} r="3.5" fill="#fff" />)}
    </g>
  );
}

function ControlNet() {
  return (
    <>
      <rect width="100" height="200" fill="#07060b" />
      <rect x="100" width="100" height="200" fill="#3a1d5c" />
      <Person x={50} skeleton />
      <Person x={150} />
      <path d="M100 0v200" stroke="#fff" strokeOpacity=".4" />
    </>
  );
}

function Upscale() {
  return (
    <>
      <Scene />
      <defs>
        <clipPath id="soft"><rect x="-200" width="200" height="200" className={fx.wipe} style={{ transform: "translateX(100px)" }} /></clipPath>
        {/* Keeps one sample per block and grows it, which gives a low-resolution look. */}
        <filter id="blocks" x="0" y="0" width="200" height="200" filterUnits="userSpaceOnUse">
          <feFlood x="4" y="4" width="2" height="2" />
          <feComposite width="10" height="10" />
          <feTile result="grid" />
          <feComposite in="SourceGraphic" in2="grid" operator="in" />
          <feMorphology operator="dilate" radius="5" />
        </filter>
      </defs>
      <g clipPath="url(#soft)"><g filter="url(#blocks)"><Scene /></g></g>
      <path d="M0 0v200" stroke="#fff" strokeWidth="2" className={fx.wipe} style={{ transform: "translateX(100px)" }} />
    </>
  );
}

const art = [Flux, Wan, ControlNet, Upscale];

export default function ComfyArt({ index }: { index: number }) {
  const Art = art[index];
  return (
    <svg aria-hidden viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className="size-full">
      <Art />
    </svg>
  );
}
