"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { fadeUp } from "@/lib/motion";
import { useLocale } from "@/i18n/provider";

export default function Experience() {
  const { dict } = useLocale();
  const { experience } = dict;

  return (
    <section id="experiencia" className="px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div {...fadeUp}>
          <SectionHeading number="02" title={experience.heading} />
        </motion.div>

        <div className="relative space-y-10 border-l border-outline-variant/40 pl-8 md:pl-12">
          {experience.roles.map((role, index) => (
            <motion.article
              key={role.company}
              {...fadeUp}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="relative"
            >
              <span
                aria-hidden
                className="absolute -left-8 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border border-primary/40 bg-background text-primary md:-left-12"
              >
                <Briefcase size={14} />
              </span>

              <div className="glass rounded-xl p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-on-surface">
                    {role.role}
                  </h3>
                  <span className="font-mono text-xs text-secondary-soft">
                    {role.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-sm text-primary-soft">
                  {role.company}
                </p>
                <p className="mt-4 leading-relaxed text-on-surface-variant">
                  {role.description}
                </p>
                {role.tech.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {role.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs text-primary-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
