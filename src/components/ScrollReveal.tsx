"use client";

import { useEffect } from "react";
import { useGSAP } from "@gsap/react";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToId } from "@/lib/scroll";

/**
 * Movimento de scroll (uma vez por entrada):
 * - wipe (clip-path) nos títulos com [data-reveal];
 * - stagger curto nos grupos [data-reveal-group] / [data-reveal-item].
 * Sem JS e em prefers-reduced-motion, tudo nasce visível e parado.
 */
export default function ScrollReveal() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
        if (!items.length) return;

        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: group, start: "top 82%", once: true },
        });
      });
    });
  }, []);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener("load", refresh);

    // Corrige a posição quando a página abre já com hash (ex.: vindo de
    // /privacidade): o navegador respeita o scroll-margin, mas não o
    // padding-top compensado das seções.
    const id = window.location.hash.slice(1);
    const fix = () => id && scrollToId(id, true);
    const frame = requestAnimationFrame(fix);
    window.addEventListener("load", fix);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", refresh);
      window.removeEventListener("load", fix);
      ScrollTrigger.refresh();
    };
  }, []);

  return null;
}
