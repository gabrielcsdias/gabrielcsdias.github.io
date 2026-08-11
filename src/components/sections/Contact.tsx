"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { socials } from "@/lib/data";
import { fadeUp } from "@/lib/motion";
import { useLocale } from "@/i18n/provider";

export default function Contact() {
  const { dict } = useLocale();
  const { contact } = dict;

  const channels = [
    {
      label: contact.links.email,
      value: contact.email,
      href: socials.email,
      Icon: Mail,
    },
    {
      label: contact.links.phone,
      value: contact.phone,
      href: socials.phone,
      Icon: Phone,
    },
    {
      label: contact.links.linkedin,
      value: "gabrielcsdias",
      href: socials.linkedin,
      Icon: Linkedin,
    },
    {
      label: contact.links.github,
      value: "gabrielcsdias",
      href: socials.github,
      Icon: Github,
    },
  ];

  return (
    <section id="contato" className="px-6 py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div {...fadeUp} className="w-full">
          <SectionHeading number="04" title={contact.heading} className="justify-center [&>span]:hidden" />
          <p className="mx-auto -mt-6 mb-12 max-w-xl text-lg text-on-surface-variant">
            {contact.intro}
          </p>
        </motion.div>

        <motion.div {...fadeUp} className="w-full">
          <Button href={socials.email} variant="cta" size="lg" className="mb-14 px-10">
            <Mail size={18} />
            {contact.cta}
          </Button>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {channels.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") || href.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="glass group flex flex-col items-center gap-3 rounded-xl p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_24px_color-mix(in_srgb,var(--color-primary)_15%,transparent)]"
            >
              <Icon className="size-6 text-primary transition-transform duration-300 group-hover:-translate-y-1" />
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-on-surface-variant">
                  {label}
                </p>
                <p className="mt-1 text-sm font-medium text-on-surface group-hover:text-primary-soft">
                  {value}
                </p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
