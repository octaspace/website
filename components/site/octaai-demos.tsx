"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { useTr } from "@/components/site/ai-t";

// Counts up while a demo is on screen, to stream its content in.
function useTick(ms: number, play: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    if (!play) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(() => setN((v) => (still ? 999 : v + 1)), ms);
    return () => clearInterval(id);
  }, [ms, play]);
  return n;
}

const answer =
  "Think of reading a sentence with a highlighter. For each word, the model marks the other words that help explain it. In “the cat sat because it was tired”, the word “it” leans mostly on “cat”.";

export function ChatDemo({ play }: { play: boolean }) {
  const n = useTick(55, play);
  const t = useTr();
  // Chinese has no spaces between words, so it streams by character.
  const gap = usePathname().split("/")[1] === "zh" ? "" : " ";
  const words = t(answer).split(gap);
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3 text-left sm:gap-5 sm:px-2">
      <p className="bg-brand/20 self-end rounded-3xl rounded-br-md px-4 py-2 text-sm sm:px-5 sm:py-3 sm:text-base">{t("Explain attention like I’m new to it")}</p>
      <div className="flex gap-3 sm:gap-4">
        <span className="bg-brand mt-1 size-5 shrink-0 sm:size-7 rounded-full shadow-[0_0_24px_var(--brand)]" />
        <p className="text-[15px] leading-relaxed sm:text-2xl sm:leading-relaxed">
          {words.slice(0, n).join(gap)}
          {n < words.length && <span className="bg-brand ml-1 inline-block size-3 rounded-full motion-safe:animate-pulse" />}
        </p>
      </div>
    </div>
  );
}

const lines = [
  ["0:00", "Host", "So what made you start building this?"],
  ["0:04", "Guest", "Mostly that good hardware was sitting idle."],
  ["0:09", "Host", "And people were willing to share it?"],
  ["0:12", "Guest", "Once they got paid for it, yes."],
];
const bars = Array.from({ length: 72 }, (_, i) => Math.round((14 + Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.23 + 1)) * 86) * 100) / 100);

export function SpeechDemo({ play }: { play: boolean }) {
  const n = useTick(70, play);
  const t = useTr();
  const progress = Math.min(1, n / 64);
  return (
    <div className="flex w-full max-w-2xl flex-col gap-2 text-left sm:gap-4 sm:px-2">
      <div className="flex h-8 items-center gap-0.5 sm:h-16 sm:gap-[3px]">
        {bars.map((h, i) => (
          <span key={i} className={`flex-1 rounded-full transition-colors ${i / bars.length < progress ? "bg-brand" : "bg-foreground/15"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
      {lines.map(([time, who, text], i) => (
        <p key={time} className={`flex gap-3 text-sm transition-all sm:gap-4 sm:text-base duration-500 ${progress > i / lines.length ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
          <span className="text-brand w-10 shrink-0 font-mono text-sm leading-7">{time}</span>
          <span><span className="text-muted-foreground mr-2 text-sm font-semibold">{t(who)}</span>{t(text)}</span>
        </p>
      ))}
    </div>
  );
}
