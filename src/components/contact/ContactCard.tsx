import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { LuLinkedin } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { twMerge } from "tailwind-merge";

export type ContactCardIcon = "mail" | "linkedin" | "github" | "map";

export interface ContactCardProps {
  icon: ContactCardIcon;
  featured?: boolean;
  channel: string;
  handle: string;
  description?: string;
  href?: string;
  external?: boolean;
  actions?: ReactNode;
  meta?: string;
  className?: string;
}

function renderCardIcon(icon: ContactCardIcon) {
  switch (icon) {
    case "mail":
      return <Mail aria-hidden="true" className="h-5 w-5" />;
    case "linkedin":
      return <LuLinkedin aria-hidden="true" className="h-5 w-5" />;
    case "github":
      return <SiGithub aria-hidden="true" className="h-5 w-5" />;
    case "map":
      return <MapPin aria-hidden="true" className="h-5 w-5" />;
  }
}

export function ContactCard({
  icon,
  featured = false,
  channel,
  handle,
  description,
  href,
  external = false,
  actions,
  meta,
  className,
}: ContactCardProps) {
  const isClickableCard = Boolean(href) && !actions;

  const containerClasses = twMerge(
    "group flex h-full flex-col justify-between rounded-2xl border bg-surface p-6 transition-colors",
    featured ? "border-border sm:p-7" : "border-border",
    isClickableCard &&
      "hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground",
    className
  );

  const iconWrapperClasses = twMerge(
    "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
    featured
      ? "border-accent-border bg-accent-soft text-accent"
      : "border-border bg-surface-subtle text-ink-secondary group-hover:border-border-strong group-hover:text-ink"
  );

  const content = (
    <>
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={iconWrapperClasses}>{renderCardIcon(icon)}</span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                {channel}
              </p>
              {featured ? (
                <p className="mt-0.5 text-xs font-medium text-accent">Canal principal</p>
              ) : null}
            </div>
          </div>

          {isClickableCard ? (
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
            />
          ) : null}
        </div>

        <p
          className={twMerge(
            "mt-5 break-all font-display font-semibold tracking-tight text-ink",
            featured ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
          )}
        >
          {handle}
        </p>

        {description ? (
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{description}</p>
        ) : null}
      </div>

      {actions || meta ? (
        <div className="mt-6 flex flex-col gap-3">
          {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
          {meta ? (
            <p className="border-t border-border pt-3.5 font-mono text-xs text-ink-muted">{meta}</p>
          ) : null}
        </div>
      ) : null}
    </>
  );

  if (isClickableCard && href) {
    const isDirectAnchor =
      external ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:");

    if (isDirectAnchor) {
      return (
        <a
          href={href}
          target={external || href.startsWith("http") ? "_blank" : undefined}
          rel={external || href.startsWith("http") ? "noreferrer" : undefined}
          className={containerClasses}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={containerClasses}>
        {content}
      </Link>
    );
  }

  return <article className={containerClasses}>{content}</article>;
}
