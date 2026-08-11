"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

import { ProjectImage } from "@/components/ProjectImage";
import { SectionHeading } from "@/components/SectionHeading";
import { projectImages } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { useLocale } from "@/i18n/provider";

export default function Projects() {
  const { dict } = useLocale();
  const { projects } = dict;

  return (
    <section id="projetos" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeUp}>
          <SectionHeading number="03" title={projects.heading} />
        </motion.div>

        <div className="columns-1 gap-6 md:columns-2">
          {projects.items.map((project, index) => {
            const imageSrc = projectImages[project.title];
            return (
            <motion.article
              key={project.title}
              {...fadeUp}
              transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
              className="glass group mb-6 flex break-inside-avoid flex-col overflow-hidden rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_32px_color-mix(in_srgb,var(--color-primary)_20%,transparent)]"
            >
              <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 truncate font-mono text-xs text-on-surface-variant">
                  {project.title.toLowerCase().replace(/\s+/g, "-")}.tsx
                </span>
              </div>

              {imageSrc && (
                <div className="relative aspect-video overflow-hidden border-b border-white/5">
                  <ProjectImage src={imageSrc} title={project.title} />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-on-surface transition-colors group-hover:text-primary-soft">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-on-surface-variant">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary-soft"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-4">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="text-on-surface-variant transition-colors hover:text-primary-soft"
                    >
                      <Github size={20} />
                    </a>
                  ) : (
                    <span className="text-on-surface-variant/30" aria-hidden>
                      <Github size={20} />
                    </span>
                  )}
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} Demo`}
                      className="text-on-surface-variant transition-colors hover:text-primary-soft"
                    >
                      <ExternalLink size={20} />
                    </a>
                  ) : (
                    <span className="text-on-surface-variant/30" aria-hidden>
                      <ExternalLink size={20} />
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
            );
          })}
        </div>

        <motion.div {...fadeUp} className="mt-20">
          <h3 className="mb-2 font-mono text-sm uppercase tracking-widest text-primary-soft">
            {projects.integrations.heading}
          </h3>
          <p className="mb-8 max-w-2xl text-on-surface-variant">
            {projects.integrations.intro}
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.integrations.items.map((item) => (
              <div
                key={item.name}
                className="glass flex items-center gap-4 rounded-xl p-5 transition-colors duration-300 hover:border-primary/40"
              >
                <div className="relative h-12 w-16 shrink-0">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-on-surface">{item.name}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
