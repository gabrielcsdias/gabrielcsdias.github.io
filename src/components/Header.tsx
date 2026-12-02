"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { LanguageToggle } from "@/components/LanguageToggle";
import { useLocale } from "@/i18n/provider";
import { whatsappUrl } from "@/lib/data";
import { scrollToId, scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const NAV_KEYS = [
  { key: "projects", hash: "#projetos" },
  { key: "services", hash: "#servicos" },
  { key: "process", hash: "#processo" },
  { key: "about", hash: "#sobre" },
  { key: "contact", hash: "#contato" },
] as const;

export default function Header() {
  const { dict, locale } = useLocale();
  const pathname = usePathname();
  const onHome = pathname === "/";
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  const linkFor = (hash: string) => (onHome ? hash : `/${hash}`);
  const whatsappHref = whatsappUrl(dict.contact.whatsappMessage);

  useEffect(() => {
    if (!onHome) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    NAV_KEYS.forEach(({ hash }) => {
      const el = document.getElementById(hash.slice(1));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [onHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const brand = (
    <>
      <span className="display text-[17px] leading-none text-fg sm:text-[21px]">
        Gabriel Costa
      </span>
      <span className="mt-1 hidden text-[10px] font-semibold uppercase leading-none tracking-[0.18em] text-red-text xl:block">
        {dict.hero.role}
      </span>
    </>
  );

  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-red-deep focus:px-4 focus:py-3 focus:text-fg"
      >
        {dict.nav.skip}
      </a>

      <header
        className={cn(
          "sticky top-0 z-50 bg-base transition-colors duration-200",
          scrolled ? "border-b border-rule" : "border-b border-transparent",
        )}
      >
        <div className="wrap flex h-(--nav) items-center justify-between gap-3">
          {onHome ? (
            <a
              href="#top"
              onClick={(event) => scrollToSection(event, "top")}
              className="shrink-0"
            >
              {brand}
            </a>
          ) : (
            <Link href="/" className="shrink-0">
              {brand}
            </Link>
          )}

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {NAV_KEYS.map(({ key, hash }) => (
                <li key={key}>
                  <a
                    href={linkFor(hash)}
                    onClick={(event) => scrollToSection(event, hash.slice(1))}
                    aria-current={
                      onHome && current === hash.slice(1) ? "page" : undefined
                    }
                    className={cn(
                      "nav-link",
                      onHome && current === hash.slice(1) && "is-current",
                    )}
                  >
                    {dict.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 md:gap-5">
            <p className="hidden items-center gap-2 min-[1400px]:flex">
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full bg-red"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg">
                {dict.nav.available}
              </span>
            </p>

            <div className="hidden lg:block">
              <LanguageToggle locale={locale} />
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-red-text transition-colors duration-150 hover:text-fg sm:text-[13px] sm:tracking-[0.14em]"
            >
              {dict.nav.cta}
              <ArrowUpRight size={14} className="hidden sm:block" aria-hidden />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={dict.nav.menuOpen}
              aria-expanded={menuOpen}
              className="flex size-11 items-center justify-center border border-rule text-fg transition-colors duration-150 hover:border-red hover:text-red-text lg:hidden"
            >
              <Menu size={20} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={dict.nav.menuOpen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[60] flex flex-col bg-base lg:hidden"
          >
            <div className="wrap flex h-(--nav) items-center justify-between">
              <span className="display text-[19px] text-fg">Gabriel Costa</span>
              <div className="flex items-center gap-2">
                <LanguageToggle locale={locale} />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={dict.nav.menuClose}
                  className="flex size-11 items-center justify-center border border-rule text-fg transition-colors duration-150 hover:border-red hover:text-red-text"
                >
                  <X size={20} aria-hidden />
                </button>
              </div>
            </div>

            <nav
              aria-label="Menu"
              className="wrap flex flex-1 flex-col justify-center"
            >
              <ul>
                {NAV_KEYS.map(({ key, hash }, index) => (
                  <motion.li
                    key={key}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.04 * index,
                      ease: [0.2, 0.8, 0.2, 1],
                    }}
                    className="border-b border-rule first:border-t first:border-rule"
                  >
                    <a
                      href={linkFor(hash)}
                      onClick={(event) => {
                        if (!onHome) return;
                        // Fecha o overlay e devolve o scroll do body antes de
                        // rolar; o tween rola no quadro seguinte.
                        event.preventDefault();
                        setMenuOpen(false);
                        document.body.style.overflow = "";
                        const id = hash.slice(1);
                        requestAnimationFrame(() => scrollToId(id));
                      }}
                      className="display flex min-h-16 items-center justify-between gap-4 text-[1.75rem] text-fg"
                    >
                      {dict.nav[key]}
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-red-text">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.a
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: 0.04 * NAV_KEYS.length,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="btn btn--red mt-8 w-full"
              >
                {dict.nav.cta}
                <ArrowUpRight size={18} aria-hidden />
              </motion.a>

              <p className="mt-6 flex items-center gap-2">
                <span aria-hidden className="size-2 rounded-full bg-red" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg">
                  {dict.nav.available}
                </span>
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
