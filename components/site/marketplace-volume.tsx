"use client";

import { HardDrive, Server } from "lucide-react";
import { useEffect, useState } from "react";

import { marketT } from "@/components/site/marketplace-copy";
import { storagePath } from "@/components/site/storage-copy";
import { useInView } from "@/components/site/use-in-view";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n";

const steps = [
  { title: "Rent an RTX 4090 in Germany", text: "Attach your volume when you configure the session." },
  { title: "Save your work to the volume", text: "Models, datasets and checkpoints stay when you stop the session." },
  { title: "Attach it to an RTX 5090 elsewhere", text: "Pick another machine in another country and carry on." },
];

export default function VolumeStory({ locale }: { locale: Locale }) {
  const t = marketT(locale);
  const [step, setStep] = useState(1);
  const [auto, setAuto] = useState(true);
  const [stage, inView] = useInView<HTMLDivElement>();
  useEffect(() => {
    if (!inView || !auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 2800);
    return () => clearInterval(id);
  }, [auto, inView]);

  const machine = (name: string, place: string, on: boolean) => (
    <div className={`flex flex-1 flex-col items-center gap-1 rounded-2xl border p-3 sm:gap-2 sm:p-6 transition duration-700 ${on ? "border-brand bg-brand/10" : "border-border/15 opacity-40"}`}>
      <Server aria-hidden className="size-7 sm:size-10" strokeWidth={1.25} />
      <b className="text-lg">{name}</b>
      <span className="text-muted-foreground text-sm">{place}</span>
    </div>
  );

  return (
    <Section>
      <div className="max-w-container mx-auto flex flex-col items-center gap-8 text-center">
        <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-6xl">
          {t("Your GPU is temporary.")} <span className="text-brand">{t("Your work doesn’t have to be.")}</span>
        </h2>
        <div ref={stage} className="w-full max-w-4xl">
          <div className="flex gap-4 text-center">
            {machine("RTX 4090", t("Germany"), step < 2)}
            {machine("RTX 5090", t("Another country"), step === 2)}
          </div>
          {/* The volume slides under whichever machine holds it. */}
          <div aria-hidden className="relative mt-3 h-14 sm:mt-4 sm:h-20">
            <div className={`bg-brand text-background absolute top-0 flex h-full w-[calc(50%-0.5rem)] items-center justify-center gap-3 rounded-2xl font-semibold shadow-[0_0_50px_-10px_var(--brand)] transition-all duration-1000 ${step === 2 ? "left-[calc(50%+0.5rem)]" : "left-0"}`}>
              <HardDrive className="size-6" />
              {t("Your volume")}
            </div>
          </div>
        </div>
        {/* Phones show the current step only, right under the animation. */}
        <ol className="grid w-full max-w-4xl grid-cols-3 gap-2 md:gap-3">
          {steps.map(({ title, text }, i) => (
            <li key={title} className="min-w-0">
              <button type="button" aria-pressed={i === step} onClick={() => { setStep(i); setAuto(false); }} className="border-border/15 aria-pressed:border-brand h-full w-full rounded-xl border p-2 text-center md:p-4 md:text-left">
                <b className="block max-md:hidden">{i + 1}. {t(title)}</b>
                <b className="md:hidden">{i + 1}</b>
                <span className="text-muted-foreground text-sm max-md:hidden">{t(text)}</span>
                <span className="sr-only md:hidden">{t(title)}</span>
              </button>
            </li>
          ))}
        </ol>
        <div aria-hidden className="-mt-4 min-h-28 md:hidden">
          <b className="block">{t(steps[step].title)}</b>
          <span className="text-muted-foreground text-sm">{t(steps[step].text)}</span>
        </div>
        <p className="text-muted-foreground max-w-2xl text-sm">
          {t("Example only. $0.10 per GB a month, even when idle. Containers only, one session at a time. You attach it yourself.")}
        </p>
        <a href={storagePath(locale)} className="bg-foreground text-background inline-flex min-h-12 items-center rounded-lg px-7 font-semibold">{t("Explore Persistent Storage →")}</a>
      </div>
    </Section>
  );
}
