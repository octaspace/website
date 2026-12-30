import T from "@/components/site/ai-t";
import { AudioLines, ImageIcon, KeyRound, MessageSquare, Music, Video } from "lucide-react";

import OctaLogo from "@/components/logos/octa";
import fx from "@/components/site/inference.module.css";

const outputs = [
  { name: "Text", icon: MessageSquare },
  { name: "Images", icon: ImageIcon },
  { name: "Video", icon: Video },
  { name: "Music", icon: Music },
  { name: "Speech", icon: AudioLines },
];

const glass = "glass-4 border-border/10 border shadow-xl";

function Wire({ d, delay }: { d: string; delay: number }) {
  return (
    <>
      <path d={d} stroke="var(--brand)" strokeOpacity={0.3} vectorEffect="non-scaling-stroke" />
      <path d={d} pathLength={100} className={fx.current} stroke="var(--brand)" strokeWidth={2.5} strokeLinecap="round" style={{ animationDelay: `${delay}s` }} />
    </>
  );
}

// One key goes in, the endpoint sends the request on, any kind of output comes back.
export function ApiFlow() {
  return (
    <div aria-hidden className="relative flex w-full flex-col items-center">
      <div className="absolute top-1/2 left-1/2 size-80 -translate-1/2 [background:radial-gradient(closest-side,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]" />
      <div className="bg-background relative rounded-full">
        <p className={`${glass} flex items-center gap-2 rounded-full px-4 py-2 text-sm`}>
          <KeyRound className="text-brand size-4" />
          <T>Your key</T>
        </p>
      </div>
      <svg viewBox="0 0 2 40" preserveAspectRatio="none" className="h-10 w-0.5 overflow-visible" fill="none">
        <Wire d="M1 0 V40" delay={0} />
      </svg>
      <div className="bg-background shadow-brand/40 relative rounded-2xl shadow-[0_0_48px]">
        <div className={`${glass} flex items-center gap-3 rounded-2xl px-5 py-4`}>
          <OctaLogo className="h-8 w-auto" />
          <p className="text-left">
            <span className="block text-sm font-semibold"><T>One endpoint</T></span>
            <span className="text-muted-foreground block font-mono text-xs">inference.octa.space/v1</span>
          </p>
        </div>
      </div>
      <svg viewBox="0 0 500 64" preserveAspectRatio="none" className="relative h-16 w-full" fill="none">
        {outputs.map((o, i) => {
          const x = 50 + i * 100;
          return <Wire key={o.name} d={`M250 0 C250 36 ${x} 28 ${x} 64`} delay={0.5 + i * 0.35} />;
        })}
      </svg>
      <ul className="relative grid w-full grid-cols-5">
        {outputs.map(({ name, icon: Icon }) => (
          <li key={name} className="flex flex-col items-center gap-2 text-xs">
            <span className="bg-background rounded-full">
              <span className={`${glass} flex size-12 items-center justify-center rounded-full`}>
                <Icon className="size-5" strokeWidth={1.5} />
              </span>
            </span>
            <T>{name}</T>
          </li>
        ))}
      </ul>
    </div>
  );
}
