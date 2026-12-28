import { Code2 } from "lucide-react";
import type { IconBaseProps, IconType } from "react-icons";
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

function AntigravityIcon({ className }: IconBaseProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.5C9.55 2.5 7.75 5.45 5.7 10.6C4.25 14.25 2.9 17.5 2.35 19.35C1.95 20.65 3.15 21.75 4.4 21.1C6.55 19.95 8.2 16.55 9.85 13.7C10.65 12.3 11.35 11.4 12 11.4C12.65 11.4 13.35 12.3 14.15 13.7C15.8 16.55 17.45 19.95 19.6 21.1C20.85 21.75 22.05 20.65 21.65 19.35C21.1 17.5 19.75 14.25 18.3 10.6C16.25 5.45 14.45 2.5 12 2.5Z" />
    </svg>
  );
}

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
  antigravity: AntigravityIcon,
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
