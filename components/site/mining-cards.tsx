import T from "@/components/site/mining-t";
import { Check, Cpu, Microchip, MousePointer2, Wallet, X, Zap } from "lucide-react";

import { CpuArt, GpuArt } from "@/components/site/mining-fx";
import { cn } from "@/lib/utils";

import fx from "./mining-cards.module.css";

const delay = (s: number) => ({ animationDelay: `${s}s` });
const glass = "glass-4 border-border/10 border shadow-xl";
const solid = "bg-background rounded-xl";
const dot = "bg-brand size-1.5 shrink-0 rounded-full shadow-[0_0_8px_var(--brand)]";

// A card with an illustration lit from below the middle, and its text under it.
export function VignetteCard({ title, text, children, tall }: { title: React.ReactNode; text: string; children: React.ReactNode; tall?: boolean }) {
  return (
    <li className="group glass-1 border-border/10 relative flex flex-col overflow-hidden rounded-2xl border">
      <div aria-hidden className={cn("relative flex items-center justify-center overflow-hidden", tall ? "h-80" : "h-48")}>
        <div className="absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(60%_70%_at_50%_50%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]" />
        {children}
      </div>
      <div className="flex flex-col gap-2 p-6 pt-2">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="text-muted-foreground text-sm"><T>{text}</T></p>
      </div>
    </li>
  );
}

function Row({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn(solid, className)}>
      <div className={cn(glass, "flex items-center gap-3 rounded-xl px-4 py-2.5 text-xs font-medium")}>{children}</div>
    </div>
  );
}

// Nodes from independent providers, stacked.
export function MarketplaceArt() {
  return (
    <div className="relative flex w-56 flex-col">
      <Row className="mx-6 opacity-40"><Microchip className="size-4" /><T>GPU node</T></Row>
      <Row className="relative mx-3 -mt-2 opacity-70"><Cpu className="size-4" /><T>CPU node</T></Row>
      <Row className={cn("relative -mt-2", fx.float)}>
        <Microchip className="text-brand size-4" /><T>GPU node</T><span className={cn(dot, "ml-auto")} />
      </Row>
    </div>
  );
}

export function NotCloudArt() {
  return (
    <div className="relative flex w-56 flex-col gap-3">
      <Row className="opacity-50"><X className="size-4" /><span className="line-through"><T>Mining contract</T></span></Row>
      <Row className="opacity-50"><X className="size-4" /><span className="line-through"><T>Pool share for sale</T></span></Row>
      <Row className="shadow-brand/30 shadow-[0_0_32px]"><Check className="text-brand size-4" /><T>Your rented machine</T></Row>
    </div>
  );
}

export function AudienceArt() {
  return (
    <div className="relative flex w-64 flex-col gap-3">
      {["Beginners without a rig", "Miners needing capacity", "Testing before buying"].map((name, i) => (
        <Row key={name} className={i === 1 ? "ml-8" : i === 2 ? "ml-3 mr-5" : "mr-8"}>
          <span className={cn(dot, fx.pulse)} style={delay(i * 1.3)} />
          <T>{name}</T>
        </Row>
      ))}
    </div>
  );
}

