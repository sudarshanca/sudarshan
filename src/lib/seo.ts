import type { Metadata } from "next";
import profile from "@/data/profile.json";
import { projectPath, type Project } from "@/data/projects";

export const isPreview = process.env.VERCEL_ENV === "preview";

const configuredUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || profile.siteUrl);
const previewHosts = [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL];

if (configuredUrl.protocol !== "https:") {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an absolute HTTPS URL.");
}

export const siteUrl = isPreview && previewHosts.includes(configuredUrl.host)
  ? profile.siteUrl
  : configuredUrl.origin;

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export const siteTitle = `${profile.name} | ${profile.jobTitle}`;
export const siteDescription = `${profile.jobTitle} with ${profile.experience} years of experience building web and mobile applications using ${profile.technologies.slice(0, -1).join(", ")} and ${profile.technologies.at(-1)}.`;

export const publicPages = {
  home: {
    path: "/",
    title: siteTitle,
    description: siteDescription,
    image: "/og/home.png",
    imageAlt: `${profile.name}, ${profile.jobTitle}, with the SR monogram`,
  },
  projects: {
    path: "/projects",
    title: `Projects | ${profile.name}`,
    description: `Explore ${profile.name}’s web and mobile projects, including a Flutter booking app, e-commerce storefronts, marketplaces and business websites.`,
    image: "/og/projects.png",
    imageAlt: `Web and mobile projects by ${profile.name}`,
  },
} as const;

type PageSeo = {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export function projectSeo(project: Project): PageSeo {
  return {
    path: projectPath(project.slug),
    title: `${project.title} – ${project.seoFocus ?? project.category} | ${profile.name}`,
    description: project.description,
    image: `/og/project/${project.slug}.png`,
    imageAlt: `${project.title}, ${project.category} featured in ${profile.name}’s portfolio`,
  };
}

export function pageMetadata(page: PageSeo): Metadata {
  const url = absoluteUrl(page.path);
  const image = absoluteUrl(page.image);

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: profile.name,
      type: "website",
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, type: "image/png", alt: page.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [{ url: image, alt: page.imageAlt }],
    },
  };
}
