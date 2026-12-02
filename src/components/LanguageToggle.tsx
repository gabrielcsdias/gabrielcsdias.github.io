import { Fragment } from "react";

import { useLocale } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ locale }: { locale: "pt" | "en" }) {
  const { dict, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label={dict.nav.language}
      className="flex items-center gap-2.5"
    >
      {(["pt", "en"] as const).map((lang, index) => (
        <Fragment key={lang}>
          {index > 0 && (
            <span aria-hidden className="h-3.5 w-px shrink-0 bg-rule" />
          )}
          <button
            type="button"
            onClick={() => setLocale(lang)}
            aria-pressed={locale === lang}
            className={cn(
              "inline-flex min-h-11 min-w-9 items-center justify-center px-1 text-[12px] font-semibold uppercase tracking-[0.12em] transition-colors duration-150",
              locale === lang
                ? "text-red-text"
                : "text-muted hover:text-fg",
            )}
          >
            {lang}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
