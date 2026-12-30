import type { Locale } from "@/lib/i18n";

export const convertCopy: Record<Locale, { offer: string; rent: string; row: string; assure: string }> = {
  en: { offer: "{n} GPUs free now, from {p}/hr", rent: "Rent {g} now", row: "Rent", assure: "Billed by the minute. No cut of your coins." },
  de: { offer: "{n} GPUs jetzt frei, ab {p}/Std.", rent: "{g} jetzt mieten", row: "Mieten", assure: "Minutengenau abgerechnet. Kein Anteil an deinen Coins." },
  it: { offer: "{n} GPU libere ora, da {p}/ora", rent: "Noleggia {g} ora", row: "Noleggia", assure: "Fatturazione al minuto. Nessuna quota sulle tue monete." },
  uk: { offer: "{n} GPU вільні зараз, від {p}/год", rent: "Орендувати {g}", row: "Орендувати", assure: "Похвилинна оплата. Жодної частки з ваших монет." },
  ru: { offer: "{n} GPU свободны сейчас, от {p}/ч", rent: "Арендовать {g}", row: "Арендовать", assure: "Поминутная оплата. Никакой доли от ваших монет." },
  zh: { offer: "现有 {n} 块 GPU 空闲，{p}/小时起", rent: "立即租用 {g}", row: "租用", assure: "按分钟计费，不抽取您的挖矿收益。" },
};
