"use client";

import { useEffect, useState } from "react";

// Counts up while a demo is on screen, to stream its content in.
function useTick(ms: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(() => setN((v) => (still ? 999 : v + 1)), ms);
    return () => clearInterval(id);
  }, [ms]);
  return n;
}

const answer =
  "Think of reading a sentence with a highlighter. For each word, the model marks the other words that help explain it. In “the cat sat because it was tired”, the word “it” leans mostly on “cat”.".split(" ");

export function ChatDemo() {
  const n = useTick(55);
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5 px-2 text-left">
      <p className="bg-brand/20 animate-appear self-end rounded-3xl rounded-br-md px-5 py-3">Explain attention like I’m new to it</p>
      <div className="flex gap-4">
        <span className="bg-brand mt-1 size-7 shrink-0 rounded-full shadow-[0_0_24px_var(--brand)]" />
        <p className="text-lg leading-relaxed sm:text-2xl sm:leading-relaxed">
          {answer.slice(0, n).join(" ")}
          {n < answer.length && <span className="bg-brand ml-1 inline-block size-3 rounded-full motion-safe:animate-pulse" />}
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
const bars = Array.from({ length: 72 }, (_, i) => 14 + Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.23 + 1)) * 86);

export function SpeechDemo() {
  const n = useTick(70);
  const progress = Math.min(1, n / 64);
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4 px-2 text-left">
      <div className="flex h-16 items-center gap-[3px]">
        {bars.map((h, i) => (
          <span key={i} className={`flex-1 rounded-full transition-colors ${i / bars.length < progress ? "bg-brand" : "bg-foreground/15"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
      {lines.map(([time, who, text], i) => (
        <p key={time} className={`flex gap-4 transition-all duration-500 ${progress > i / lines.length ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
          <span className="text-brand w-10 shrink-0 font-mono text-sm leading-7">{time}</span>
          <span><span className="text-muted-foreground mr-2 text-sm font-semibold">{who}</span>{text}</span>
        </p>
      ))}
    </div>
  );
}
