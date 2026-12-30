"use client";

import { useEffect, useState } from "react";

import type { Locale } from "@/lib/i18n";

const copy: Record<Locale, [string, string]> = {
  en: ["Your GPU could be listed for renters", "Start hosting"],
  de: ["Deine GPU könnte Mietern angeboten werden", "Hosting starten"],
  it: ["La tua GPU potrebbe essere offerta ai clienti", "Inizia a ospitare"],
  uk: ["Ваш GPU можна запропонувати орендарям", "Почати хостинг"],
  ru: ["Ваш GPU можно предложить арендаторам", "Начать хостинг"],
  zh: ["您的 GPU 可以提供给租户", "开始托管"],
};

/* Keeps the main action in reach once the hero has scrolled away. */
export default function HostBar({ locale, href }: { locale: Locale; href: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;
  const [line, action] = copy[locale];
  return (
    <div className="border-foreground/10 bg-background/90 fixed inset-x-0 bottom-0 z-40 border-t px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur">
      <div className="max-w-container mx-auto flex items-center justify-center gap-6 sm:justify-between">
        <p className="font-medium max-sm:hidden">{line}</p>
        <a href={href} target="_blank" rel="noopener" className="bg-foreground text-background inline-flex min-h-12 items-center rounded-lg px-6 font-semibold">{action}</a>
      </div>
    </div>
  );
}
