import { MessageSquare } from "lucide-react";

import fx from "@/components/site/inference.module.css";

const delay = (s: number) => ({ animationDelay: `${s}s` });
const glass = "glass-4 border-border/10 border shadow-xl";

// A chat switched to Temporary.
function TemporaryArt() {
  return (
    <div className="flex w-56 flex-col gap-3">
      <span className={`${glass} ${fx.ghost} border-brand/50 ml-8 rounded-2xl rounded-br-sm px-4 py-2.5 text-xs`} style={delay(0)}>A quick one-off question</span>
      <span className={`${glass} ${fx.ghost} mr-8 flex flex-col gap-2 rounded-2xl rounded-bl-sm px-4 py-3`} style={delay(0.25)}>
        <span className="bg-foreground/30 h-1.5 w-full rounded-full" />
        <span className="bg-foreground/30 h-1.5 w-2/3 rounded-full" />
      </span>
      <span className="flex items-center justify-center gap-2 pt-1 text-xs font-medium">
        Temporary
        <span className="bg-brand/30 border-brand/50 flex h-5 w-9 items-center rounded-full border px-0.5">
          <span className={`${fx.flip} bg-brand size-3.5 rounded-full shadow-[0_0_8px_var(--brand)]`} />
        </span>
      </span>
    </div>
  );
}

// Seven idle days count up, then the chat goes.
function IdleArt() {
  return (
    <div className="flex w-56 flex-col gap-4">
      <span className={`${glass} ${fx.fade} flex items-center gap-3 rounded-xl px-4 py-3 text-xs`}>
        <MessageSquare className="text-brand size-4" />
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="bg-foreground/40 h-1.5 w-3/4 rounded-full" />
          <span className="bg-foreground/20 h-1.5 w-1/2 rounded-full" />
        </span>
      </span>
      <span className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className="bg-foreground/10 h-1.5 overflow-hidden rounded-full">
            <span className={`${fx.day} bg-brand block h-full origin-left`} style={delay(i * 0.65)} />
          </span>
        ))}
      </span>
      <span className="text-muted-foreground flex justify-between text-xs">
        <span>Day 1</span>
        <span>Day 7</span>
      </span>
    </div>
  );
}

// The names you can pick from, rolling past.
function ModelsArt({ names }: { names: string[] }) {
  const list = names.length ? names : ["Language", "Images", "Video", "Music", "Speech", "3D mesh"];
  const half = Math.ceil(list.length / 2);
  return (
    <div className="flex w-full flex-col gap-3 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
      {[list.slice(0, half), list.slice(half), list.slice(0, half)].map((row, r) => (
        <div key={r} className={`${fx.roll} ${r === 1 ? fx.back : ""} flex`}>
          {[0, 1, 2, 3].flatMap((copy) =>
            row.map((name) => (
              <span key={`${copy}-${name}`} className={`${glass} mr-3 rounded-full px-3 py-1.5 text-xs whitespace-nowrap`}>{name}</span>
            )),
          )}
        </div>
      ))}
    </div>
  );
}

export function PrivacyCards({ models }: { models: string[] }) {
  const cards = [
    { title: "Temporary chats", text: "Switch a chat to Temporary in AI Studio for one-off questions.", art: <TemporaryArt /> },
    { title: "Deleted after 7 idle days", text: "Studio data is temporary. Chats without activity for 7 days are deleted.", art: <IdleArt /> },
    { title: "Open-weight models", text: "You pick a named open model, and the Octa network answers.", art: <ModelsArt names={models} /> },
  ];
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {cards.map((card) => (
        <li key={card.title} className="group glass-1 border-border/10 flex min-w-0 flex-col overflow-hidden rounded-2xl border">
          <div aria-hidden className="relative flex h-48 items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-50 transition-opacity duration-700 group-hover:opacity-100 [background:radial-gradient(60%_70%_at_50%_50%,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]" />
            <div className="relative flex w-full justify-center">{card.art}</div>
          </div>
          <div className="flex flex-col gap-2 p-6 pt-2">
            <h3 className="text-xl font-semibold tracking-tight">{card.title}</h3>
            <p className="text-muted-foreground text-sm">{card.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
