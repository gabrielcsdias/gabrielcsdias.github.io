"use client";

import { useLocale } from "@/i18n/provider";

export default function Services() {
  const { dict } = useLocale();
  const { services } = dict;

  return (
    <section id="servicos" className="section">
      <div className="wrap">
        <div data-reveal>
          <span aria-hidden className="block h-[3px] w-10 bg-red" />
          <h2 className="display mt-5 text-[clamp(1.9rem,3vw,2.75rem)] text-fg">
            {services.heading}
          </h2>
        </div>

        <ul className="mt-8 border-t border-rule" data-reveal-group>
          {services.items.map((item) => (
            <li
              key={item.title}
              className="grid gap-x-10 gap-y-2 border-b border-rule py-5 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)]"
              data-reveal-item
            >
              <h3 className="display text-[1.35rem] leading-tight text-fg">
                {item.title}
              </h3>
              <p className="max-w-[62ch] text-[16px] leading-relaxed text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
