import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export type SectionHeadingLevel = "h1" | "h2" | "h3";
export type SectionHeadingScale = "section" | "page" | "page-lg";

export interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: SectionHeadingLevel;
  scale?: SectionHeadingScale;
  id?: string;
  action?: ReactNode;
  className?: string;
}

const SECTION_HEADING_SCALE_CLASSES: Record<SectionHeadingScale, string> = {
  section: "text-2xl sm:text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.02em]",
  page: "text-3xl sm:text-4xl font-semibold leading-[1.12] tracking-[-0.025em]",
  "page-lg": "text-4xl sm:text-[2.75rem] font-semibold leading-[1.08] tracking-[-0.03em]",
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  as: Heading = "h2",
  scale = "section",
  id,
  action,
  className,
}: SectionHeadingProps) {
  const hasMeta = Boolean(index || eyebrow);

  return (
    <div
      className={twMerge(
        "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="space-y-2">
        {hasMeta ? (
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
            {index ? <span className="font-medium text-accent">{index}</span> : null}
            {index && eyebrow ? <span aria-hidden="true">·</span> : null}
            {eyebrow ? <span>{eyebrow}</span> : null}
          </p>
        ) : null}
        <Heading
          id={id}
          className={twMerge(
            "font-display tracking-tight text-ink",
            SECTION_HEADING_SCALE_CLASSES[scale]
          )}
        >
          {title}
        </Heading>
        {subtitle ? (
          <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
