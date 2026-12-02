import type { MouseEvent } from "react";

import { gsap } from "@/lib/gsap";

type AnchorLike = Pick<MouseEvent<HTMLAnchorElement>, "preventDefault">;

/**
 * Posição final de uma âncora.
 *
 * - `#top` → zero absoluto;
 * - `<section>` → desconta o `scroll-margin-top` **e** o `padding-top`
 *   computado, para o conteúdo da seção parar logo abaixo do cabeçalho;
 * - outros alvos (article, div) → só o `scroll-margin-top`.
 */
function targetScrollTop(id: string): number | null {
  const target = document.getElementById(id);
  if (!target) return null;

  if (id === "top") return 0;

  const styles = window.getComputedStyle(target);
  const offset = parseFloat(styles.scrollMarginTop) || 0;
  const paddingTop =
    target.tagName === "SECTION" ? parseFloat(styles.paddingTop) || 0 : 0;

  const top = target.getBoundingClientRect().top + window.scrollY;
  return Math.max(0, Math.round(top - offset + paddingTop));
}

/**
 * Rola até a âncora com tween determinístico (0,5 s) em vez do scroll suave
 * nativo. Com movimento reduzido, salto imediato. O hash entra no histórico.
 */
export function scrollToId(id: string, instant = false) {
  const targetY = targetScrollTop(id);
  if (targetY === null) return;

  const reduce =
    instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce) {
    window.scrollTo(0, targetY);
  } else {
    gsap.to(window, {
      duration: 0.5,
      ease: "power2.inOut",
      scrollTo: { y: targetY, autoKill: true },
      overwrite: true,
    });
  }

  const nextHash = id === "top" ? window.location.pathname : `#${id}`;
  if (window.location.hash !== (id === "top" ? "" : `#${id}`)) {
    window.history.pushState(null, "", nextHash);
  }
}

/** Clique em âncora da página: navega por tween e registra o hash. */
export function scrollToSection(event: AnchorLike, id: string) {
  if (!document.getElementById(id)) return;
  event.preventDefault();
  scrollToId(id);
}
