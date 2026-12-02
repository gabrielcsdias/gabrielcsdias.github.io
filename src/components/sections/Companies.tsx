"use client";

import Image from "next/image";

import { useLocale } from "@/i18n/provider";

export default function Companies() {
  const { dict } = useLocale();
  const { companies } = dict;

  return (
    <section id="empresas" className="section">
      <div className="wrap">
        <div
          data-reveal
          className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3"
        >
          <h2 className="display text-[clamp(1.5rem,2.8vw,2.5rem)] text-fg">
            {companies.heading}
          </h2>
          <p className="label label--red">{companies.note}</p>
        </div>

        <ul
          className="logo-wall mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          data-reveal-group
        >
          {companies.items.map((company) => (
            <li
              key={company.name}
              className="flex flex-col items-center gap-3 px-3 py-5"
              data-reveal-item
            >
              <div className="relative h-10 w-24">
                <Image
                  src={company.image}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
              <p className="text-center text-[10px] font-semibold uppercase leading-tight tracking-[0.12em] text-muted">
                {company.name}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
