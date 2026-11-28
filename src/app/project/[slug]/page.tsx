/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Markdown from "react-markdown";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DATA.projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = DATA.projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.overview, robots: { index: false, follow: false } } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = DATA.projects.findIndex((item) => item.slug === slug);
  const project = DATA.projects[index];
  if (!project) notFound();
  const previous = DATA.projects[index - 1];
  const next = DATA.projects[index + 1];

  return (
    <article className="flex flex-col gap-7">
      <div>
        <Link href="/projects" className="mb-6 inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-sm text-muted-foreground hover:text-foreground">
          <ChevronLeft className="size-3" aria-hidden /> Back to Projects
        </Link>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span>{project.category}</span><span>·</span><span>{project.dates}</span>
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tighter leading-tight md:text-4xl">{project.title}</h1>
        <div className="mt-3 prose max-w-full text-sm text-muted-foreground dark:prose-invert"><Markdown>{project.description}</Markdown></div>
        <p className="mt-2 text-xs text-muted-foreground">Demo content — illustrative project information.</p>
        {project.links.length > 0 && <div className="mt-4 flex flex-wrap gap-2">{project.links.map((link) => (
          <a key={link.type} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-accent/50">{link.icon}{link.type}</a>
        ))}</div>}
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-muted">
        {project.video ? <video src={project.video} controls playsInline preload="metadata" className="aspect-video w-full object-cover" /> : project.image ? <img src={project.image} alt={project.title} className="aspect-video w-full object-cover" /> : <div className="flex aspect-video items-center justify-center text-sm text-muted-foreground">Project preview</div>}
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
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Technologies Used</h2>
        <div className="flex flex-wrap gap-1.5">{project.technologies.map((tag) => <Badge key={tag} variant="outline" className="border-border">{tag}</Badge>)}</div>
      </section>
      <nav aria-label="More projects" className="grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
        {previous ? <Link href={`/project/${previous.slug}`} className="rounded-lg border border-border p-4 hover:bg-accent/50"><span className="flex items-center gap-1 text-xs text-muted-foreground"><ChevronLeft className="size-3" />Previous project</span><span className="mt-1 block text-sm font-medium">{previous.title}</span></Link> : <div className="hidden sm:block" />}
        {next && <Link href={`/project/${next.slug}`} className="rounded-lg border border-border p-4 text-right hover:bg-accent/50"><span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">Next project<ChevronRight className="size-3" /></span><span className="mt-1 block text-sm font-medium">{next.title}</span></Link>}
      </nav>
    </article>
  );
}
