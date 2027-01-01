import { existsSync } from "node:fs";
import { join } from "node:path";

/* A screenshot slot. Save the file in public/gpu-marketplace/ and rebuild. */
export default function Shot({ file, alt, title, text }: { file: string; alt: string; title: string; text?: string }) {
  const src = `/gpu-marketplace/${file}`;
  const real = existsSync(join(process.cwd(), "public", src));
  return (
    <figure className="flex min-w-0 flex-col gap-3">
      <div className="border-foreground/10 bg-foreground/[0.02] overflow-hidden rounded-2xl border">
        {real ? (
          // Natural proportions, so the interface stays readable. A tap opens it full size.
          <a href={src} target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} loading="lazy" className="h-auto w-full" />
          </a>
        ) : (
          <div className="text-muted-foreground flex aspect-video flex-col items-center justify-center gap-2 p-6 text-center text-sm">
            <span>Screenshot: {alt}</span>
            <code className="text-xs break-all">public{src}</code>
          </div>
        )}
      </div>
      <figcaption className="text-sm">
        <strong>{title}</strong>
        {text && <span className="text-muted-foreground block">{text}</span>}
      </figcaption>
    </figure>
  );
}
