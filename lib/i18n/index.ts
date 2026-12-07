import de from "./de";
import en, { type Dictionary } from "./en";
import it from "./it";
import ru from "./ru";
import uk from "./uk";

// The landing page's languages: the console's (en, de, it, uk) and Russian.
// English lives at /, the others under their code (/de, /it, /uk, /ru).
export const locales = ["en", "de", "it", "uk", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localizedLocales = locales.filter(
  (locale) => locale !== defaultLocale,
);

export const localeNames: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  it: "Italiano",
  uk: "Українська",
  ru: "Русский",
};

// Open Graph and number formatting.
export const localeTags: Record<Locale, { og: string; intl: string }> = {
  en: { og: "en_US", intl: "en-US" },
  de: { og: "de_DE", intl: "de-DE" },
  it: { og: "it_IT", intl: "it-IT" },
  uk: { og: "uk_UA", intl: "uk-UA" },
  ru: { og: "ru_RU", intl: "ru-RU" },
};

const dictionaries: Record<Locale, Dictionary> = { en, de, it, uk, ru };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

// The home page of a language: "/" for English, "/de" for German.
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}`;
}

// "{count} available" with { count: 3 } -> "3 available".
export function format(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export type { Dictionary };
