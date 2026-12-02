"use client";

import Link from "next/link";

import { socials } from "@/lib/data";
import { useLocale } from "@/i18n/provider";

export default function Footer() {
  const { dict } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-red">
      <div className="wrap flex flex-col gap-5 pt-8 pb-16 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex flex-col gap-1">
          <p className="display text-[1.25rem] leading-none text-fg">
            {dict.footer.credit}
          </p>
          <p className="text-[13px] text-muted">{dict.footer.location}</p>
        </div>

        <p className="max-w-sm text-[13px] leading-relaxed text-muted md:text-center">
          {dict.footer.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px]">
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-fg transition-colors duration-150 hover:text-red-text"
          >
            LinkedIn
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-fg transition-colors duration-150 hover:text-red-text"
          >
            GitHub
          </a>
          <Link
            href="/privacidade"
            className="inline-flex min-h-11 items-center text-fg transition-colors duration-150 hover:text-red-text"
          >
            {dict.footer.privacy}
          </Link>
          <span className="text-muted">
            © {year} {dict.footer.credit}. {dict.footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
