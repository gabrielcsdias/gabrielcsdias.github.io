"use client";

import { useRef } from "react";
import { Code2, FileText, MessageSquare, Palette, Rocket } from "lucide-react";
import { useGSAP } from "@gsap/react";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useLocale } from "@/i18n/provider";

const STEP_ICONS = [MessageSquare, FileText, Palette, Code2, Rocket];

export default function Process() {
  const { dict } = useLocale();
  const { process, panel } = dict;
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const list = rootRef.current?.querySelector<HTMLElement>(".steps");
        const line = list?.querySelector<HTMLElement>(".steps__line");

        if (list && line) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top center",
              scrollTrigger: {
                trigger: list,
                start: "top 78%",
                end: "bottom 68%",
                scrub: 0.35,
              },
            },
          );
        }

        const dots = gsap.utils.toArray<HTMLElement>(".step__dot");
        dots.forEach((dot) => dot.classList.add("is-armed"));
        const triggers = dots.map((dot) =>
          ScrollTrigger.create({
            trigger: dot,
            start: "top 80%",
            onEnter: () => dot.classList.add("is-on"),
            onLeaveBack: () => dot.classList.remove("is-on"),
          }),
        );

        return () => triggers.forEach((trigger) => trigger.kill());
      });
    },
    { scope: rootRef },
  );

  return (
    <section id="processo" ref={rootRef} className="section">
      <div className="wrap">
        <div data-reveal>
          <span aria-hidden className="block h-[3px] w-10 bg-red" />
          <h2 className="display mt-5 text-[clamp(1.9rem,3vw,2.75rem)] text-fg">
            {process.heading}
          </h2>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <aside
            data-reveal
            className="order-2 flex flex-col justify-between gap-6 self-start bg-red-deep p-7 lg:order-1"
          >
            <div>
              <p className="label text-fg/85">{panel.label}</p>
              <p className="display mt-5 text-[clamp(1.5rem,2.3vw,2.1rem)] leading-[1.06] text-fg">
                {panel.phrase}
              </p>
            </div>
            <p className="script text-[2.25rem] leading-none text-fg">
              {panel.sign}
            </p>
          </aside>

          <ol className="steps order-1 lg:order-2" data-reveal-group>
            <span className="steps__line" aria-hidden />
            {process.steps.map((step, index) => {
              const Icon = STEP_ICONS[index];
              return (
                <li
                  key={step.title}
                  className="relative flex gap-4 pb-6 last:pb-0"
                  data-reveal-item
                >
                  <span className="step__dot">{index + 1}</span>
                  <div className="min-w-0 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="display text-[1.1rem] text-fg">
                        {step.title}
                      </h3>
                      <Icon size={15} className="text-red-text" aria-hidden />
                    </div>
                    <p className="mt-1 text-[15px] leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
