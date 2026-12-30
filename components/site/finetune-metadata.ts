import type { Metadata } from "next";

import { finetuneCopy, finetuneLocales, finetunePath } from "@/components/site/finetune-copy";
import { siteConfig } from "@/config/site";
import { type Locale, localeTags } from "@/lib/i18n";

export function finetuneMetadata(locale: Locale): Metadata {
  const { metaTitle: title, metaDescription: description } = finetuneCopy(locale).ui;
  const url = `https://octa.space${finetunePath(locale)}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(finetuneLocales.map((l) => [localeTags[l].lang, `https://octa.space${finetunePath(l)}`])),
        "x-default": "https://octa.space/ai-fine-tuning",
      },
    },
    icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
    openGraph: { type: "website", title, description, url, images: [siteConfig.ogImage] },
    twitter: { card: "summary_large_image", title, description, images: [siteConfig.ogImage] },
  };
}
