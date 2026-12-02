"use client";

import { useLocale } from "@/i18n/provider";

export default function Faq() {
  const { dict } = useLocale();
  const { faq } = dict;

  return (
    <section id="faq" className="section">
      <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
        <div data-reveal>
          <span aria-hidden className="block h-[3px] w-10 bg-red" />
          <h2 className="display mt-5 text-[clamp(1.9rem,3vw,2.75rem)] text-fg">
            {faq.heading}
          </h2>
        </div>

        <div data-reveal-group>
          {faq.items.map((item) => (
            <details key={item.question} className="faq-row" data-reveal-item>
              <summary>{item.question}</summary>
              <p className="max-w-[62ch] pb-5 pr-8 text-[15px] leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
