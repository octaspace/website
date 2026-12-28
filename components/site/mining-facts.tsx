import T from "@/components/site/mining-t";
import { Cpu, Microchip, Timer, Zap } from "lucide-react";

import { cn } from "@/lib/utils";

import fx from "./mining-facts.module.css";

// Launch UI style vignettes: glass tiles, warm light from one point, edges that fade out.

const delay = (s: number) => ({ animationDelay: `${s}s` });
const tile = "glass-4 border-border/10 relative z-10 flex items-center justify-center border shadow-xl";

function Algorithms() {
  const rows = [
    ["KawPow", "Autolykos2", "Ethash"],
    ["Etchash", "kHeavyHash", "RandomX"],
  ];
  return (
    <div className="flex w-full flex-col gap-3 [mask-image:linear-gradient(90deg,transparent,#000_25%,#000_75%,transparent)]">
      {rows.map((row, i) => (
        <div key={row[0]} className={cn("flex w-max", fx.marquee, i === 1 && fx.reverse)}>
          {/* Twice over, so the loop has no seam. */}
          {[...row, ...row, ...row, ...row].map((name, j) => (
            <span key={j} className="glass-4 border-border/10 mr-3 flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium whitespace-nowrap">
              <span className="bg-brand size-1.5 rounded-full shadow-[0_0_8px_var(--brand)]" />
              <T>{name}</T>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function Minutes() {
  return (
    <div className="relative flex w-full items-center justify-center">
      <div className="absolute inset-0 flex items-center justify-between px-3 [mask-image:linear-gradient(90deg,transparent,#000_30%,#000_70%,transparent)]">
        {Array.from({ length: 31 }, (_, i) => (
          <span key={i} className={cn("bg-brand w-0.5 rounded-full", fx.tick)} style={{ height: 24 + ((i * 7) % 5) * 12, ...delay(i * 0.1) }} />
        ))}
      </div>
      <div className="bg-background relative z-10 rounded-full">
        <div className={cn(tile, "size-14 rounded-full")}>
          <Timer className="size-6 stroke-1" />
        </div>
      </div>
    </div>
  );
}

function Session() {
  const node = "bg-background border-border/10 relative z-10 flex shrink-0 items-center justify-center rounded-full border";
  const ring = "border-border/10 rounded-full border p-2";
  const link = (back?: boolean) => (
    <span className="relative h-px flex-1 bg-linear-to-r from-foreground/5 via-foreground/20 to-foreground/5">
      <span className={cn("via-brand absolute -top-px h-0.5 w-8 bg-linear-to-r from-transparent to-transparent", fx.beam, back && fx.back)} />
    </span>
  );
  return (
    <div className="flex w-full items-center px-4">
      <span className={ring}><span className={cn(node, "size-11")}><Microchip className="size-5 stroke-1" /></span></span>
      {link()}
      <span className={ring}>
        <span className={cn(node, "shadow-brand/40 size-14 shadow-[0_0_32px]")}>
          <Zap className="text-brand size-6 stroke-1" />
        </span>
      </span>
      {link(true)}
      <span className={ring}><span className={cn(node, "size-11")}><Cpu className="size-5 stroke-1" /></span></span>
    </div>
  );
}

function NoCut() {
  return (
    <div className="relative flex size-full items-center justify-center">
      {[0, 1.5, 3].map((d) => (
        <span key={d} className={cn("border-brand/50 absolute size-36 rounded-full border", fx.ripple)} style={delay(-d)} />
      ))}
      <span className="border-border/10 absolute size-24 rounded-full border" />
      <span className={cn(tile, "bg-background shadow-brand/40 size-16 rounded-full text-lg font-semibold shadow-[0_0_32px]")}>
        0%
      </span>
    </div>
  );
}

const facts = [
  { value: "100+", text: "algorithms in the bundled miners", Art: Algorithms },
  { value: "By the minute", text: "rental billing, some nodes have a minimum time", Art: Minutes },
  { value: "GPU + CPU", text: "side by side in one session", Art: Session },
  { value: "No cut", text: "OctaSpace takes no share of your coins", Art: NoCut },
];

export default function MiningFacts() {
  return (
    <dl className="max-w-container relative mx-auto mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {facts.map(({ value, text, Art }) => (
        <div key={value} className="group glass-1 border-border/10 relative flex flex-col overflow-hidden rounded-2xl border">
          <div aria-hidden className="relative flex h-44 items-center overflow-hidden">
            <div className="absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(60%_70%_at_50%_50%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]" />
            <Art />
          </div>
          <div className="flex flex-col gap-1 p-6 pt-2">
            <dt className="text-xl font-semibold tracking-tight"><T>{value}</T></dt>
            <dd className="text-muted-foreground text-sm text-balance"><T>{text}</T></dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
