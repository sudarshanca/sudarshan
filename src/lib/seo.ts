import type { Metadata } from "next";
import profile from "@/data/profile.json";
import { projectPath, type Project } from "@/data/projects";
import { PORTFOLIO_ASSETS } from "@/lib/portfolio-assets";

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
const socialImage = PORTFOLIO_ASSETS.homeOgImage;
const socialImageAlt = `${profile.name}, ${profile.jobTitle}, with the SR monogram`;

export const publicPages = {
  home: {
    path: "/",
    title: siteTitle,
    description: siteDescription,
  },
  projects: {
    path: "/projects",
    title: `Projects | ${profile.name}`,
    description: `Explore ${profile.name}’s web and mobile projects, including a Flutter booking app, e-commerce storefronts, marketplaces and business websites.`,
  },
} as const;

type PageSeo = {
  path: string;
  title: string;
  description: string;
};

export function projectSeo(project: Project): PageSeo {
  return {
    path: projectPath(project.slug),
    title: `${project.title} – ${project.seoFocus ?? project.category} | ${profile.name}`,
    description: project.description,
  };
}

export function pageMetadata(page: PageSeo): Metadata {
  const url = absoluteUrl(page.path);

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
      images: [{ url: socialImage, width: 1200, height: 630, type: "image/png", alt: socialImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [{ url: socialImage, alt: socialImageAlt }],
    },
  };
}
