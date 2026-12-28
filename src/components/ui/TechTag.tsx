import { twMerge } from "tailwind-merge";

export type TechTagTone = "neutral" | "accent" | "surface";

export interface TechTagProps {
  label: string;
  tone?: TechTagTone;
  className?: string;
}

const TECH_TAG_TONE_CLASSES: Record<TechTagTone, string> = {
  neutral: "border-border bg-surface-subtle text-ink-secondary",
  accent: "border-accent-border bg-accent-soft text-accent",
  surface: "border-border bg-surface text-ink-secondary",
};

export function TechTag({ label, tone = "neutral", className }: TechTagProps) {
  return (
    <span
      className={twMerge(
        "inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs leading-5",
        TECH_TAG_TONE_CLASSES[tone],
        className
      )}
    >
      {label}
    </span>
  );
}
