import { existsSync } from "node:fs";
import { join } from "node:path";

import ComfyArt from "@/components/site/comfy-art";
import ComfyCompare from "@/components/site/comfy-compare";

// Save your own ComfyUI results in public/comfyui/examples/ under these names.
const files = ["flux.webp", "wan.webm", "controlnet.webm", "upscale.webp"];

export default function ComfyExamples({ titles, illustration, simulated }: { titles: string[]; illustration: string; simulated: string }) {
  return (
    <ul className="flex flex-col gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
      {files.map((file, i) => {
        const src = `/comfyui/examples/${file}`;
        const real = existsSync(join(process.cwd(), "public", src));
        return (
          <li key={file} className="shrink-0 glass-1 border-border/10 hover:border-brand/50 overflow-hidden rounded-2xl border transition-colors">
            <div className="bg-brand/5 relative aspect-square w-full">
              {/* Taken out of the flow: Safari on iPhone otherwise sizes the card from the media and crops it. */}
              <div className="absolute inset-0">
                {!real ? (
                  <>
                    <ComfyArt index={i} />
                    <span className="bg-background/80 absolute top-3 right-3 rounded-full px-2 py-0.5 text-xs">{illustration}</span>
                  </>
                ) : file === "upscale.webp" ? (
                  <>
                    <ComfyCompare src={src} alt={titles[i]} />
                    <span className="bg-background/80 absolute top-3 right-3 rounded-full px-2 py-0.5 text-xs">{simulated}</span>
                  </>
                ) : file.endsWith(".webm") ? (
                  <>
                    <video src={src} autoPlay muted loop playsInline aria-label={titles[i]} className="size-full object-cover" />
                    {/* The skeleton was traced from the finished clip, so say so. */}
                    {file === "controlnet.webm" && <span className="bg-background/80 absolute top-3 right-3 rounded-full px-2 py-0.5 text-xs">{simulated}</span>}
                  </>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src} alt={titles[i]} loading="lazy" className="size-full object-cover" />
                )}
              </div>
            </div>
            <h3 className="p-5 font-semibold">{titles[i]}</h3>
          </li>
        );
      })}
    </ul>
  );
}
