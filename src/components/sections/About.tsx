"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

import { BrandIcon } from "@/components/BrandIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { skills } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { useLocale } from "@/i18n/provider";

export default function About() {
  const { dict } = useLocale();
  const { about } = dict;

  return (
    <section id="sobre" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeUp}>
          <SectionHeading number="01" title={about.heading} />
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div
            {...fadeUp}
            className="glass space-y-5 rounded-xl p-8 text-lg leading-relaxed text-on-surface-variant"
          >
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="space-y-5"
          >
            <h3 className="flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-primary-soft">
              <GraduationCap size={18} />
              {about.education.heading}
            </h3>
            {about.education.schools.map((school) => (
              <div
                key={school.name}
                className="glass rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_24px_color-mix(in_srgb,var(--color-primary)_15%,transparent)]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-lg font-semibold text-on-surface">
                    {school.name}
                  </h4>
                  <span className="font-mono text-xs text-secondary-soft">
                    {school.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-sm text-primary-soft">
                  {school.course}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">
                  {school.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="mt-20"
        >
          <h3 className="mb-6 font-mono text-sm uppercase tracking-widest text-primary-soft">
            {about.skills.heading}
          </h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className="glass flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm text-on-surface transition-colors duration-300 hover:border-primary/40"
              >
                <BrandIcon name={skill.icon} className="size-4 text-primary" />
                <span className="font-mono">{skill.name}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
