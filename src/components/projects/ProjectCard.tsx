import { ArrowUpRight, Code2 } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { TechTag } from "@/components/ui/TechTag";
import type { Project } from "@/types";

export type ProjectCardProps = {
  project: Project;
  index?: string;
  showFeatures?: boolean;
  loadImageEagerly?: boolean;
};

export function ProjectCard({
  project,
  index,
  showFeatures = true,
  loadImageEagerly = false,
}: ProjectCardProps) {
  const cardIndex = index ?? String(project.order).padStart(2, "0");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-border-strong">
      <div className="relative aspect-video border-b border-border bg-surface-subtle">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes="(max-width: 768px) 100vw, 512px"
          {...(loadImageEagerly
            ? { preload: true, fetchPriority: "high" as const }
            : { loading: "lazy" as const })}
          className="object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 rounded-md border border-border bg-surface/90 px-2 py-0.5 font-mono text-xs text-ink-muted backdrop-blur-xs"
        >
          {cardIndex}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            {project.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {project.summary}
          </p>
        </div>

        <ul
          aria-label={`Tecnologias utilizadas em ${project.title}`}
          className="flex flex-wrap gap-1.5"
        >
          {project.technologies.map((technology) => (
            <li key={technology.slug}>
              <TechTag slug={technology.slug} label={technology.name} tone="neutral" />
            </li>
          ))}
        </ul>

        {showFeatures && project.features.length > 0 ? (
          <ul className="space-y-1.5 text-sm text-ink-secondary">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex flex-wrap gap-2.5 border-t border-border pt-4">
          {project.links.live ? (
            <Button href={project.links.live} tone="accent" size="sm" external>
              Ver aplicação
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only"> de {project.title} (abre em nova aba)</span>
            </Button>
          ) : null}
          <Button href={project.links.github} tone="outline" size="sm" external>
            <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            Ver código
            <span className="sr-only"> de {project.title} no GitHub (abre em nova aba)</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
