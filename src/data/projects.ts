import projects from "./projects.json";

export interface Project {
  title: string;
  slug: string;
  featured: boolean;
  category: string;
  dates: string;
  description: string;
  overview: string;
  approach: string;
  features: readonly string[];
  technologies: readonly string[];
  href: string;
  image: string;
  video: string;
  links: readonly { type: string; href: string }[];
  seoFocus?: string;
  application?: { category: string; operatingSystems: readonly string[] };
}

export const PROJECTS: readonly Project[] = projects;

export function projectPath(slug: string) {
  return `/project/${slug}`;
}
