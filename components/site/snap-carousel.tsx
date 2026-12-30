"use client";

import { useTr } from "@/components/site/ai-t";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

import { Button } from "@/components/ui/button";

export function SnapCarousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const move = (dir: number) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: "smooth" });

  const tr = useTr();
  return (
    <div className="flex flex-col gap-4">
      <ul ref={track} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none]">
        {children}
      </ul>
      <div className="flex gap-2">
        <Button variant="glow" size="icon" aria-label={tr("Previous")} onClick={() => move(-1)}><ArrowLeft className="size-4" /></Button>
        <Button variant="glow" size="icon" aria-label={tr("Next")} onClick={() => move(1)}><ArrowRight className="size-4" /></Button>
      </div>
    </div>
  );
}
