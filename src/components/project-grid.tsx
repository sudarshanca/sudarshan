import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

export function ProjectGrid({ projects }: { projects: readonly (typeof DATA.projects)[number][] }) {
  return (
    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
      {projects.map((project, id) => (
        <BlurFade key={project.slug} delay={0.04 * (12 + id)} className="h-full">
          <ProjectCard
            href={project.href}
            detailHref={`/project/${project.slug}`}
            title={project.title}
            description={project.description}
            dates={project.dates}
            tags={project.technologies}
            image={project.image}
            video={project.video}
            links={project.links}
          />
        </BlurFade>
      ))}
    </div>
  );
}
