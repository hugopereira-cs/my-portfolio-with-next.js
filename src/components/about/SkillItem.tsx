import { twMerge } from "tailwind-merge";
import type { Technology } from "@/types";

const SKILL_CODES: Record<string, string> = {
  javascript: "JS",
  typescript: "TS",
  python: "PY",
  html5: "H5",
  css3: "C3",
  nextjs: "NX",
  react: "RE",
  tailwindcss: "TW",
  nodejs: "ND",
  express: "EX",
  supabase: "SB",
  mongodb: "MG",
  postgresql: "PG",
  git: "GT",
  github: "GH",
  cypress: "CY",
  vitest: "VT",
};

function getSkillCode(technology: Technology): string {
  const mappedCode = SKILL_CODES[technology.slug];

  if (mappedCode) {
    return mappedCode;
  }

  const normalizedName = technology.name.replace(/[^a-zA-Z0-9]/g, "");
  return (normalizedName || technology.slug).slice(0, 2).toUpperCase();
}

export interface SkillItemProps {
  technology: Technology;
  className?: string;
}

export function SkillItem({ technology, className }: SkillItemProps) {
  const code = getSkillCode(technology);

  return (
    <div
      className={twMerge(
        "flex items-center gap-3 rounded-xl border border-border bg-surface px-3.5 py-2.5 transition-colors hover:border-border-strong",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle font-mono text-xs font-medium tracking-tight text-accent"
      >
        {code}
      </span>
      <span className="truncate text-sm font-medium text-ink">{technology.name}</span>
    </div>
  );
}
