import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

// Shows the image at `src`, or a branded icon panel until there is one.
export default function ArtSlot({
  src,
  alt,
  icon: Icon,
  className,
}: {
  src?: string;
  alt: string;
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <div className={cn("border-brand/20 relative overflow-hidden rounded-xl border", className)}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background:
              "radial-gradient(circle at 50% 120%, color-mix(in oklab, var(--brand) 35%, transparent), transparent 70%)",
          }}
        >
          <span className="border-brand/30 absolute size-40 rounded-full border" />
          <span className="border-brand/15 absolute size-64 rounded-full border" />
          <Icon className="text-brand size-12" strokeWidth={1.5} />
        </div>
      )}
    </div>
  );
}
