import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Markdown from "react-markdown";
import { TechnologyPill } from "@/components/technology-pill";
import { PROJECTS, projectPath } from "@/data/projects";
import { JsonLd } from "@/components/json-ld";
import { ProjectLinkIcon } from "@/components/project-link-icon";
import { pageMetadata, projectSeo } from "@/lib/seo";
import { projectSchema } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(projectSeo(project));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((item) => item.slug === slug);
  const project = PROJECTS[index];
  if (!project) notFound();
  const previous = PROJECTS[index - 1];
  const next = PROJECTS[index + 1];

  return (
    <main>
      <article className="flex flex-col gap-7">
        <JsonLd data={projectSchema(project)} />
        <div>
          <Link href="/projects" className="mb-6 inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-sm text-muted-foreground hover:text-foreground">
            <ChevronLeft className="size-3" aria-hidden /> Back to Projects
          </Link>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>{project.category}</span>{project.dates && <><span>·</span><span>{project.dates}</span></>}
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tighter leading-tight md:text-4xl">{project.title}</h1>
          <div className="mt-3 prose max-w-full text-sm text-muted-foreground dark:prose-invert"><Markdown>{project.description}</Markdown></div>
          {project.links.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{project.links.map((link) => (
            <a key={link.type} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-2 rounded-xl border border-border bg-background ring-2 ring-border/20 px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap" aria-label={`${project.title} ${link.type} (opens in a new tab)`}><span className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4" aria-hidden="true"><ProjectLinkIcon type={link.type} /></span>{link.type}</a>
          ))}</div>}
        </div>
        <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted">
          {project.video ? <video src={project.video} controls playsInline preload="metadata" className="size-full object-cover" /> : project.image ? <Image src={project.image} alt={`${project.title} logo`} fill sizes="(min-width: 672px) 624px, calc(100vw - 48px)" preload className="object-contain p-8 bg-background" /> : <div className="flex size-full items-center justify-center text-sm text-muted-foreground">Project preview</div>}
        </div>
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold">Overview</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{project.overview}</p>
        </section>
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold">Key Features</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </section>
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold">Development Approach</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{project.approach}</p>
        </section>
        {project.technologies.length > 0 && <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold">Technologies Used</h2>
          <div className="flex flex-wrap gap-2">{project.technologies.map((tag) => <TechnologyPill key={tag} name={tag} />)}</div>
        </section>}
        <nav aria-label="More projects" className="grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
          {previous ? <Link href={projectPath(previous.slug)} className="rounded-lg border border-border p-4 hover:bg-accent/50"><span className="flex items-center gap-1 text-xs text-muted-foreground"><ChevronLeft className="size-3" aria-hidden />Previous project</span><span className="mt-1 block text-sm font-medium">{previous.title}</span></Link> : <div className="hidden sm:block" />}
          {next && <Link href={projectPath(next.slug)} className="rounded-lg border border-border p-4 text-right hover:bg-accent/50"><span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">Next project<ChevronRight className="size-3" aria-hidden /></span><span className="mt-1 block text-sm font-medium">{next.title}</span></Link>}
        </nav>
      </article>
    </main>
  );
}
