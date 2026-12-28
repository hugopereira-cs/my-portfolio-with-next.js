import { Code2 } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiCypress,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
} from "react-icons/si";

const TECH_ICONS: Record<string, IconType> = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  python: SiPython,
  html5: SiHtml5,
  css3: SiCss,
  nextjs: SiNextdotjs,
  react: SiReact,
  tailwindcss: SiTailwindcss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  supabase: SiSupabase,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  git: SiGit,
  github: SiGithub,
  cypress: SiCypress,
  vitest: SiVitest,
};

export interface TechIconProps {
  slug: string;
  className?: string;
}

export function TechIcon({ slug, className }: TechIconProps) {
  const Icon = TECH_ICONS[slug];

  if (!Icon) {
    return <Code2 aria-hidden="true" className={className} />;
  }

  return <Icon aria-hidden="true" className={className} />;
}
