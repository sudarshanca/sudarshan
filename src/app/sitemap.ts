import type { MetadataRoute } from "next";
import { PROJECTS, projectPath } from "@/data/projects";
import { absoluteUrl, publicPages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pagePaths = Object.values(publicPages).map(({ path }) => path);
  const projectPaths = PROJECTS.map(({ slug }) => projectPath(slug));

  return [...pagePaths, ...projectPaths].map((path) => ({ url: absoluteUrl(path) }));
}
