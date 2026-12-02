"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";

import { gsap } from "@/lib/gsap";
import { scrollToId } from "@/lib/scroll";
import { whatsappUrl } from "@/lib/data";
import { useLocale } from "@/i18n/provider";

export default function Hero() {
  const { dict } = useLocale();
  const { hero } = dict;
  const rootRef = useRef<HTMLElement>(null);
  const [portraitAttempt, setPortraitAttempt] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const whatsappHref = whatsappUrl(dict.contact.whatsappMessage);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        /* o GSAP assume a entrada antes da primeira pintura */
        document.documentElement.classList.remove("m-enter");

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          onComplete: () =>
            document.documentElement.classList.add("m-enter-done"),
        });

        timeline
          .from(".hero__wordmark", {
            clipPath: "inset(0 100% 0 0)",
            duration: 0.9,
          })
          .from(
            ".hero__portrait",
            { scale: 1.06, opacity: 0, duration: 1 },
            0.1,
          )
          .from(
            ".hero__word",
            { yPercent: 110, duration: 0.7, stagger: 0.09 },
            0.15,
          )
          .from(
            [".hero__greet", ".hero__role"],
            { y: 16, opacity: 0, duration: 0.5, stagger: 0.06 },
            "-=0.45",
          )
          .from(
            [".hero__intro", ".hero__actions", ".hero__avail"],
            { y: 12, opacity: 0, duration: 0.5, stagger: 0.06 },
            "-=0.3",
          );
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      id="home"
      ref={rootRef}
      className="relative flex min-h-[calc(100svh-var(--nav))] flex-col justify-end overflow-hidden"
    >
      {/* Palavra gigante atrás de tudo */}
      <span
        aria-hidden
        style={{ "--wm": `"${hero.wordmark}"` } as React.CSSProperties}
        className="hero__wordmark display pointer-events-none absolute left-1/2 top-[14%] -translate-x-1/2 select-none whitespace-nowrap text-[22vw] leading-none text-[#4a0a10]"
      />

      {/* Retrato recortado: sem fundo, sobre a palavra e o preto */}
      <div className="hero__portrait pointer-events-none absolute right-0 top-0 w-[160px] max-[359px]:w-[120px] lg:h-full lg:w-[46%]">
        <span aria-hidden className="hero__portrait-glow" />
        <div className="hero__portrait-mask relative aspect-[585/803] lg:aspect-auto lg:h-full">
          {portraitFailed ? (
            <div className="flex h-full items-end justify-center pb-8">
              <span className="display text-6xl text-fg/80">GC</span>
            </div>
          ) : (
            <Image
              key={portraitAttempt}
              src={
                portraitAttempt === 0
                  ? "/images/gabriel-cutout.webp"
                  : "/images/gabriel-cutout.webp?retry=1"
              }
              alt="Gabriel Costa"
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 160px"
              className="object-contain object-bottom"
              onError={() => {
                if (portraitAttempt === 0) setPortraitAttempt(1);
                else setPortraitFailed(true);
              }}
            />
          )}
        </div>
      </div>

      <div className="wrap relative pb-10 pt-10 md:pt-20 md:pb-14">
        <div className="max-w-[640px]">
          <p className="hero__greet script text-[clamp(1.75rem,3vw,2.5rem)] leading-none text-red">
            {hero.greet}
          </p>

          <h1
            className="mt-3"
            aria-label={`${hero.firstName} ${hero.lastName}`}
          >
            <span className="word-mask">
              <span className="hero__word display block text-[clamp(3.4rem,8vw,7.5rem)] text-fg">
                {hero.firstName}
              </span>
            </span>
            <span className="word-mask">
              <span className="hero__word display block text-[clamp(3.4rem,8vw,7.5rem)] text-fg">
                {hero.lastName}
              </span>
            </span>
          </h1>

          <p className="hero__role mt-4 text-[13px] font-semibold uppercase tracking-[0.22em] text-red-text">
            {hero.role}
          </p>

          <p className="hero__intro lead mt-5">{hero.intro}</p>

          <div className="hero__actions mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--red"
            >
              {hero.cta}
              <ArrowUpRight size={18} aria-hidden />
            </a>
            <a
              href="#projetos"
              onClick={(event) => {
                event.preventDefault();
                scrollToId("projetos");
              }}
              className="btn btn--outline"
            >
              {hero.secondary}
            </a>
          </div>

          <p className="hero__avail mt-7 flex items-center gap-2.5">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-red" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg">
              {hero.available}
            </span>
          </p>
        </div>
      </div>

    </section>
  );
}
