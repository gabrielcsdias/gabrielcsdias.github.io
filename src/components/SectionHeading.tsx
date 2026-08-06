import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  number: string;
  title: string;
  className?: string;
};

export function SectionHeading({ number, title, className }: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        "mb-12 flex items-center gap-4 text-3xl font-semibold tracking-tight md:text-4xl",
        className,
      )}
    >
      <span className="font-mono text-sm text-secondary-soft">{number}.</span>
      <span className="text-on-surface">{title}</span>
      <span aria-hidden className="hidden h-px flex-1 bg-outline-variant/50 sm:block" />
    </h2>
  );
}
