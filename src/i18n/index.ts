import { pt } from "./dictionaries/pt";
import { en } from "./dictionaries/en";
import type { Dictionary } from "./dictionaries/pt";

export type { Dictionary };

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getLocale(value?: string): Locale {
  if (value && locales.includes(value as Locale)) {
    return value as Locale;
  }
  return defaultLocale;
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
