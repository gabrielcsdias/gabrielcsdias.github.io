"use client";

import { motion } from "framer-motion";

import { Terminal } from "@/components/Terminal";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n";

export default function Hero({ dict, locale }: { dict: Dictionary; locale: string }) {
  const { hero } = dict;

  return (
    <section
      id="home"
      className="flex min-h-screen flex-col items-center justify-center px-6 pb-24 pt-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex w-full max-w-4xl flex-col items-center text-center"
      >
        <p className="mb-5 font-mono text-sm text-primary-soft">
          <span className="text-secondary-soft">{"// "}</span>
          {hero.eyebrow}
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
          <span className="text-gradient">{hero.title}</span>
        </h1>

        <p className="mt-4 text-2xl font-medium text-on-surface md:text-3xl">
          {hero.role}
        </p>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-surface-variant">
          {hero.intro}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href="#projetos" variant="primary" size="lg">
            {hero.viewProjects}
          </Button>
          <Button href="#contato" variant="cta" size="lg">
            {hero.getInTouch}
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
        className="mt-16 flex w-full justify-center"
      >
        <Terminal
          key={locale}
          title={hero.terminal.title}
          command={hero.terminal.command}
          lines={hero.terminal.lines}
          command2={hero.terminal.command2}
          output2={hero.terminal.output2}
        />
      </motion.div>
    </section>
  );
}
