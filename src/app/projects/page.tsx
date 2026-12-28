import { Suspense } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectsSkeleton } from "@/components/projects/ProjectsSkeleton";
import { TechnologyFilter } from "@/components/projects/TechnologyFilter";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/ui/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjects, getProjectTechnologyCounts, getTechnologies } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Projetos",
  description:
    "Projetos selecionados em desenvolvimento full stack, front-end e APIs, com filtro por tecnologia e links para aplicação e código-fonte.",
  path: "/projects",
});

type ProjectsPageProps = {
  searchParams: Promise<{ tech?: string | string[] }>;
};

async function ProjectsContent({ searchParams }: ProjectsPageProps) {
  const { tech } = await searchParams;
  const projects = getProjects();
  const technologies = getTechnologies();
  const projectCounts = getProjectTechnologyCounts();
  const availableTechnologies = technologies.filter(
    (technology) => (projectCounts[technology.slug] ?? 0) > 0
  );

  const selectedTech = typeof tech === "string" ? tech : "";
  const selectedTechnology = technologies.find((technology) => technology.slug === selectedTech);
  const filteredProjects = selectedTech
    ? projects.filter((project) =>
        project.technologies.some((technology) => technology.slug === selectedTech)
      )
    : projects;

  const projectCountLabel = `${filteredProjects.length} ${
    filteredProjects.length === 1 ? "projeto" : "projetos"
  }`;
  const activeFilterLabel = selectedTechnology?.name ?? selectedTech;

  return (
    <>
      <TechnologyFilter
        technologies={availableTechnologies}
        selectedTech={selectedTech}
        projectCounts={projectCounts}
        totalProjects={projects.length}
      />

      <p className="mb-6 font-mono text-xs text-ink-muted" aria-live="polite">
        {activeFilterLabel ? `${projectCountLabel} com ${activeFilterLabel}` : projectCountLabel}
      </p>

      {filteredProjects.length > 0 ? (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                index={String(project.order).padStart(2, "0")}
                loadImageEagerly={index === 0}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface px-6 py-12 text-center">
          <p className="text-sm text-ink-secondary sm:text-base">
            Nenhum projeto encontrado para essa tecnologia.
          </p>
          <Button href="/projects" tone="outline" size="sm">
            Ver todos os projetos
          </Button>
        </div>
      )}
    </>
  );
}

export default function ProjectsPage({ searchParams }: ProjectsPageProps) {
  return (
    <PageContainer className="py-10 sm:py-14">
      <header className="mb-8 border-b border-border pb-8 sm:mb-10">
        <SectionHeading
          scale="page"
          eyebrow="Projetos"
          as="h1"
          title="Projetos selecionados"
          subtitle="Aplicações full stack, front-end e APIs construídas com foco em código limpo, testes e boa experiência."
        />
      </header>
      <Suspense
        fallback={
          <div role="status" aria-busy="true" aria-label="Carregando projetos">
            <ProjectsSkeleton />
          </div>
        }
      >
        <ProjectsContent searchParams={searchParams} />
      </Suspense>
    </PageContainer>
  );
}
