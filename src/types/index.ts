// =============================================================================
// Tipos centrais dos dados locais do portfólio.
// =============================================================================

export type TechCategory = "language" | "frontend" | "backend" | "database" | "tools";

export type Technology = {
  slug: string;
  name: string;
  category: TechCategory;
  showInSkills: boolean;
  featured?: boolean;
};

export type TechCategoryGroup = {
  category: TechCategory;
  label: string;
  technologies: Technology[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  cover: { src: string; alt: string };
  gallery: unknown[];
  technologies: Technology[];
  features: string[];
  links: { github: string; live?: string | null };
  featured: boolean;
  order: number;
};

export type Language = {
  code: string;
  name: string;
  level: string;
  levelLabel: string;
};

export type Degree = {
  institution: string;
  course: string;
  status: string;
  startYear: number;
  expectedEndYear?: number;
};

export type Course = {
  name: string;
  platform: string;
  hours: number;
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end?: string;
  description: string;
};

export type Contact = {
  type: string;
  name: string;
  handle: string;
  url: string;
  description?: string;
};

export type AvailabilityDetail = {
  headline: string;
  workModesSummary: string;
  description: string;
  timezone: string;
};

export type NextStep = {
  title: string;
  description: string;
};

export type Profile = {
  name: string;
  role: string;
  age: number;
  slogan: string;
  location: string;
  availability: string;
  availabilityDetail: AvailabilityDetail;
  about: string;
  nextStep: NextStep;
  photos: {
    hero: string;
    about: string;
    banner: string;
  };
  languages: Language[];
  education: {
    degrees: Degree[];
    courses: Course[];
  };
  experience: Experience[];
  contacts: Contact[];
};

export type Portfolio = {
  profile: Profile;
  projects: Project[];
  technologies: Technology[];
};
