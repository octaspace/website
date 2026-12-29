import type { Metadata } from "next";

import { tr } from "@/components/site/octaai-i18n";
import { siteConfig } from "@/config/site";
import { locales, localeTags } from "@/lib/i18n";

const address = (locale: string) => `https://octa.space${locale === "en" ? "" : `/${locale}`}/ai-inference`;

export function inferenceMetadata(locale: string): Metadata {
  const title = tr(locale, "AI Inference API: LLM, Video, Music and Speech | OctaSpace");
  const description = tr(locale, "Run open models on the Octa network for chat, images, video, music and speech to text. Pay for what you use, with prices listed per model.");
  const url = address(locale);
  const languages = Object.fromEntries(locales.map((l) => [localeTags[l].lang, address(l)]));
  return {
    title,
    description,
    // Same icons as the other pages; without this the browser asks for /favicon.ico.
    icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
    alternates: { canonical: url, languages: { ...languages, "x-default": address("en") } },
    openGraph: { type: "website", title, description, url, images: [siteConfig.ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [siteConfig.ogImage] },
  };
}
