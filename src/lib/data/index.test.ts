import { describe, expect, it } from "vitest";
import {
  getPortfolio,
  getProfile,
  getProjects,
  getProjectTechnologyCounts,
  getSkillGroups,
  getTechnologies,
  getTotalCourseHours,
} from "@/lib/data";

describe("getProfile", () => {
  it("returns the local profile with its main sections", () => {
    const profile = getProfile();

    expect(profile.name).toBeTruthy();
    expect(profile.role).toBeTruthy();
    expect(profile.photos.hero).toBeTruthy();
    expect(profile.photos.about).toBeTruthy();
    expect(profile.photos.banner).toBe("/images/banner.png");
    expect(profile.languages.length).toBeGreaterThan(0);
    expect(profile.contacts.length).toBeGreaterThan(0);
  });

  it("includes structured availabilityDetail, nextStep, and contact descriptions", () => {
    const profile = getProfile();

    expect(profile.availabilityDetail.headline).toBeTruthy();
    expect(profile.availabilityDetail.workModesSummary).toBeTruthy();
    expect(profile.availabilityDetail.description).toBeTruthy();
    expect(profile.availabilityDetail.timezone).toBeTruthy();

    expect(profile.nextStep.title).toBeTruthy();
    expect(profile.nextStep.description).toBeTruthy();

    for (const contact of profile.contacts) {
      expect(contact.description).toBeTruthy();
    }
  });
});

describe("getTechnologies", () => {
  it("returns all technologies when no filter is provided", () => {
    const technologies = getTechnologies();

    expect(technologies.length).toBeGreaterThan(0);
    expect(technologies.some((technology) => technology.showInSkills)).toBe(true);
    expect(technologies.some((technology) => !technology.showInSkills)).toBe(true);
  });

  it("filters technologies by their skills visibility", () => {
    const skills = getTechnologies({ skills: true });
    const hiddenFromSkills = getTechnologies({ skills: false });

    expect(skills.length).toBeGreaterThan(0);
    expect(skills.every((technology) => technology.showInSkills)).toBe(true);
    expect(hiddenFromSkills.length).toBeGreaterThan(0);
    expect(hiddenFromSkills.every((technology) => !technology.showInSkills)).toBe(true);
    expect(skills.length + hiddenFromSkills.length).toBe(getTechnologies().length);
  });

  it("filters technologies by featured status and combines with skills", () => {
    const featured = getTechnologies({ featured: true });
    const nonFeatured = getTechnologies({ featured: false });
    const featuredSkills = getTechnologies({ skills: true, featured: true });

    expect(featured.map((technology) => technology.slug)).toEqual([
      "typescript",
      "react",
      "express",
      "postgresql",
      "git",
      "github",
      "antigravity",
    ]);
    expect(featured.every((technology) => Boolean(technology.featured))).toBe(true);
    expect(nonFeatured.every((technology) => !technology.featured)).toBe(true);
    expect(featured.length + nonFeatured.length).toBe(getTechnologies().length);
    expect(featuredSkills).toEqual(featured);
  });
});

describe("getProjects", () => {
  it("returns projects ordered by the configured order", () => {
    const projects = getProjects();
    const orderValues = projects.map((project) => project.order);

    expect(projects.length).toBeGreaterThan(0);
    expect(orderValues).toEqual([...orderValues].sort((a, b) => a - b));
  });

  it("resolves technology slugs to technology objects", () => {
    const knownTechnologies = new Map(
      getTechnologies().map((technology) => [technology.slug, technology])
    );

    for (const project of getProjects()) {
      expect(project.technologies.length).toBeGreaterThan(0);

      for (const technology of project.technologies) {
        expect(knownTechnologies.get(technology.slug)).toEqual(technology);
      }
    }
  });

  it("filters projects by featured status", () => {
    const featuredProjects = getProjects({ featured: true });
    const nonFeaturedProjects = getProjects({ featured: false });

    expect(featuredProjects.every((project) => project.featured)).toBe(true);
    expect(nonFeaturedProjects.every((project) => !project.featured)).toBe(true);
    expect(featuredProjects.length + nonFeaturedProjects.length).toBe(getProjects().length);
  });
});

describe("getPortfolio", () => {
  it("combines the profile, projects, and technologies", () => {
    const portfolio = getPortfolio();

    expect(portfolio.profile).toEqual(getProfile());
    expect(portfolio.projects).toEqual(getProjects());
    expect(portfolio.technologies).toEqual(getTechnologies());
  });
});

describe("getSkillGroups", () => {
  it("groups visible skills in the configured category order with Portuguese labels", () => {
    const groups = getSkillGroups();

    expect(groups.map((group) => ({ category: group.category, label: group.label }))).toEqual([
      { category: "language", label: "Linguagens" },
      { category: "frontend", label: "Front-end" },
      { category: "backend", label: "Back-end" },
      { category: "database", label: "Bancos de dados" },
      { category: "tools", label: "Ferramentas" },
    ]);

    for (const group of groups) {
      expect(group.technologies.length).toBeGreaterThan(0);
      expect(
        group.technologies.every(
          (technology) => technology.showInSkills && technology.category === group.category
        )
      ).toBe(true);
    }

    const totalGroupedSkills = groups.reduce(
      (total, group) => total + group.technologies.length,
      0
    );
    expect(totalGroupedSkills).toBe(getTechnologies({ skills: true }).length);

    const toolsGroup = groups.find((group) => group.category === "tools");
    expect(toolsGroup?.technologies.map((technology) => technology.slug)).toEqual([
      "git",
      "github",
      "antigravity",
    ]);
  });
});

describe("getProjectTechnologyCounts", () => {
  it("counts how many projects use each technology slug", () => {
    const counts = getProjectTechnologyCounts();
    const projects = getProjects();

    for (const [slug, count] of Object.entries(counts)) {
      const expectedCount = projects.filter((project) =>
        project.technologies.some((technology) => technology.slug === slug)
      ).length;

      expect(count).toBe(expectedCount);
      expect(count).toBeGreaterThan(0);
    }

    expect(counts.typescript).toBe(5);
    expect(counts.react).toBe(4);
    expect(counts.tailwindcss).toBe(2);
    expect(counts.nextjs).toBe(1);
    expect(counts.python).toBeUndefined();
  });
});

describe("getTotalCourseHours", () => {
  it("sums the total hours of the given courses", () => {
    const profile = getProfile();

    expect(getTotalCourseHours(profile.education.courses)).toBe(262);
    expect(getTotalCourseHours([])).toBe(0);
    expect(
      getTotalCourseHours([
        { name: "Curso A", platform: "DIO", hours: 10 },
        { name: "Curso B", platform: "Rocketseat", hours: 25 },
      ])
    ).toBe(35);
  });
});
