import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

import {
  getDictionary,
  type Locale,
  localePath,
  locales,
  localeTags,
} from "./index";

// The home page's <head> in one language: its own title, description and
// canonical URL, and hreflang links to every language (x-default: English).
export function homeMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale);
  const url = new URL(localePath(locale), siteConfig.url).toString();
  const languages = Object.fromEntries([
    ...locales.map((code) => [localeTags[code].lang, localePath(code)]),
    ["x-default", localePath("en")],
  ]);

  return {
    metadataBase: new URL(siteConfig.url),
    title: meta.title,
    description: meta.description,
    authors: [{ name: "OctaSpace", url: siteConfig.url }],
    creator: "OctaSpace",
    alternates: { canonical: localePath(locale), languages },
    openGraph: {
      type: "website",
      locale: localeTags[locale].og,
      alternateLocale: locales
        .filter((code) => code !== locale)
        .map((code) => localeTags[code].og),
      url,
      siteName: "OctaSpace",
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [siteConfig.ogImage],
      creator: "@octa_space",
    },
    icons: {
      icon: "/favicon.svg",
      apple: "/apple-touch-icon.png",
    },
  };
}
