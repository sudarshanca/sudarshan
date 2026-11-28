import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectGrid } from "@/components/project-grid";
import { PROJECTS } from "@/data/projects";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata, publicPages } from "@/lib/seo";
import { projectsSchema } from "@/lib/structured-data";

export const metadata = pageMetadata(publicPages.projects);

export default function ProjectsPage() {
  return (
    <main className="flex flex-col gap-8">
      <JsonLd data={projectsSchema} />
      <BlurFade delay={0.04}>
        <Link href="/" className="mb-6 inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-sm text-muted-foreground hover:text-foreground">
          <ChevronLeft className="size-3" aria-hidden /> Back to Home
        </Link>
        <h1 className="mb-2 text-2xl font-semibold tracking-tight">Projects <span className="ml-1 rounded-md border border-border bg-card px-2 py-1 text-sm text-muted-foreground">{PROJECTS.length} projects</span></h1>
        <p className="text-sm text-muted-foreground">Explore a collection of web applications, platforms and development projects.</p>
      </BlurFade>
      <ProjectGrid projects={PROJECTS} headingLevel="h2" />
    </main>
  );
}
