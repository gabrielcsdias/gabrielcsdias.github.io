"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  defaultLocale,
  getDictionary,
  getLocale,
  type Dictionary,
  type Locale,
} from "@/i18n";

type LocaleContextValue = {
  locale: Locale;
  dict: Dictionary;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

let currentLocale: Locale | null = null;
const listeners = new Set<() => void>();

function readLocaleCookie(): Locale {
  if (typeof document === "undefined") {
    return defaultLocale;
  }
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith("locale="));
  return getLocale(match?.split("=")[1]);
}

function getSnapshot(): Locale {
  if (currentLocale === null) {
    currentLocale = readLocaleCookie();
  }
  return currentLocale;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getServerSnapshot = (): Locale => defaultLocale;

function changeLocale(next: Locale) {
  if (next === currentLocale) {
    return;
  }
  currentLocale = next;
  document.cookie = `locale=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  listeners.forEach((listener) => listener());
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    changeLocale(next);
  }, []);
  const dict = getDictionary(locale);

  return (
    <LocaleContext.Provider value={{ locale, dict, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return ctx;
}