export function CostArt() {
  return (
    <div className={cn(solid, "relative w-56")}>
      <ul className={cn(glass, "divide-border/10 divide-y rounded-xl px-4 text-xs")}>
        {["Hourly rate", "Disk", "Network traffic", "Pool fee"].map((name, i) => (
          <li key={name} className="flex items-center justify-between gap-4 py-2.5">
            {name}
            <span className="bg-foreground/10 h-1 w-12 overflow-hidden rounded-full">
              <span className={cn("bg-brand block h-full", fx.grow)} style={delay(i * 0.4)} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Rings() {
  return (
    <>
      {[0, 1.5, 3].map((d) => (
        <span key={d} className={cn("border-brand/50 absolute size-36 rounded-full border", fx.ripple)} style={delay(-d)} />
      ))}
    </>
  );
}

function Core({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background relative rounded-full">
      <div className={cn(glass, "shadow-brand/40 flex size-16 items-center justify-center rounded-full shadow-[0_0_32px]")}>{children}</div>
    </div>
  );
}

export function PowerArt() {
  return (
    <>
      <Rings />
      <Core><Zap className="size-7 stroke-1" /></Core>
    </>
  );
}

// What decides the amount, circling the wallet it is paid to.
export function EarnArt() {
  const factors = [
    ["Coin", "top-6 left-[12%]"],
    ["Algorithm", "top-10 right-[8%]"],
    ["Hashrate", "bottom-10 left-[6%]"],
    ["Difficulty", "bottom-5 right-[16%]"],
    ["Price", "top-2 left-[44%]"],
  ];
  return (
    <>
      <span className="border-border/10 absolute size-32 rounded-full border" />
      <span className="border-border/10 absolute size-52 rounded-full border" />
      <Core><Wallet className="size-7 stroke-1" /></Core>
      {factors.map(([name, pos], i) => (
        <span key={name} className={cn("bg-background absolute rounded-lg", pos)}>
          <span className={cn(glass, "block rounded-lg px-2.5 py-1 text-xs", fx.float)} style={delay(-i * 1.2)}><T>{name}</T></span>
        </span>
      ))}
    </>
  );
}

// Fades the wires out before they reach the card's edges.
const fade = "[mask-image:radial-gradient(closest-side,#000_72%,transparent)]";

export function SingleGpuArt() {
  return (
    <div className={cn("relative w-full max-w-md px-2", fade)}>
      <GpuArt bare />
    </div>
  );
}

export function MultiGpuArt() {
  return (
    <div className="relative grid w-full max-w-md grid-cols-2 gap-x-1 gap-y-4 px-3">
      {[0, 1, 2, 3].map((i) => (
        <GpuArt key={i} bare />
      ))}
    </div>
  );
}

export function GpuCpuArt() {
  return (
    <div className="relative flex w-full max-w-[18rem] flex-col gap-2">
      <GpuArt bare />
      <div className={fade}><CpuArt bare /></div>
    </div>
  );
}

function TopUpArt() {
  return (
    <div className={cn(solid, "relative w-48", fx.float)}>
      <div className={cn(glass, "flex flex-col gap-3 rounded-xl p-4")}>
        <p className="text-muted-foreground flex items-center justify-between text-xs"><T>Balance</T><Wallet className="size-4" /></p>
        <p className="text-lg font-semibold"><T>USDC on Base</T></p>
        <span className="bg-foreground/10 h-1 overflow-hidden rounded-full"><span className={cn("bg-brand block h-full", fx.grow)} /></span>
      </div>
    </div>
  );
}

function OpenArt() {
  return (
    <div className={cn(solid, "relative w-48")}>
      <div className={cn(glass, "rounded-xl p-2 text-xs")}>
        <p className="text-muted-foreground px-3 py-1.5"><T>Marketplace</T></p>
        {["Compute", "Mining", "Render"].map((name) => (
          <p key={name} className={cn("rounded-lg border border-transparent px-3 py-1.5 font-medium", name === "Mining" && "border-brand/40 bg-brand/15")}><T>{name}</T></p>
        ))}
      </div>
      <MousePointer2 className={cn("fill-foreground absolute right-10 bottom-8 size-5", fx.cursor)} />
    </div>
  );
}

function SetUpArt() {
  return (
    <div className="relative flex w-48 scale-90 flex-col gap-1.5">
      {["Miner", "Algorithm", "Pool", "Payout"].map((name, i) => (
        <Row key={name}>
          <span className="w-16"><T>{name}</T></span>
          <span className="bg-foreground/10 h-1 flex-1 overflow-hidden rounded-full">
            <span className={cn("bg-brand block h-full", fx.grow)} style={delay(i * 0.5)} />
          </span>
        </Row>
      ))}
    </div>
  );
}

function DeployArt() {
  return (
    <div className="relative grid grid-cols-3 gap-3">
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="bg-background rounded-xl">
          <span className={cn(glass, "relative flex size-14 items-center justify-center rounded-xl")}>
            <Microchip className="size-6 stroke-1" />
            <span className={cn(dot, "absolute top-2 right-2", fx.pulse)} style={delay(i * 0.4)} />
          </span>
        </span>
      ))}
    </div>
  );
}

export const stepArt = [TopUpArt, OpenArt, SetUpArt, DeployArt];
