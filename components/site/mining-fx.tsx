import { Cpu, HandCoins, Microchip, Server, Store, Wallet, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import fx from "./mining-fx.module.css";

// Illustrations of how mining works on OctaSpace, not live data.

const delay = (s: number) => ({ animationDelay: `${s}s` });

function Wire({ d, tone, after = 0 }: { d: string; tone: "in" | "out"; after?: number }) {
  return (
    <g className={fx[tone]}>
      <path d={d} className={fx.wire} />
      <path d={d} className={fx.pulse} pathLength={100} style={delay(after)} />
    </g>
  );
}

// Positions are in the units of the diagram's 560 x 480 viewBox.
const at = (x: number, y: number) => ({ left: `${x / 5.6}%`, top: `${y / 4.8}%` });

function Tile({ x, y, label, icon: Icon, tone, above }: { above?: boolean; x: number; y: number; label: string; icon: LucideIcon; tone: "in" | "out" }) {
  return (
    <div className={cn("absolute -translate-x-1/2 -translate-y-1/2", fx[tone])} style={at(x, y)}>
      <div className={cn("flex size-11 items-center justify-center sm:size-14", fx.orb, fx[tone])}>
        <Icon className="size-5 text-(--flow) sm:size-6" strokeWidth={1.5} />
      </div>
      <span className={cn("text-muted-foreground absolute left-1/2 -translate-x-1/2 text-xs whitespace-nowrap", above ? "bottom-full mb-1" : "top-full mt-1")}>
        {label}
      </span>
    </div>
  );
}

const miners = [
  { name: "lolMiner", y: 90, icon: Microchip },
  { name: "Rigel", y: 190, icon: Microchip },
  { name: "T-Rex", y: 290, icon: Microchip },
  { name: "XMRig", y: 390, icon: Cpu },
];

export function MiningCircuit() {
  return (
    <div
      role="img"
      aria-label="You pay USDC for a rented node. Miners run on it, your pool counts the shares and pays your wallet."
      className="relative mx-auto aspect-[7/6] w-full max-w-[560px]"
    >
      <svg viewBox="0 0 560 480" className="absolute inset-0 size-full overflow-visible" aria-hidden>
        <Wire tone="in" d="M280 50 V240" />
        <Wire tone="out" after={-0.3} d="M60 90 H130 L190 150 V204 L226 240 H280" />
        <Wire tone="out" after={-1.5} d="M60 190 H122 L172 240 H280" />
        <Wire tone="out" after={-0.9} d="M60 290 H122 L172 240 H280" />
        <Wire tone="out" after={-2.1} d="M60 390 H130 L190 330 V276 L226 240 H280" />
        <Wire tone="out" d="M280 240 H370 L420 190 V140 H490" />
        <Wire tone="out" after={-1.2} d="M490 140 V360" />
      </svg>

      <Tile x={280} y={50} label="" icon={HandCoins} tone="in" />
      <span className="text-muted-foreground absolute text-xs whitespace-nowrap" style={{ ...at(318, 40) }}>
        USDC in
      </span>
      {miners.map((m) => (
        <Tile key={m.name} x={60} y={m.y} label={m.name} icon={m.icon} tone="out" />
      ))}
      <Tile x={490} y={140} above label="Your pool" icon={Server} tone="out" />
      <Tile x={490} y={360} label="Your wallet" icon={Wallet} tone="out" />

      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={at(280, 240)}>
        <span className={cn("border-brand absolute inset-0 rounded-3xl border", fx.halo)} />
        <div className={cn("shadow-brand/30 size-24 rounded-3xl shadow-[0_0_60px] sm:size-28", fx.core)}>
          <div className="bg-background relative flex size-full items-center justify-center rounded-[22px]">
            <img src="/img/logo.svg" alt="" className="size-12 sm:size-14" />
          </div>
        </div>
        <span className="absolute top-full left-1/2 mt-3 -translate-x-1/2 text-sm font-semibold whitespace-nowrap">
          Rented node
        </span>
      </div>
    </div>
  );
}

const flow = [
  { name: "Your balance", text: "You pay the rental in USDC on Base.", icon: HandCoins, tone: "in" },
  { name: "Rented node", text: "Your miner runs on the machines you picked.", icon: Microchip, tone: "out" },
  { name: "Your pool", text: "It counts your shares and charges its own fee.", icon: Server, tone: "out" },
  { name: "Your wallet", text: "The pool pays you directly.", icon: Wallet, tone: "out" },
] as const;

// One line of current through the four stops: down on phones, across on desktop.
export function MoneyFlow() {
  return (
    <ol className="grid md:grid-cols-4">
      {flow.map(({ name, text, icon: Icon, tone }, i) => (
        <li key={name} className="relative flex gap-4 pb-10 last:pb-0 md:flex-col md:items-center md:pb-0 md:text-center">
          {i < flow.length - 1 && (
            // Money stays blue until it reaches the node; after that it is coins.
            <span aria-hidden className={cn("contents", fx[i === 0 ? "in" : "out"])}>
              <svg viewBox="0 0 2 100" preserveAspectRatio="none" className="absolute top-16 bottom-0 left-8 h-[calc(100%-4rem)] w-0.5 overflow-visible md:hidden">
                <path d="M1 0 V100" className={fx.wire} />
                <path d="M1 0 V100" className={fx.pulse} pathLength={100} style={delay(i * 0.8)} />
              </svg>
              <svg viewBox="0 0 100 2" preserveAspectRatio="none" className="absolute top-8 left-[calc(50%+2.5rem)] hidden h-0.5 w-[calc(100%-5rem)] overflow-visible md:block">
                <path d="M0 1 H100" className={fx.wire} />
                <path d="M0 1 H100" className={fx.pulse} pathLength={100} style={delay(i * 0.8)} />
              </svg>
            </span>
          )}
          <span className={cn("flex size-16 shrink-0 items-center justify-center", fx.orb, fx[tone])}>
            <Icon aria-hidden className="size-7 text-(--flow)" strokeWidth={1.5} />
          </span>
          <div className="md:mt-2 md:px-4">
            <h3 className="text-xl font-semibold">{name}</h3>
            <p className="text-muted-foreground mt-1 text-sm">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const panel = "fill-foreground/5 stroke-foreground/15";
const label = "fill-muted-foreground text-[11px]";

function Scene({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className={cn("aspect-video overflow-hidden rounded-xl", fx.stage)}
      style={{ background: "radial-gradient(circle at 50% 120%, color-mix(in oklab, var(--brand) 22%, transparent), transparent 70%)" }}
    >
      <svg viewBox="0 0 320 180" className="size-full">{children}</svg>
    </div>
  );
}

function TopUp() {
  return (
    <Scene>
      {[0, 0.8, 1.6].map((d) => (
        <g key={d} className={fx.drop} style={delay(d)}>
          <circle cx="160" cy="44" r="14" fill="#4f9cf0" />
          <text x="160" y="49" textAnchor="middle" className="fill-white text-[14px] font-bold">$</text>
        </g>
      ))}
      <rect x="90" y="80" width="140" height="78" rx="14" className="fill-background stroke-brand" strokeWidth="1.5" />
      <rect x="190" y="104" width="40" height="30" rx="8" className="fill-brand/20 stroke-brand" />
      <circle cx="202" cy="119" r="4" className="fill-brand" />
      <text x="106" y="112" className={label}>USDC on Base</text>
      <rect x="106" y="128" width="70" height="8" rx="4" className="fill-foreground/10" />
      <rect x="106" y="128" width="70" height="8" rx="4" fill="#4f9cf0" className={fx.fill} />
    </Scene>
  );
}

function OpenMining() {
  return (
    <Scene>
      <rect x="40" y="20" width="240" height="140" rx="12" className={panel} />
      <text x="56" y="46" className={label}>Marketplace</text>
      <rect x="52" y="90" width="216" height="28" rx="8" className={cn("fill-brand/20 stroke-brand", fx.pick)} />
      {["Compute", "Mining", "Render"].map((t, i) => (
        <text key={t} x="68" y={76 + i * 33} className="fill-foreground text-[13px]">{t}</text>
      ))}
      <g transform="translate(180 104)">
        <path d="M0 0 L0 22 L6 16 L11 26 L16 23 L11 14 L19 13 Z" className={cn("fill-foreground stroke-background", fx.cursor)} />
      </g>
    </Scene>
  );
}

function SetUp() {
  return (
    <Scene>
      {["Miner", "Algorithm", "Pool", "Payout"].map((t, i) => (
        <g key={t}>
          <text x="48" y={39 + i * 35} className={label}>{t}</text>
          <rect x="128" y={24 + i * 35} width="144" height="24" rx="7" className={panel} />
          <rect x="138" y={33 + i * 35} width={[64, 96, 116, 104][i]} height="6" rx="3" className={cn("fill-brand", fx.type)} style={delay(i * 0.7)} />
        </g>
      ))}
    </Scene>
  );
}

function Deploy() {
  return (
    <Scene>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 62 + (i % 3) * 72;
        const y = 30 + Math.floor(i / 3) * 66;
        return (
          <g key={i}>
            <rect x={x} y={y} width="52" height="52" rx="12" className={panel} />
            <g className={fx.light} style={delay(i * 0.35)}>
              <rect x={x} y={y} width="52" height="52" rx="12" className="fill-brand/20 stroke-brand" strokeWidth="1.5" />
            </g>
            <rect x={x + 16} y={y + 16} width="20" height="20" rx="4" className="stroke-foreground/60 fill-none" strokeWidth="1.5" />
            <circle cx={x + 42} cy={y + 10} r="3" className={cn("fill-brand", fx.blink)} style={delay(i * 0.3)} />
          </g>
        );
      })}
    </Scene>
  );
}

export const stepScenes = [TopUp, OpenMining, SetUp, Deploy];

function Fan({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy="80" r="35" className="fill-background stroke-foreground/20" />
      <g className={fx.spin}>
        <circle cx={cx} cy="80" r="32" className="fill-none" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${cx - 2} 70 C${cx} 60 ${cx + 7} 52 ${cx + 17} 53 L${cx + 23} 59 C${cx + 13} 60 ${cx + 7} 65 ${cx + 5} 72 Z`} transform={`rotate(${(i * 360) / 11} ${cx} 80)`} className="fill-foreground/15" />
        ))}
      </g>
      <circle cx={cx} cy="80" r="33.5" className="stroke-foreground/10 fill-none" />
      <circle cx={cx} cy="80" r="11" className="fill-background stroke-foreground/25" />
      <circle cx={cx} cy="80" r="3" className="fill-brand/70" />
    </g>
  );
}

// `bare` drops the frame, for use inside a card that has its own.
export function GpuArt({ bare }: { bare?: boolean }) {
  return (
    <div aria-hidden className={cn("aspect-[2/1] w-full overflow-hidden", !bare && ["rounded-xl", fx.stage])}>
      <svg viewBox="0 0 320 160" className="size-full">
        <Wire tone="out" d="M0 146 H48 L62 130" />
        <Wire tone="out" after={-1.2} d="M320 16 H288 L272 32" />
        {/* bracket, edge connector, shroud */}
        <path d="M28 28 H36 V140 H31 V34 H28 Z" className="fill-foreground/35" />
        <path d="M76 128 H172 V135 H112 V131 H106 V135 H76 Z" className="fill-foreground/20" />
        <path d="M42 32 H276 L288 44 V116 L276 128 H42 Z" className="fill-foreground/5 stroke-foreground/30" />
        <path d="M46 36 H116 L106 43 H46 Z M272 124 H208 L218 117 H272 Z" className="fill-foreground/10" />
        <path d="M134 36 H190" strokeWidth="2" strokeLinecap="round" className="stroke-brand" />
        <Fan cx={88} />
        <Fan cx={162} />
        <Fan cx={236} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${277 + i * 3.5} 56 V104`} className="stroke-foreground/20" />
        ))}
      </svg>
    </div>
  );
}

