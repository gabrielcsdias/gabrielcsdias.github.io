import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white hover:bg-primary/90 hover:shadow-[0_0_24px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]",
        cta: "bg-secondary text-white hover:bg-secondary/90 hover:shadow-[0_0_24px_color-mix(in_srgb,var(--color-secondary)_40%,transparent)]",
        ghost:
          "border border-primary/50 text-primary hover:bg-primary/10 hover:border-primary",
        outline:
          "border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary",
      },
      size: {
        default: "h-11 px-6 text-sm",
        sm: "h-9 px-4 text-sm",
        lg: "h-12 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    href?: string;
    className?: string;
  };

export function Button({
  variant,
  size,
  className,
  href,
  children,
  ...props
}: ButtonProps) {
  if (href) {
    return (
      <a href={href} className={cn(buttonVariants({ variant, size }), className)}>
        {children}
      </a>
    );
  }
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
