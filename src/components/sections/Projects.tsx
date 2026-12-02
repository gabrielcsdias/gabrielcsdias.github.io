"use client";

import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";

import { projectImages, whatsappUrl } from "@/lib/data";
import { useLocale } from "@/i18n/provider";

export default function Projects() {
  const { dict } = useLocale();
  const { projects, contact } = dict;
  const whatsappHref = whatsappUrl(contact.whatsappMessage);

  return (
    <section id="projetos" className="section">
      <div className="wrap">
        <div data-reveal>
          <p className="label label--red">Projetos</p>
          <h2 className="display mt-4 text-[clamp(2.25rem,5.5vw,4.5rem)] text-fg">
            {projects.heading}
          </h2>
          <p className="lead mt-4">{projects.intro}</p>
        </div>

        <div
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          data-reveal-group
        >
          {projects.items.map((project, index) => {
            const imageSrc = projectImages[project.title];
            const primaryLink = project.demo || project.github;

            return (
              <article key={project.title} className="card" data-reveal-item>
                <div className="card__frame">
                  {imageSrc ? (
                    primaryLink ? (
                      <a
                        href={primaryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={project.title}
                        className="block h-full"
                      >
                        <Image
                          src={imageSrc}
                          alt={`${project.title}. ${project.summary}`}
                          fill
                          sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </a>
                    ) : (
                      <Image
                        src={imageSrc}
                        alt={`${project.title}. ${project.summary}`}
                        fill
                        sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    )
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
                      <span className="display text-[1.75rem] text-fg">
                        {project.title}
                      </span>
                      <span aria-hidden className="block h-px w-16 bg-red" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="display text-[1.25rem] leading-none text-red-text">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex items-center gap-2">
                      {project.concept && (
                        <span className="rounded-sm bg-purple px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                          {projects.labels.concept}
                        </span>
                      )}
                      <ArrowUpRight
                        className="card__arrow text-muted"
                        size={18}
                        aria-hidden
                      />
                    </span>
                  </div>

                  <h3 className="card__title display text-[1.6rem] leading-[1.05]">
                    {primaryLink ? (
                      <a
                        href={primaryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-200 hover:text-red-text"
                      >
                        {project.title}
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>

                  <p
                    className={
                      project.concept
                        ? "text-[11px] font-semibold uppercase tracking-[0.14em] text-red-text"
                        : "text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                    }
                  >
                    {project.tag}
                  </p>

                  <p className="text-[15px] leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <details className="study mt-auto">
                    <summary>{projects.labels.study}</summary>
                    <div className="study__body">
                      <div>
                        <p className="label">{projects.labels.problem}</p>
                        <p className="mt-1 text-[15px] leading-relaxed text-fg">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <p className="label">{projects.labels.did}</p>
                        <p className="mt-1 text-[15px] leading-relaxed text-fg">
                          {project.did}
                        </p>
                      </div>
                      <div>
                        <p className="label">{projects.labels.stack}</p>
                        <p className="mt-1 text-[13px] leading-relaxed text-muted">
                          {project.tech.join(", ")}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--outline min-h-11 px-4 py-0 text-[12px]"
                          >
                            {projects.labels.demo}
                            <ArrowUpRight size={14} aria-hidden />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--outline min-h-11 px-4 py-0 text-[12px]"
                          >
                            <Github size={14} aria-hidden />
                            {projects.labels.code}
                          </a>
                        )}
                      </div>
                    </div>
                  </details>
                </div>
              </article>
            );
          })}

          <article
            className="flex flex-col justify-between gap-6 bg-red-deep p-7"
            data-reveal-item
          >
            <div>
              <p className="label text-fg/80">{projects.cta.label}</p>
              <p className="display mt-5 text-[clamp(1.6rem,2.4vw,2.25rem)] leading-[1.05] text-fg">
                {projects.cta.title}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-fg/85">
                {projects.cta.text}
              </p>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--on-red w-full"
            >
              {projects.cta.button}
              <ArrowUpRight size={18} aria-hidden />
            </a>
          </article>
        </div>

        <p
          data-reveal
          className="mt-6 max-w-[76ch] border-t border-rule pt-5 text-[13px] leading-relaxed text-muted"
        >
          {projects.note}
        </p>
      </div>
    </section>
  );
}
