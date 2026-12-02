"use client";

import { aiSkills, devSkills } from "@/lib/data";
import { useLocale } from "@/i18n/provider";

export default function About() {
  const { dict } = useLocale();
  const { about } = dict;

  return (
    <section id="sobre" className="section">
      <div className="wrap">
        <div data-reveal>
          <span aria-hidden className="block h-[3px] w-10 bg-red" />
          <h2 className="display mt-5 max-w-[20ch] text-[clamp(1.9rem,3.4vw,3rem)] text-fg">
            {about.heading}
          </h2>
        </div>

        <div
          className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8"
          data-reveal-group
        >
          <div data-reveal-item>
            <p className="label label--red">{about.labels.profile}</p>
            <div className="mt-4 space-y-4 border-t border-rule pt-4">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "text-[16px] leading-relaxed text-fg"
                      : "text-[15px] leading-relaxed text-muted"
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div data-reveal-item>
            <p className="label label--red">{about.labels.experience}</p>
            <ul className="mt-4 border-t border-rule">
              {about.experience.map((role) => (
                <li key={role.company} className="border-b border-rule py-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[15px] font-semibold text-fg">
                      {role.role}
                    </span>
                    <span className="shrink-0 text-[12px] text-muted">
                      {role.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[14px] text-red-text">{role.company}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted">
                    {role.description}
                  </p>
                </li>
              ))}
            </ul>

            <p className="label label--red mt-7">{about.labels.education}</p>
            <ul className="mt-4 border-t border-rule">
              {about.education.map((school) => (
                <li key={school.name} className="border-b border-rule py-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[15px] font-semibold text-fg">
                      {school.course}
                    </span>
                    <span className="shrink-0 text-[12px] text-muted">
                      {school.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[14px] text-red-text">
                    {school.name}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal-item>
            <p className="label label--red">{about.labels.stack}</p>
            <ul className="mt-4 flex flex-wrap gap-2 border-t border-rule pt-4">
              {devSkills.map((skill) => (
                <li
                  key={skill}
                  className="border border-rule px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-fg transition-colors duration-150 hover:border-red hover:text-red-text"
                >
                  {skill}
                </li>
              ))}
            </ul>

            <p className="label label--red mt-7">{about.labels.ai}</p>
            <ul className="mt-4 flex flex-wrap gap-2 border-t border-rule pt-4">
              {aiSkills.map((skill) => (
                <li
                  key={skill}
                  className="border border-rule px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-fg transition-colors duration-150 hover:border-red hover:text-red-text"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
