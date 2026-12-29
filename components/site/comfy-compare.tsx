"use client";

import { useEffect, useRef } from "react";

import fx from "@/components/site/comfy-art.module.css";

/* Shows one picture twice: shrunk and stretched back on the left, sharp on the right. */
export default function ComfyCompare({ src, alt }: { src: string; alt: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const el = canvas.current;
      if (!el) return;
      // A square crop from the middle, sampled down to 96 pixels.
      const side = Math.min(image.width, image.height);
      el.getContext("2d")?.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, 96, 96);
    };
    image.src = src;
  }, [src]);

  return (
    <div className={`${fx.compare} relative size-full`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="size-full object-cover" />
      <canvas ref={canvas} width={96} height={96} aria-hidden className={`${fx.before} absolute inset-0 size-full`} />
      <span aria-hidden className={`${fx.line} absolute inset-y-0 w-0.5 bg-white`} />
    </div>
  );
}
