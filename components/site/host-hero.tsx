"use client";

import { AudioLines, Box, Check, Cpu, Globe } from "lucide-react";
import { useState } from "react";

import { hostT } from "@/components/site/host-copy";
import type { Locale } from "@/lib/i18n";
import styles from "@/components/site/inference.module.css";
import MiningGpuModel from "@/components/site/mining-gpu-model";

// Position on desktop, and the wire from the machine to it.
const services = [
  { name: "Compute", paid: "hours, storage and traffic", Icon: Cpu, place: "lg:col-start-1 lg:row-start-1", wire: "M500 200C390 200 390 80 288 80" },
  { name: "Rendering", paid: "hours of rendering", Icon: Box, place: "lg:col-start-1 lg:row-start-2", wire: "M500 200C390 200 390 320 288 320" },
  { name: "VPN", paid: "every GB of traffic", Icon: Globe, place: "lg:col-start-3 lg:row-start-1", wire: "M500 200C610 200 610 80 712 80" },
  { name: "AI inference", paid: "each finished job", Icon: AudioLines, place: "lg:col-start-3 lg:row-start-2", wire: "M500 200C610 200 610 320 712 320" },
];

export function HostHero({ locale }: { locale: Locale }) {
  const t = hostT(locale);
  const [on, setOn] = useState(["Compute", "Rendering", "AI inference"]);
  const toggle = (name: string) => setOn(on.includes(name) ? on.filter((n) => n !== name) : [...on, name]);

  return (
    <div className="max-w-container mx-auto flex w-full flex-col gap-4">
      <div className="relative grid grid-cols-2 items-center gap-3 lg:grid-cols-[1fr_1.5fr_1fr] lg:grid-rows-[10rem_10rem]">
        <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden className="text-brand absolute inset-0 hidden size-full lg:block" fill="none" stroke="currentColor">
          {services.map(({ name, wire }, i) => (
            <g key={name} opacity={on.includes(name) ? 1 : 0.15}>
              <path d={wire} strokeOpacity={0.45} strokeDasharray={on.includes(name) ? undefined : "4 8"} />
              {on.includes(name) && <path d={wire} pathLength={100} strokeWidth={3} className={styles.current} style={{ animationDelay: `${-i * 0.6}s` }} />}
            </g>
          ))}
        </svg>
        <div className="relative col-span-2 aspect-[5/3] lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <span aria-hidden className="absolute inset-0 [background:radial-gradient(closest-side,color-mix(in_oklab,var(--brand)_28%,transparent),transparent)]" />
          <MiningGpuModel />
        </div>
        {services.map(({ name, paid, Icon, place }) => {
          const active = on.includes(name);
          return (
            <button key={name} type="button" aria-pressed={active} onClick={() => toggle(name)}
              className={`glass-1 focus-visible:ring-brand relative flex h-full flex-col items-start justify-center gap-2 rounded-2xl border p-4 text-left outline-none transition focus-visible:ring-2 sm:p-5 lg:h-36 ${place} ${active ? "border-brand/60" : "border-foreground/10 opacity-60 hover:opacity-100"}`}>
              <span className="flex w-full items-center justify-between">
                <Icon aria-hidden className={`size-6 ${active ? "text-brand" : ""}`} />
                <span className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${active ? "bg-foreground text-background" : "border-foreground/20 border"}`}>
                  {active && <Check aria-hidden className="size-3" />}{t(active ? "On" : "Off")}
                </span>
              </span>
              <span className="text-lg font-semibold tracking-tight">{t(name)}</span>
              <span className="text-muted-foreground text-xs">{t("Paid for")} {t(paid)}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="text-muted-foreground text-center text-sm">
        {on.map(t).join(" · ")}<br />{t("Tap a service to switch it on or off.")}
      </p>
    </div>
  );
}
