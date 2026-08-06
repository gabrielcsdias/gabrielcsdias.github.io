"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { setLocale } from "@/app/actions";
import { locales, type Locale } from "@/i18n";
import { cn } from "@/lib/utils";

export function LanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleSelect(next: Locale) {
    if (next === locale) {
      return;
    }
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });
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
          disabled={pending}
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
