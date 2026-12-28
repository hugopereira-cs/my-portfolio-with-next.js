import { ArrowRight, Briefcase, GraduationCap, MapPin, User } from "lucide-react";
import Image from "next/image";
import { CourseRow } from "@/components/about/CourseRow";
import { SkillItem } from "@/components/about/SkillItem";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/ui/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getProfile, getSkillGroups, getTotalCourseHours } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Sobre",
  description:
    "Trajetória em Ciência da Computação, stack técnica completa por categoria, formação acadêmica, cursos complementares, idiomas e objetivo profissional.",
  path: "/about",
});

const DEGREE_STATUS_LABELS: Record<string, string> = {
  in_progress: "Em andamento",
  completed: "Concluído",
};

export default function AboutPage() {
  const profile = getProfile();
  const skillGroups = getSkillGroups();
  const totalCourseHours = getTotalCourseHours(profile.education.courses);
  const coursesCount = profile.education.courses.length;
  const coursesLabel = coursesCount === 1 ? "curso" : "cursos";

  return (
    <PageContainer className="py-10 sm:py-14">
      <header className="mb-10 sm:mb-12">
        <SectionHeading
          scale="page"
          eyebrow="Sobre"
          as="h1"
          title="Sobre mim"
          subtitle="Trajetória, stack técnica, formação e próximo passo."
        />
      </header>

      <section
        aria-label="Apresentação pessoal"
        className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
          <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl border border-border bg-surface-subtle sm:h-48 sm:w-48">
            <Image
              src={profile.photos.about}
              alt={`Foto de perfil de ${profile.name}`}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 160px, 192px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-4">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 border-b border-border pb-4 font-mono text-xs text-ink-secondary">
              <li className="inline-flex items-center gap-1.5">
                <User aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                <span>
                  {profile.name}, {profile.age} anos
                </span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                <span>{profile.location}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Briefcase aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                <span>{profile.availabilityDetail.workModesSummary}</span>
              </li>
            </ul>

            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base sm:leading-[1.75]">
              {profile.about}
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="stack-heading" className="mt-14 sm:mt-16">
        <SectionHeading
          id="stack-heading"
          eyebrow="Competências"
          title="Stack técnica"
          className="mb-8"
        />

        <div className="space-y-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  {group.label}
                </h3>
                <span className="font-mono text-xs tabular-nums text-ink-muted">
                  {String(group.technologies.length).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                {group.technologies.map((technology) => (
                  <SkillItem key={technology.slug} technology={technology} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="education-heading" className="mt-14 sm:mt-16">
        <SectionHeading
          id="education-heading"
          eyebrow="Educação"
          title="Formação & Cursos"
          className="mb-8"
        />

        <div className="space-y-6">
          <div className="grid gap-4">
            {profile.education.degrees.map((degree) => {
              const statusLabel = DEGREE_STATUS_LABELS[degree.status] ?? degree.status;
              const period = degree.expectedEndYear
                ? `${degree.startYear}–${degree.expectedEndYear}`
                : `${degree.startYear}–Atual`;

              return (
                <article
                  key={`${degree.institution}-${degree.course}`}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent">
                      <GraduationCap aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                        Graduação
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                        {degree.course}
                      </h3>
                      <p className="mt-0.5 text-sm text-ink-secondary">{degree.institution}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end sm:gap-1.5">
                    <span className="inline-flex items-center rounded-full border border-status-border bg-status-soft px-2.5 py-0.5 font-mono text-xs font-medium text-status">
                      {statusLabel}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-ink-muted">{period}</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-subtle/50 px-5 py-3.5 sm:px-6">
              <h3 className="text-sm font-medium text-ink">Cursos complementares</h3>
              <p className="font-mono text-xs tabular-nums text-ink-muted">
                {coursesCount} {coursesLabel} · {totalCourseHours}h
              </p>
            </div>

            <ol className="divide-y divide-border">
              {profile.education.courses.map((course, index) => (
                <CourseRow
                  key={`${course.platform}-${course.name}`}
                  index={index + 1}
                  course={course}
                />
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="languages-next-heading" className="mt-14 sm:mt-16">
        <SectionHeading
          id="languages-next-heading"
          eyebrow="Perfil"
          title="Idiomas & Próximo passo"
          className="mb-8"
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className="space-y-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
              Idiomas
            </h3>
            <ul className="space-y-2.5">
              {profile.languages.map((language) => (
                <li
                  key={language.code}
                  className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface px-4 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-surface-subtle font-mono text-xs uppercase text-ink-muted">
                      {language.code}
                    </span>
                    <span className="text-sm font-medium text-ink">{language.name}</span>
                  </div>
                  <span className="font-mono text-xs text-ink-secondary">
                    {language.levelLabel}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            {profile.experience.length > 0 ? (
              <>
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  Experiência profissional
                </h3>
                <ul className="space-y-3">
                  {profile.experience.map((item) => (
                    <li
                      key={`${item.company}-${item.role}-${item.start}`}
                      className="rounded-2xl border border-border bg-surface p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-lg font-semibold text-ink">{item.role}</h4>
                        <span className="font-mono text-xs tabular-nums text-ink-muted">
                          {item.start} – {item.end ?? "Atual"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-ink-secondary">
                        {item.company}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  Objetivo atual
                </h3>
                <article className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-surface p-6">
                  <div className="space-y-3">
                    <StatusBadge label={profile.availability} />
                    <h4 className="font-display text-xl font-semibold tracking-tight text-ink">
                      {profile.nextStep.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink-secondary sm:text-[0.9375rem]">
                      {profile.nextStep.description}
                    </p>
                  </div>

                  <div>
                    <Button href="/contact" tone="accent" size="md">
                      <span>Entrar em contato</span>
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Button>
                  </div>
                </article>
              </>
            )}
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
