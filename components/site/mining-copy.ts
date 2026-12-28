import type { Metadata } from "next";

import { type Locale, localePath, locales, localeTags } from "@/lib/i18n";

export const miningCopy: Record<Locale, Record<"nav" | "title" | "subtitle" | "cta" | "how" | "metaTitle" | "metaDescription", string>> = {
  en: {"nav": "Mining", "title": "Mine crypto without owning the hardware", "subtitle": "Rent GPU and CPU computing power through OctaSpace. Set your miner, pool and wallet, and mine without owning a physical rig.", "cta": "Explore available GPUs", "how": "See how it works", "metaTitle": "Rent GPUs for Crypto Mining | OctaSpace", "metaDescription": "Rent GPU and CPU computing power for cryptocurrency mining. Deploy your mining software, configure your pool and start mining without buying hardware."},
  de: {"nav": "Mining", "title": "Krypto minen ohne eigene Hardware", "subtitle": "Miete GPU- und CPU-Rechenleistung über OctaSpace. Richte Miner, Pool und Wallet ein und mine ohne eigenes Rig.", "cta": "Verfügbare GPUs ansehen", "how": "So funktioniert es", "metaTitle": "GPUs für Krypto-Mining mieten | OctaSpace", "metaDescription": "Miete GPU- und CPU-Rechenleistung für Krypto-Mining. Richte deine Mining-Software und deinen Pool ein, ohne Hardware zu kaufen."},
  it: {"nav": "Mining", "title": "Fai mining di criptovalute senza possedere l’hardware", "subtitle": "Noleggia potenza di calcolo GPU e CPU con OctaSpace. Imposta miner, pool e wallet e fai mining senza possedere un rig.", "cta": "Scopri le GPU disponibili", "how": "Come funziona", "metaTitle": "Noleggia GPU per il mining di criptovalute | OctaSpace", "metaDescription": "Noleggia potenza GPU e CPU per il mining. Configura software e pool e inizia senza comprare hardware."},
  uk: {"nav": "Майнінг", "title": "Майніть криптовалюту без власного обладнання", "subtitle": "Орендуйте обчислювальну потужність GPU та CPU через OctaSpace. Налаштуйте майнер, пул і гаманець та майніть без власної ферми.", "cta": "Переглянути доступні GPU", "how": "Як це працює", "metaTitle": "Оренда GPU для майнінгу | OctaSpace", "metaDescription": "Орендуйте потужність GPU та CPU для майнінгу. Налаштуйте програму й пул і почніть без купівлі обладнання."},
  ru: {"nav": "Майнинг", "title": "Майните криптовалюту без собственного оборудования", "subtitle": "Арендуйте вычислительную мощность GPU и CPU через OctaSpace. Настройте майнер, пул и кошелёк и майните без своей фермы.", "cta": "Посмотреть доступные GPU", "how": "Как это работает", "metaTitle": "Аренда GPU для майнинга | OctaSpace", "metaDescription": "Арендуйте мощность GPU и CPU для майнинга. Настройте программу и пул и начните без покупки оборудования."},
  zh: {"nav": "挖矿", "title": "无需购买硬件即可挖矿", "subtitle": "通过 OctaSpace 租用 GPU 和 CPU 算力。设置矿工软件、矿池和钱包，无需自有矿机即可挖矿。", "cta": "查看可用 GPU", "how": "了解流程", "metaTitle": "租用 GPU 挖矿 | OctaSpace", "metaDescription": "租用 GPU 和 CPU 算力进行加密货币挖矿。配置挖矿软件和矿池，无需购买硬件。"},
};

export const miningPath = (locale: Locale) =>
  `${localePath(locale).replace(/\/$/, "")}/gpu-mining`;

export function miningMetadata(locale: Locale): Metadata {
  const { metaTitle: title, metaDescription: description } = miningCopy[locale];
  const url = `https://octa.space${miningPath(locale)}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          locales.map((code) => [localeTags[code].lang, `https://octa.space${miningPath(code)}`]),
        ),
        "x-default": "https://octa.space/gpu-mining",
      },
    },
    // Same icons as the homepage; without this the browser asks for /favicon.ico.
    icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
    openGraph: { title, description, url, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}
