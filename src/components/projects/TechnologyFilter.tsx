"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";
import type { Technology } from "@/types";

export type TechnologyFilterProps = {
  technologies: Technology[];
  selectedTech: string;
  projectCounts?: Record<string, number>;
  totalProjects?: number;
};

const CHIP_BASE_CLASSES =
  "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground";

const CHIP_ACTIVE_CLASSES = "border-accent bg-accent text-accent-ink";

const CHIP_INACTIVE_CLASSES =
  "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink";

export function TechnologyFilter({
  technologies,
  selectedTech,
  projectCounts,
  totalProjects,
}: TechnologyFilterProps) {
  const router = useRouter();

  const visibleTechnologies = projectCounts
    ? technologies.filter((technology) => (projectCounts[technology.slug] ?? 0) > 0)
    : technologies;

  const clearFilter = () => {
    router.push("/projects", { scroll: false });
  };

  const selectTechnology = (slug: string) => {
    if (selectedTech === slug) {
      clearFilter();
      return;
    }

    router.push(`/projects?tech=${encodeURIComponent(slug)}`, { scroll: false });
  };

  const isAllActive = selectedTech === "";

  return (
    <section aria-label="Filtrar projetos por tecnologia" className="mb-6 space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
          Filtrar por tecnologia
        </p>
        {selectedTech ? (
          <button
            type="button"
            onClick={clearFilter}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Limpar filtro
          </button>
        ) : null}
      </div>

      <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        <button
          type="button"
          aria-pressed={isAllActive}
          onClick={clearFilter}
          className={twMerge(
            CHIP_BASE_CLASSES,
            isAllActive ? CHIP_ACTIVE_CLASSES : CHIP_INACTIVE_CLASSES
          )}
        >
          <span>Todas</span>
          {totalProjects !== undefined ? (
            <span
              aria-hidden="true"
              className={twMerge(
                "font-mono text-[11px]",
                isAllActive ? "text-accent-ink/80" : "text-ink-muted"
              )}
            >
              {totalProjects}
            </span>
          ) : null}
        </button>

        {visibleTechnologies.map((technology) => {
          const isActive = selectedTech === technology.slug;
          const count = projectCounts?.[technology.slug];

          return (
            <button
              key={technology.slug}
              type="button"
              aria-pressed={isActive}
              onClick={() => selectTechnology(technology.slug)}
              className={twMerge(
                CHIP_BASE_CLASSES,
                isActive ? CHIP_ACTIVE_CLASSES : CHIP_INACTIVE_CLASSES
              )}
            >
              <span>{technology.name}</span>
              {count !== undefined ? (
                <span
                  aria-hidden="true"
                  className={twMerge(
                    "font-mono text-[11px]",
                    isActive ? "text-accent-ink/80" : "text-ink-muted"
                  )}
                >
                  {count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
