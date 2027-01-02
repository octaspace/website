"use client";

import { ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { marketT } from "@/components/site/marketplace-copy";
import { useInView } from "@/components/site/use-in-view";
import css from "@/components/site/marketplace-journey.module.css";
import type { Locale } from "@/lib/i18n";

// x and y say which part of each screen the slow zoom moves towards.
const scenes = [
  { tab: "Hunt", title: "You spot your card.", text: "Drag VRAM to what your model needs, set a price ceiling and the list shrinks to machines worth renting.", file: "filters", zoom: 2, alt: "Marketplace filters beside matching GPU machines", x: 15, y: 30 },
  { tab: "Deploy", title: "You make it yours.", text: "Choose the GPU, CPU and RAM. Use a saved app or your own Docker image, set the startup script, variables, ports and SSH, then deploy.", file: "custom-image", zoom: 1.35, alt: "Configure Deployment screen with the Image name field", x: 15, y: 15 },
  { tab: "Run", title: "It’s your machine now.", text: "Every session sits in one list with its time, traffic and cost. Chat with the host from the same row.", file: "sessions", zoom: 2, alt: "Session list with duration, cost and host chat buttons", x: 80, y: 40 },
  { tab: "Debug", title: "Something broke. You can see why.", text: "Container output sits beside the system log, so you find the line that matters without guessing.", file: "logs", zoom: 1.7, alt: "System logs and container logs side by side", x: 75, y: 95 },
  { tab: "Ask", title: "Or just ask.", text: "The AI Assistant reads the failed session and tells you what to check next.", file: "assistant", zoom: 1.1, alt: "AI Assistant explaining a failed session", x: 50, y: 45 },
];

export default function Journey({ href, locale }: { href: string; locale: Locale }) {
  const t = marketT(locale);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const scene = scenes[active];
  const [screen, inView] = useInView<HTMLAnchorElement>();
  const swipe = useRef<number | null>(null);
  const show = (i: number) => { setActive((i + scenes.length) % scenes.length); setPlaying(false); };

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  return (
    <section className="px-4 py-16 sm:py-24">
      <div className="max-w-container mx-auto flex flex-col gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-brand text-sm font-semibold tracking-widest uppercase">{t("Your first rental")}</p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{t("See it before you spend a cent.")}</h2>
        </div>

        {/* Phones: five bars and one label, so the screen below stays in view. */}
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-5 gap-2">
            {scenes.map((s, i) => (
              <button key={s.tab} type="button" aria-pressed={i === active} onClick={() => show(i)} className="flex min-w-0 flex-col gap-2 py-2 text-left sm:py-0">
                <span className="bg-foreground/10 h-1 w-full overflow-hidden rounded-full">
                  {/* The bar filling is also the timer: when it ends, the next scene starts. It only runs while the screen is visible. */}
                  {i === active && (!playing || inView) && (
                    <span className={`bg-brand block h-full ${playing ? css.progress : "w-full"}`} onAnimationEnd={() => setActive((active + 1) % scenes.length)} />
                  )}
                </span>
                <span className={`text-xs font-semibold max-sm:sr-only sm:text-sm ${i === active ? "text-foreground" : "text-muted-foreground"}`}>{t(s.tab)}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between text-sm sm:hidden">
            <span className="font-semibold">{active + 1}/{scenes.length} · {t(scene.tab)}</span>
            <button type="button" onClick={() => setPlaying(!playing)} className="text-muted-foreground flex items-center gap-2 py-1">
              {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
              {playing ? t("Pause the tour") : t("Play the tour")}
            </button>
          </div>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[1fr_2.2fr]">
          {/* The screen comes first on phones, cropped in on the part being described. */}
          <a ref={screen} href={`/gpu-marketplace/${scene.file}.webp`} target="_blank" rel="noopener" aria-label={t("Open full size: {alt}", { alt: t(scene.alt) })}
            onTouchStart={(e) => { swipe.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const moved = swipe.current === null ? 0 : e.changedTouches[0].clientX - swipe.current;
              if (Math.abs(moved) > 40) show(active + (moved < 0 ? 1 : -1));
            }}
            className="border-brand/30 bg-background relative -mt-4 block aspect-[4/3] touch-pan-y overflow-hidden rounded-2xl border shadow-[0_0_90px_-30px_var(--brand)] sm:mt-0 sm:aspect-[16/11] lg:order-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={`${scene.file}-${inView}`} src={`/gpu-marketplace/${scene.file}.webp`} alt={t(scene.alt)} className={`${css.zoom} size-full object-cover sm:object-contain`} style={{ transformOrigin: `${scene.x}% ${scene.y}%`, objectPosition: `${scene.x}% ${scene.y}%`, "--mz": scene.zoom } as React.CSSProperties} />
          </a>
          <div key={scene.tab} className="animate-appear flex flex-col items-start gap-4">
            <h3 className="text-2xl font-semibold tracking-tight sm:text-4xl">{t(scene.title)}</h3>
            <p className="text-muted-foreground text-lg">{t(scene.text)}</p>
            <a href={href} target="_blank" rel="noopener" className="bg-foreground text-background inline-flex min-h-12 items-center gap-2 rounded-lg px-6 font-semibold">
              {t("Try it on a live machine")} <ArrowRight aria-hidden className="size-4" />
            </a>
            <button type="button" onClick={() => setPlaying(!playing)} className="text-muted-foreground flex items-center gap-2 text-sm max-sm:hidden">
              {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
              {playing ? t("Pause the tour") : t("Play the tour")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
