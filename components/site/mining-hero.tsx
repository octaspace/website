"use client";

import { useTr } from "@/components/site/ai-t";
import T from "@/components/site/mining-t";
import { Coins, Cpu, Microchip, Wallet } from "lucide-react";
import type { CSSProperties } from "react";

import Glow from "../ui/glow";
import MiningGpuModel from "./mining-gpu-model";
import fx from "./mining-hero.module.css";

const tiles = [
  { label: "GPU", icon: Microchip, pos: "top-[10%] left-0" },
  { label: "CPU", icon: Cpu, pos: "top-[22%] right-0" },
  { label: "Your pool", icon: Coins, pos: "bottom-[22%] left-0" },
  { label: "Your wallet", icon: Wallet, pos: "bottom-[8%] right-[4%]" },
];

// Current runs from the hardware to the card, then on to the pool and the wallet.
const wires = [
  "M-200 -185 V-95 L-160 -55 H-105",
  "M200 -125 V-55 L160 -15 H105",
  "M-82 105 H-95 L-125 135 H-185",
  "M-185 135 V170 L-155 200 H150",
];

const delay = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties;

// The card floats over a projector base, wired to everything it works with.
export default function MiningHeroIllustration() {
  const label = useTr();
  return (
    <div
      role="img"
      aria-label={label("A rented graphics card connected to your CPU, pool and wallet")}
      className="relative mx-auto aspect-square w-full max-w-[36rem]"
    >
      <Glow variant="center" className="opacity-40" />
      <svg viewBox="-250 -250 500 500" className="text-brand absolute inset-0 size-full" fill="none" aria-hidden>
        <defs>
          <linearGradient id="hero-beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="currentColor" stopOpacity=".28" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>

        {wires.map((d, i) => (
          <g key={d}>
            <path d={d} className="stroke-foreground/15" />
            <path d={d} pathLength={100} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 90" className={fx.current} style={delay(-i * 0.8)} />
          </g>
        ))}

        {/* Light rising from the base to the card. */}
        <path d="M-70 105 L-150 -20 H150 L70 105 Z" fill="url(#hero-beam)" />

        <g stroke="currentColor">
          <ellipse cy="105" rx="150" ry="36" opacity=".12" />
          <ellipse cy="105" rx="118" ry="28" opacity=".35" strokeDasharray="2 7" className={fx.dashes} />
          <ellipse cy="105" rx="82" ry="19" opacity=".7" fill="currentColor" fillOpacity=".12" />
          {[0, 1].map((i) => (
            <ellipse key={i} cy="105" rx="82" ry="19" className={fx.ring} style={delay(-i * 1.8)} />
          ))}
        </g>
      </svg>

      <div className="absolute top-[45%] left-1/2 h-[62%] w-full -translate-x-1/2 -translate-y-1/2">
        <MiningGpuModel />
      </div>

      {tiles.map(({ label, icon: Icon, pos }, i) => (
        <div key={label} className={`absolute ${pos}`}>
          <div className={`bg-background rounded-xl ${fx.float}`} style={delay(-i * 1.5)}>
            <div className={`glass-4 border-border/10 flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold shadow-xl`}>
              <Icon className="text-brand size-5" aria-hidden />
              <T>{label}</T>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
