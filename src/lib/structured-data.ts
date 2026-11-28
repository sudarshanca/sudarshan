import profile from "@/data/profile.json";
import { PROJECTS, projectPath, type Project } from "@/data/projects";
import { absoluteUrl, projectSeo, publicPages, siteDescription } from "@/lib/seo";

const websiteId = absoluteUrl("/#website");
const personId = absoluteUrl("/#person");

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      jobTitle: profile.jobTitle,
      url: absoluteUrl("/"),
      image: profile.profileImage,
      description: siteDescription,
      knowsAbout: [...profile.technologies, "Express.js", "Prisma", "REST APIs", "Docker"],
      sameAs: Object.values(profile.social),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: absoluteUrl("/"),
      name: profile.name,
      description: siteDescription,
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": absoluteUrl("/#profilepage"),
      url: absoluteUrl("/"),
      name: publicPages.home.title,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
  ],
};

export const projectsSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": absoluteUrl("/projects#webpage"),
  url: absoluteUrl(publicPages.projects.path),
  name: publicPages.projects.title,
  description: publicPages.projects.description,
  isPartOf: { "@id": websiteId },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: PROJECTS.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: absoluteUrl(projectPath(project.slug)),
    })),
  },
};

export function projectSchema(project: Project) {
  const page = projectSeo(project);
  const workId = absoluteUrl(`${page.path}#project`);
  const breadcrumbsId = absoluteUrl(`${page.path}#breadcrumbs`);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": absoluteUrl(`${page.path}#webpage`),
        url: absoluteUrl(page.path),
        name: page.title,
        description: page.description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": workId },
        breadcrumb: { "@id": breadcrumbsId },
      },
      {
        "@type": project.application ? "SoftwareApplication" : "CreativeWork",
        "@id": workId,
        name: project.title,
        url: project.href || absoluteUrl(page.path),
        description: project.overview,
        ...(project.image ? { image: project.image } : {}),
        contributor: { "@id": personId },
        genre: project.category,
        ...(project.technologies.length ? { keywords: project.technologies } : {}),
        ...(project.application ? {
          applicationCategory: project.application.category,
          operatingSystem: project.application.operatingSystems,
          featureList: project.features,
        } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbsId,
        itemListElement: [
          { name: "Home", path: publicPages.home.path },
          { name: "Projects", path: publicPages.projects.path },
          { name: project.title, path: page.path },
        ].map(({ name, path }, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: absoluteUrl(path),
        })),
      },
    ],
  };
}
