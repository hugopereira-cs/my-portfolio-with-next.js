import profileData from "@/data/profile.json";
import projectsData from "@/data/projects.json";
import technologiesData from "@/data/technologies.json";
import type {
  Course,
  Portfolio,
  Profile,
  Project,
  TechCategory,
  TechCategoryGroup,
  Technology,
} from "@/types";

const TECH_CATEGORY_ORDER: readonly TechCategory[] = [
  "language",
  "frontend",
  "backend",
  "database",
  "tools",
];

const TECH_CATEGORY_LABELS: Record<TechCategory, string> = {
  language: "Linguagens",
  frontend: "Front-end",
  backend: "Back-end",
  database: "Bancos de dados",
  tools: "Ferramentas",
};

const TECH_CATEGORIES = new Set<string>(TECH_CATEGORY_ORDER);

function isTechCategory(category: string): category is TechCategory {
  return TECH_CATEGORIES.has(category);
}

const TECHNOLOGIES: Technology[] = technologiesData.map((technology) => {
  if (!isTechCategory(technology.category)) {
    throw new Error(
      `Categoria desconhecida "${technology.category}" para a tecnologia "${technology.slug}".`
    );
  }

  return {
    ...technology,
    category: technology.category,
  };
});

const TECHNOLOGIES_BY_SLUG = new Map(
  TECHNOLOGIES.map((technology) => [technology.slug, technology])
);

export function getProfile(): Profile {
  return profileData;
}

export function getTechnologies(params?: { skills?: boolean; featured?: boolean }): Technology[] {
  if (params?.skills === undefined && params?.featured === undefined) {
    return TECHNOLOGIES;
  }

  return TECHNOLOGIES.filter(
    (technology) =>
      (params?.skills === undefined || technology.showInSkills === params.skills) &&
      (params?.featured === undefined || Boolean(technology.featured) === params.featured)
  );
}

export function getProjects(params?: { featured?: boolean }): Project[] {
  return projectsData
    .filter((project) => params?.featured === undefined || project.featured === params.featured)
    .map((project) => ({
      ...project,
      technologies: project.technologies.map((technologySlug) => {
        const technology = TECHNOLOGIES_BY_SLUG.get(technologySlug);

        if (!technology) {
          throw new Error(
            `Projeto "${project.slug}" referencia a tecnologia desconhecida "${technologySlug}".`
          );
        }

        return technology;
      }),
    }))
    .sort((projectA, projectB) => projectA.order - projectB.order);
}

export function getPortfolio(): Portfolio {
  return {
    profile: getProfile(),
    projects: getProjects(),
    technologies: getTechnologies(),
  };
}

export function getSkillGroups(): TechCategoryGroup[] {
  const skills = getTechnologies({ skills: true });

  return TECH_CATEGORY_ORDER.map((category) => ({
    category,
    label: TECH_CATEGORY_LABELS[category],
    technologies: skills.filter((technology) => technology.category === category),
  })).filter((group) => group.technologies.length > 0);
}

export function getProjectTechnologyCounts(): Record<string, number> {
  const counts: Record<string, number> = {};

  for (const project of getProjects()) {
    const uniqueSlugs = new Set(project.technologies.map((technology) => technology.slug));

    for (const slug of uniqueSlugs) {
      counts[slug] = (counts[slug] ?? 0) + 1;
    }
  }

  return counts;
}

export function getTotalCourseHours(courses: Course[]): number {
  return courses.reduce((total, course) => total + course.hours, 0);
}
