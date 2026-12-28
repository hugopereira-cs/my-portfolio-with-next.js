import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import { HeroSection } from "@/components/ui/HeroSection";
import { PageContainer } from "@/components/ui/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechTag } from "@/components/ui/TechTag";
import { getProfile, getProjects, getSkillGroups } from "@/lib/data";

export default function Home() {
  const profile = getProfile();
  const featuredProjects = getProjects({ featured: true }).slice(0, 3);
  const skillGroups = getSkillGroups();

  return (
    <PageContainer className="flex flex-col gap-16 py-8 sm:gap-24 sm:py-12">
      <HeroSection profile={profile} />

      {/* 01 · Projetos em destaque */}
      <section aria-labelledby="featured-projects-heading" className="flex flex-col gap-8">
        <SectionHeading
          id="featured-projects-heading"
          index="01"
          eyebrow="Projetos em destaque"
          title="Projetos selecionados"
          subtitle="Aplicações que representam meu trabalho recente em front-end, back-end e arquitetura web."
          action={
            <Button
              href="/projects"
              tone="ghost"
              size="sm"
              className="px-0 hover:bg-transparent hover:text-accent"
            >
              <span>Ver todos os projetos</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={String(idx + 1).padStart(2, "0")}
              showFeatures={false}
              loadImageEagerly={idx === 0}
            />
          ))}
        </div>
      </section>

      {/* 02 · Stack principal */}
      <section aria-labelledby="stack-heading" className="flex flex-col gap-8">
        <SectionHeading
          id="stack-heading"
          index="02"
          eyebrow="Stack principal"
          title="Tecnologias do dia a dia"
          subtitle="Base técnica utilizada para desenvolver interfaces responsivas, APIs e bancos de dados."
          action={
            <Button
              href="/about"
              tone="ghost"
              size="sm"
              className="px-0 hover:bg-transparent hover:text-accent"
            >
              <span>Sobre e formação</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-5"
            >
              <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                {group.label}
              </h3>
              <ul aria-label={`Tecnologias de ${group.label}`} className="flex flex-wrap gap-2">
                {group.technologies.map((technology) => (
                  <li key={technology.slug}>
                    <TechTag slug={technology.slug} label={technology.name} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 03 · Vamos conversar */}
      <section aria-labelledby="contact-cta-heading">
        <div className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
              <span className="font-medium text-accent">03</span>
              <span aria-hidden="true">·</span>
              <span>Vamos conversar</span>
            </p>
            <h2
              id="contact-cta-heading"
              className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[1.75rem]"
            >
              {profile.availabilityDetail.headline}
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              {profile.availabilityDetail.description}
            </p>
            <p className="font-mono text-xs text-ink-muted">
              {profile.location} · {profile.availabilityDetail.timezone}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <Button href="/contact" tone="accent" className="w-full sm:w-auto">
              <span>Entrar em contato</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/about" tone="outline" className="w-full sm:w-auto">
              Conhecer trajetória
            </Button>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
