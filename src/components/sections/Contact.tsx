"use client";

import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";

import { socials, whatsappUrl } from "@/lib/data";
import { useLocale } from "@/i18n/provider";

export default function Contact() {
  const { dict } = useLocale();
  const { contact } = dict;
  const whatsappHref = whatsappUrl(contact.whatsappMessage);

  const channels = [
    {
      key: contact.channels.whatsapp,
      href: whatsappHref,
      external: true,
      Icon: MessageCircle,
    },
    { key: contact.channels.email, href: socials.email, external: false, Icon: Mail },
    {
      key: contact.channels.linkedin,
      href: socials.linkedin,
      external: true,
      Icon: Linkedin,
    },
    {
      key: contact.channels.github,
      href: socials.github,
      external: true,
      Icon: Github,
    },
  ];

  return (
    <section id="contato" className="section">
      <div className="wrap">
        <div data-reveal>
          <span aria-hidden className="block h-[3px] w-10 bg-red" />
          <h2 className="display mt-5 text-[clamp(2.5rem,7vw,6rem)] text-fg">
            {contact.heading}
            <span className="text-red">.</span>
          </h2>
          <p className="lead mt-5">{contact.lead}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-10">
          <ul className="min-w-0 border-t border-rule" data-reveal-group>
            {channels.map(({ key, href, external, Icon }) => (
              <li key={key.label} className="border-b border-rule" data-reveal-item>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="flex min-h-16 items-center gap-4 py-3 transition-colors duration-150 hover:text-red-text"
                >
                  <Icon size={20} className="shrink-0 text-red" aria-hidden />
                  <span className="label w-24 shrink-0">{key.label}</span>
                  <span className="min-w-0 flex-1 truncate text-[15px] text-fg">
                    {key.value}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>

          <aside
            data-reveal
            className="flex min-w-0 flex-col justify-between gap-6 bg-red-deep p-7"
          >
            <div>
              <p className="label flex items-center gap-2 text-fg/85">
                <span aria-hidden className="size-2 rounded-full bg-fg" />
                {contact.available}
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--on-red mt-5 w-full"
              >
                {contact.whatsapp}
                <ArrowUpRight size={18} aria-hidden />
              </a>
            </div>

            <div className="space-y-2">
              <p className="text-[14px] leading-relaxed text-fg/90">
                {contact.note}
              </p>
              <Link
                href="/privacidade"
                className="u-link inline-flex text-[14px] text-fg/85"
              >
                {contact.privacyLink}
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
