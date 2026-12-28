import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

export type ButtonTone = "accent" | "invert" | "outline" | "ghost";
export type ButtonSize = "md" | "sm";

export interface ButtonStyleOptions {
  tone?: ButtonTone;
  size?: ButtonSize;
  full?: boolean;
  className?: string;
}

const BUTTON_BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors cursor-pointer select-none whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0";

const BUTTON_TONE_CLASSES: Record<ButtonTone, string> = {
  accent: "bg-accent text-accent-ink hover:bg-accent-hover",
  invert: "bg-surface-invert text-ink-invert hover:opacity-90",
  outline:
    "border border-border bg-surface text-ink hover:border-border-strong hover:bg-surface-subtle",
  ghost: "bg-transparent text-ink-secondary hover:bg-surface-subtle hover:text-ink",
};

const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "h-10 px-4 text-sm",
  sm: "h-9 px-3 text-xs",
};

export function buttonClasses({
  tone = "accent",
  size = "md",
  full = false,
  className,
}: ButtonStyleOptions = {}): string {
  return twMerge(
    BUTTON_BASE_CLASSES,
    BUTTON_TONE_CLASSES[tone],
    BUTTON_SIZE_CLASSES[size],
    full && "w-full",
    className
  );
}

export type ButtonAsButtonProps = ButtonStyleOptions &
  Omit<ComponentPropsWithoutRef<"button">, "className"> & {
    href?: undefined;
    external?: never;
  };

export type ButtonAsLinkProps = ButtonStyleOptions &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "href"> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button(props: ButtonProps) {
  if (typeof props.href === "string") {
    const {
      href,
      external = false,
      tone,
      size,
      full,
      className,
      target,
      rel,
      children,
      ...anchorProps
    } = props;

    const classes = buttonClasses({ tone, size, full, className });
    const isDirectAnchor =
      external ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("http://") ||
      href.startsWith("https://");

    if (isDirectAnchor) {
      return (
        <a
          href={href}
          target={target ?? "_blank"}
          rel={rel ?? "noreferrer"}
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} target={target} rel={rel} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { tone, size, full, className, type = "button", children, ...buttonProps } = props;

  return (
    <button type={type} className={buttonClasses({ tone, size, full, className })} {...buttonProps}>
      {children}
    </button>
  );
}
