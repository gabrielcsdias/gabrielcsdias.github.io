"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { useLocale } from "@/i18n/provider";

export default function Privacy() {
  const { dict } = useLocale();
  const { privacy } = dict;

  return (
    <section className="border-t border-rule py-16 md:py-24">
      <div className="wrap">
        <div data-reveal>
          <span aria-hidden className="block h-[3px] w-10 bg-red" />
          <h1 className="display mt-5 text-[clamp(2rem,5vw,3.5rem)] text-fg">
            {privacy.heading}
          </h1>
          <p className="lead mt-4">{privacy.intro}</p>
        </div>

        <div className="mt-10 border-t border-rule">
          {privacy.sections.map((section) => (
            <article
              key={section.title}
              className="grid gap-x-10 gap-y-2 border-b border-rule py-6 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,1.5fr)]"
            >
              <h2 className="display text-[1.15rem] text-fg">
                {section.title}
              </h2>
              <p className="max-w-[68ch] text-[15px] leading-relaxed text-muted">
                {section.body}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-[13px] text-muted">{privacy.updated}</p>

        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-red-text transition-colors duration-150 hover:text-fg"
        >
          <ArrowLeft size={18} aria-hidden />
          {privacy.back}
        </Link>
      </div>
    </section>
  );
}
