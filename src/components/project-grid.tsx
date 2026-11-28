import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/data/projects";

export function ProjectGrid({ projects, headingLevel }: { projects: readonly Project[]; headingLevel: "h2" | "h3" }) {
  return (
    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
      {projects.map((project, id) => (
        <BlurFade key={project.slug} delay={0.04 * (12 + id)} className="h-full">
          <ProjectCard project={project} headingLevel={headingLevel} />
        </BlurFade>
      ))}
    </div>
  );
}
