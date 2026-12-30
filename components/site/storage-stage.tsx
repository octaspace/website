"use client";

import { Check, HardDrive, Server } from "lucide-react";
import { useEffect, useState } from "react";

const kept = [["/data/models/flux.safetensors", "24 GB"], ["/data/loras/my-style.safetensors", "180 MB"], ["/data/datasets/training/", "12 GB"], ["/data/checkpoints/epoch-08.pt", "6 GB"]];
const temp = ["/tmp/cache", "/root/session.log"];

// phase 0: running, 1: session stopped, 2: attaching to the next GPU
export function VolumeStage({ t, gpus }: { t: string[]; gpus: { name: string; price: string }[] }) {
  const [{ node, phase, auto }, set] = useState({ node: 0, phase: 0, auto: true });
  const pick = (i: number) => i !== node && set({ node: i, phase: 1, auto: false });

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (phase) set((s) => ({ ...s, phase: 0 }));
      return;
    }
    if (!phase && !auto) return;
    const id = setTimeout(
      () => set((s) => (s.phase === 0 ? { ...s, node: (s.node + 1) % gpus.length, phase: 1 } : { ...s, phase: (s.phase + 1) % 3 })),
      phase === 0 ? 3600 : 1100,
    );
    return () => clearTimeout(id);
  }, [node, phase, auto, gpus.length]);

  const status = t[phase === 1 ? 16 : phase === 2 ? 25 : 10];

  return (
    <div className="relative w-full max-w-5xl text-left">
      <div aria-hidden className="bg-brand/25 absolute inset-8 rounded-full blur-3xl" />
      <div className="border-foreground/15 bg-background relative overflow-hidden rounded-3xl border shadow-2xl">
        <div className="grid gap-px sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
          {gpus.map((gpu, i) => (
            <button key={gpu.name} type="button" aria-pressed={i === node} onClick={() => pick(i)}
              className={`flex items-center gap-3 border-b-2 p-4 text-left transition-colors ${i === node ? "border-brand bg-brand/10" : "border-foreground/10 opacity-60 hover:opacity-100"}`}>
              <Server aria-hidden className="size-6 shrink-0" strokeWidth={1.5} />
              <span className="flex flex-col"><strong className="text-sm">{gpu.name}</strong><span className="text-muted-foreground text-xs">{gpu.price}</span></span>
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-[1.6fr_1fr]">
          <div className="flex min-h-72 flex-col gap-2 p-5 font-mono text-xs sm:p-7 sm:text-sm">
            <p className="text-muted-foreground">$ ls /data</p>
            {kept.map(([file, size]) => (
              <p key={file} className="flex justify-between gap-3"><span className="truncate">{file}</span><span className="text-brand shrink-0">{size}</span></p>
            ))}
            <p className="text-muted-foreground mt-4">$ ls /tmp /root</p>
            {temp.map((file) => (
              <p key={file} className={`transition-all duration-700 ${phase ? "translate-x-6 line-through opacity-0" : ""}`}>{file}</p>
            ))}
          </div>
          <div className="border-foreground/10 flex flex-col items-center justify-center gap-4 border-t p-7 text-center md:border-t-0 md:border-l">
            <span className={`flex size-28 items-center justify-center rounded-full border-2 transition-all duration-700 ${phase ? "border-brand/40 scale-90" : "border-brand shadow-[0_0_60px_-10px_var(--brand)]"}`}>
              <HardDrive aria-hidden className="text-brand size-12" strokeWidth={1.25} />
            </span>
            <strong>{t[8]}</strong>
            <span aria-live="off" className="text-muted-foreground flex items-center gap-2 text-sm">{!phase && <Check aria-hidden className="text-brand size-4" />}{status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
