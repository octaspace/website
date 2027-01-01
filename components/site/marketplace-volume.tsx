"use client";

import { HardDrive, Server } from "lucide-react";
import { useEffect, useState } from "react";

import { Section } from "@/components/ui/section";

const steps = [
  { title: "Rent an RTX 4090 in Germany", text: "Attach your volume when you configure the session." },
  { title: "Save your work to the volume", text: "Models, datasets and checkpoints stay when you stop the session." },
  { title: "Attach it to an RTX 5090 elsewhere", text: "Pick another machine in another country and carry on." },
];

export default function VolumeStory() {
  const [step, setStep] = useState(1);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 2800);
    return () => clearInterval(id);
  }, [auto]);

  const machine = (name: string, place: string, on: boolean) => (
    <div className={`flex flex-1 flex-col items-center gap-2 rounded-2xl border p-6 transition duration-700 ${on ? "border-brand bg-brand/10" : "border-border/15 opacity-40"}`}>
      <Server aria-hidden className="size-10" strokeWidth={1.25} />
      <b className="text-lg">{name}</b>
      <span className="text-muted-foreground text-sm">{place}</span>
    </div>
  );

  return (
    <Section>
      <div className="max-w-container mx-auto flex flex-col items-center gap-8 text-center">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-6xl">
          Your GPU is temporary. <span className="text-brand">Your work doesn’t have to be.</span>
        </h2>
        <div className="w-full max-w-4xl">
          <div className="flex gap-4 text-center">
            {machine("RTX 4090", "Germany", step < 2)}
            {machine("RTX 5090", "Another country", step === 2)}
          </div>
          {/* The volume slides under whichever machine holds it. */}
          <div aria-hidden className="relative mt-4 h-20">
            <div className={`bg-brand text-background absolute top-0 flex h-full w-[calc(50%-0.5rem)] items-center justify-center gap-3 rounded-2xl font-semibold shadow-[0_0_50px_-10px_var(--brand)] transition-all duration-1000 ${step === 2 ? "left-[calc(50%+0.5rem)]" : "left-0"}`}>
              <HardDrive className="size-6" />
              Your volume
            </div>
          </div>
        </div>
        <ol className="grid w-full max-w-4xl gap-3 md:grid-cols-3">
          {steps.map(({ title, text }, i) => (
            <li key={title}>
              <button type="button" aria-pressed={i === step} onClick={() => { setStep(i); setAuto(false); }} className="border-border/15 aria-pressed:border-brand h-full w-full rounded-xl border p-4 text-left">
                <b className="block">{i + 1}. {title}</b>
                <span className="text-muted-foreground text-sm">{text}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="text-muted-foreground max-w-2xl text-sm">
          Example only. $0.10 per GB a month, even when idle. Containers only, one session at a time. You attach it yourself.
        </p>
        <a href="/persistent-storage" className="bg-foreground text-background inline-flex min-h-12 items-center rounded-lg px-7 font-semibold">Explore Persistent Storage →</a>
      </div>
    </Section>
  );
}
