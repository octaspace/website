"use client";

import StickyCta from "@/components/site/sticky-cta";
import type { Locale } from "@/lib/i18n";

const copy: Record<Locale, [string, string]> = {
  en: ["Your GPU could be listed for renters", "Start hosting"],
  de: ["Deine GPU könnte Mietern angeboten werden", "Hosting starten"],
  it: ["La tua GPU potrebbe essere offerta ai clienti", "Inizia a ospitare"],
  uk: ["Ваш GPU можна запропонувати орендарям", "Почати хостинг"],
  ru: ["Ваш GPU можно предложить арендаторам", "Начать хостинг"],
  zh: ["您的 GPU 可以提供给租户", "开始托管"],
};

// Same bar as /ai-agents, so it looks alike and hides before the footer.
export default function HostBar({ locale, href }: { locale: Locale; href: string }) {
  const [note, label] = copy[locale];
  return <StickyCta href={href} label={label} note={note} />;
}
