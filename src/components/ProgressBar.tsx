"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Barra de progresso de 2px no topo, em vermelho. */
export default function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduce ? scrollYProgress : progress }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-red"
    />
  );
}
