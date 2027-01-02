import type { MetadataRoute } from "next";

import { aiAgentsLocales, aiAgentsPath } from "@/components/site/ai-agents-copy";
import { storagePath } from "@/components/site/storage-copy";
import { comfyPath } from "@/components/site/comfy-copy";
import { finetuneLocales, finetunePath } from "@/components/site/finetune-copy";
import { gpuPath } from "@/components/site/gpu-copy";
import { hostPath } from "@/components/site/host-copy";
import { gpuData } from "@/components/site/gpu-data";
import { miningPath } from "@/components/site/mining-copy";
import { marketplacePath } from "@/components/site/marketplace-copy";
import { type Locale, localePath, locales, localeTags } from "@/lib/i18n";

// Built once into out/sitemap.xml (static export).
export const dynamic = "force-static";

const site = "https://octa.space";
const absolute = (path: string) => (path === "/" ? site : `${site}${path}`);

// One entry per language, each listing all the others (hreflang).
function localized(path: (locale: Locale) => string): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [localeTags[l].lang, absolute(path(l))]));
  return locales.map((l) => ({
    url: absolute(path(l)),
    alternates: { languages: { ...languages, "x-default": absolute(path("en")) } },
  }));
}

// Add new pages here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localized(localePath),
    ...localized(miningPath),
    ...Object.keys(gpuData).flatMap((gpu) => localized((locale) => gpuPath(locale, gpu))),
    ...localized((locale) => (locale === "en" ? "/ai-inference" : `/${locale}/ai-inference`)),
    ...localized(marketplacePath),
    ...localized(hostPath),
    ...localized(comfyPath),
    ...localized(storagePath),
    ...finetuneLocales.map((l) => ({
      url: absolute(finetunePath(l)),
      alternates: {
        languages: {
          ...Object.fromEntries(finetuneLocales.map((x) => [localeTags[x].lang, absolute(finetunePath(x))])),
          "x-default": absolute("/ai-fine-tuning"),
        },
      },
    })),
    ...aiAgentsLocales.map((l) => ({
      url: absolute(aiAgentsPath(l)),
      alternates: {
        languages: {
          ...Object.fromEntries(aiAgentsLocales.map((x) => [localeTags[x].lang, absolute(aiAgentsPath(x))])),
          "x-default": absolute("/ai-agents"),
        },
      },
    })),
  ];
}
