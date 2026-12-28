import { twMerge } from "tailwind-merge";
import { TechIcon } from "@/components/ui/TechIcon";

export type TechTagTone = "neutral" | "accent" | "surface";

export interface TechTagProps {
  label: string;
  slug?: string;
  tone?: TechTagTone;
  className?: string;
}

const TECH_TAG_TONE_CLASSES: Record<TechTagTone, string> = {
  neutral: "border-border bg-surface-subtle text-ink-secondary",
  accent: "border-accent-border bg-accent-soft text-accent",
  surface: "border-border bg-surface text-ink-secondary",
};

export function TechTag({ label, slug, tone = "neutral", className }: TechTagProps) {
  return (
    <span
      className={twMerge(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-xs leading-5",
        TECH_TAG_TONE_CLASSES[tone],
        className
      )}
    >
      {slug ? <TechIcon slug={slug} className="h-3.5 w-3.5 shrink-0 text-accent" /> : null}
      <span>{label}</span>
    </span>
  );
}
