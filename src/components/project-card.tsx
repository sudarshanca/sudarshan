import { Badge } from "@/components/ui/badge";
import { TechnologyPill } from "@/components/technology-pill";
import { ProjectLinkIcon } from "@/components/project-link-icon";
import { projectPath, type Project } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

export function ProjectCard({ project, headingLevel: Heading }: { project: Project; headingLevel: "h2" | "h3" }) {
  const { title, description, dates, technologies, image, video, links } = project;
  const detailHref = projectPath(project.slug);
  const websiteLink = links.find((link) => link.type === "Website");

  return (
    <article className="flex flex-col h-full border border-border rounded-xl overflow-hidden hover:ring-2 cursor-pointer hover:ring-muted transition-all duration-200">
      <div className="relative shrink-0">
        <Link href={detailHref} className="relative block h-48 bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring" aria-label={`View ${title} project details`}>
          {video ? (
            <video src={video} autoPlay loop muted playsInline className="size-full object-cover" />
          ) : image ? (
            <Image src={image} alt={`${title} logo`} fill sizes="(min-width: 672px) 304px, (min-width: 640px) 46vw, calc(100vw - 48px)" className="object-contain p-6 bg-background" />
          ) : null}
        </Link>
        {websiteLink && (
          <div className="absolute top-2 right-2">
            <Link href={websiteLink.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${title} website (opens in a new tab)`} className="block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Badge className="flex items-center gap-1.5 whitespace-nowrap text-xs bg-black text-white hover:bg-black/90" variant="default">
                <ProjectLinkIcon type={websiteLink.type} />
                Website
              </Badge>
            </Link>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <Heading className="font-semibold">{title}</Heading>
            {dates && <span className="text-xs text-muted-foreground">{dates}</span>}
          </div>
          <Link href={detailHref} className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm" aria-label={`Open ${title}`}>
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {technologies.map((tag) => <TechnologyPill key={tag} name={tag} compact />)}
          </div>
        )}
      </div>
    </article>
  );
}
