import { socials } from "@/lib/data";
import type { Dictionary } from "@/i18n";

export default function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
        <a
          href={socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-sm font-medium text-on-surface transition-colors hover:text-primary-soft"
        >
          <span className="text-secondary-soft">&lt;</span>
          gabriel<span className="text-primary">.</span>costa
          <span className="text-secondary-soft"> /&gt;</span>
        </a>
        <p className="text-sm text-on-surface-variant">
          © {year} {dict.footer.credit}. {dict.footer.tagline}
        </p>
      </div>
    </footer>
  );
}
