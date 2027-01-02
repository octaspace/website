"use client";

import { Check, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  type Locale,
  localeNames,
  localePath,
  locales,
  localeTags,
} from "@/lib/i18n";

import { aiAgentsLocales, aiAgentsPath } from "../site/ai-agents-copy";
import { finetunePath } from "../site/finetune-copy";
import { storagePath } from "../site/storage-copy";
import { comfyPath } from "../site/comfy-copy";
import { hostPath } from "../site/host-copy";
import { gpuPath } from "../site/gpu-copy";
import { miningPath } from "../site/mining-copy";
import { marketplacePath } from "../site/marketplace-copy";
import Flag from "../logos/flags";

// The navbar's language menu: the current language's flag (and code from sm
// up), opening a list of every language, each a plain link to its page. It
// closes on a click outside, on Escape and on scroll. The list is portalled
// next to the header, not inside it: the header's fade-bottom mask would
// hide anything below its edge. Next to it, it keeps the octa brand variables.
type Place = { top: number; right: number; host: HTMLElement };

export default function LanguageSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  // Stay on the mining or GPU page when changing language.
  const gpu = usePathname().match(/\/gpu\/([^/]+)\/?$/)?.[1];
  const onAgents = usePathname().replace(/\/$/, "").endsWith("/ai-agents");
  const onTune = usePathname().replace(/\/$/, "").endsWith("/ai-fine-tuning");
  const onAi = usePathname().replace(/\/$/, "").endsWith("/ai-inference");
  const onHost = usePathname().replace(/\/$/, "").endsWith("/host-gpu");
  const onStorage = usePathname().replace(/\/$/, "").endsWith("/persistent-storage");
  const onComfy = usePathname().replace(/\/$/, "").endsWith("/comfyui");
  const onMining = usePathname().replace(/\/$/, "").endsWith("/gpu-mining");
  const onMarket = usePathname().replace(/\/$/, "").endsWith("/gpu-marketplace");
  const [place, setPlace] = useState<Place | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const open = place !== null;

  const toggle = () => {
    const node = button.current;
    const host = node?.closest("header")?.parentElement;
    if (open || !node || !host) return setPlace(null);
    const rect = node.getBoundingClientRect();
    setPlace({
      top: rect.bottom + 8,
      right: document.documentElement.clientWidth - rect.right,
      host,
    });
  };

  useEffect(() => {
    if (!open) return;
    const close = () => setPlace(null);
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!button.current?.contains(target) && !list.current?.contains(target))
        close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", close);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <div>
      <button
        ref={button}
        type="button"
        aria-label={`${label}: ${localeNames[current]}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={toggle}
        className="text-muted-foreground hover:text-foreground flex h-9 items-center gap-1 rounded-md px-1 text-sm sm:gap-1.5 sm:px-2 font-medium transition-colors"
      >
        <Flag locale={current} />
        <span className="hidden uppercase sm:inline">{current}</span>
        <ChevronDown
          className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {place &&
        createPortal(
          <ul
            ref={list}
            aria-label={label}
            style={{ top: place.top, right: place.right }}
            className="bg-background border-border/15 fixed z-[70] min-w-44 rounded-md border p-1 shadow-lg"
          >
            {locales.map((locale) => (
              <li key={locale}>
                <a
                  href={onMarket ? marketplacePath(locale) : onAgents ? (aiAgentsLocales.includes(locale) ? aiAgentsPath(locale) : localePath(locale)) : onStorage ? storagePath(locale) : onTune ? finetunePath(locale) : onHost ? hostPath(locale) : gpu ? gpuPath(locale, gpu) : onMining ? miningPath(locale) : onComfy ? comfyPath(locale) : onAi ? `${localePath(locale).replace(/\/$/, "")}/ai-inference` : localePath(locale)}
                  hrefLang={localeTags[locale].lang}
                  lang={localeTags[locale].lang}
                  aria-current={locale === current ? "page" : undefined}
                  className="hover:bg-muted flex items-center gap-3 rounded px-3 py-2 text-sm transition-colors"
                >
                  <Flag locale={locale} />
                  <span className="grow">{localeNames[locale]}</span>
                  {locale === current && <Check className="size-4" />}
                </a>
              </li>
            ))}
          </ul>,
          place.host,
        )}
    </div>
  );
}
