import { twMerge } from "tailwind-merge";
import { TechIcon } from "@/components/ui/TechIcon";
import type { Technology } from "@/types";

export interface SkillItemProps {
  technology: Technology;
  className?: string;
}

export function SkillItem({ technology, className }: SkillItemProps) {
  return (
    <div
      className={twMerge(
        "flex items-center gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5 transition-colors hover:border-border-strong",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent"
      >
        <TechIcon slug={technology.slug} className="h-[18px] w-[18px]" />
      </span>
      <span className="truncate text-sm font-medium text-ink">{technology.name}</span>
    </div>
  );
}