export function CpuArt({ bare }: { bare?: boolean }) {
  const pins = [126, 143, 160, 177, 194];
  return (
    <div aria-hidden className={cn("aspect-[2/1] w-full overflow-hidden", !bare && ["rounded-xl", fx.stage])}>
      <svg viewBox="0 0 320 160" className="size-full">
        {pins.map((x, i) => (
          <g key={x}>
            <Wire tone="out" after={-i * 0.45} d={`M${x} 34 V20 L${x + (i - 2) * 22} 0`} />
            <Wire tone="out" after={-i * 0.7} d={`M${x} 126 V140 L${x + (i - 2) * 22} 160`} />
          </g>
        ))}
        {[55, 80, 105].map((y, i) => (
          <g key={y}>
            <Wire tone="out" after={-i * 0.6} d={`M0 ${y} H114`} />
            <Wire tone="out" after={-i * 0.9} d={`M320 ${y} H206`} />
          </g>
        ))}
        <rect x="114" y="34" width="92" height="92" rx="14" className="fill-background stroke-foreground/30" />
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={129 + (i % 4) * 16} y={49 + Math.floor(i / 4) * 16} width="12" height="12" rx="3" className={cn("fill-foreground/25", fx.blink)} style={delay(((i * 7) % 16) / 8)} />
        ))}
      </svg>
    </div>
  );
}
