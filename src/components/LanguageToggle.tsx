"use client";

import { locales, type Locale } from "@/i18n";
import { useLocale } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const { setLocale } = useLocale();

  function handleSelect(next: Locale) {
    if (next === locale) {
      return;
    }
    setLocale(next);
  }

  return (
    <div
      className="flex items-center rounded-full border border-outline-variant/60 p-0.5 font-mono text-xs"
      role="group"
      aria-label="Idioma / Language"
    >
      {locales.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => handleSelect(lang)}
          aria-pressed={locale === lang}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition-colors",
            locale === lang
              ? "bg-primary/20 text-primary-soft"
              : "text-on-surface-variant hover:text-on-surface",
          )}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
