import { Icons } from "@/components/icons";
import { HomeIcon, Monitor, Server, Database, Smartphone, Layers, Cloud } from "lucide-react";

import profile from "@/data/profile.json";

export const DATA = {
  description:
    `${profile.jobTitle} building reliable web and mobile applications with modern technologies.`,
  summary:
    `I’m a ${profile.jobTitle} with ${profile.experience} years of experience building responsive websites, admin dashboards, REST APIs, business platforms, and mobile applications. I work with Next.js, React, TypeScript, Node.js, Express.js, Flutter, PostgreSQL, and Prisma. My focus is on clean, maintainable code, reliable application architecture, and user-friendly software.`,
  resumeUrl: process.env.NEXT_PUBLIC_RESUME_URL,
  skills: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "SQL",
    "PostgreSQL",
    "Prisma ORM",
    "Cloudflare D1",
    "Git",
    "GitHub",
    "Docker",
    "Cloudflare",
    "Nginx",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "sudarshanca77@gmail.com",
    tel: "+91 7090607571",
    social: {
      GitHub: {
        name: "GitHub",
        url: profile.social.github,
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: profile.social.linkedin,
        icon: Icons.linkedin,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:sudarshanca77@gmail.com",
        icon: Icons.email,

        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Sewaguru",
      href: "https://sewaguru.in",
      badges: [],
      location: "",
      title: "Full Stack Developer",
      logoUrl: "https://ik.imagekit.io/pj6cjkmph/portfolio/LOGO.png",
      start: "Jan 2026",
      end: "Present",
      description:
        "Develop web applications, admin dashboards, and backend APIs. Implement authentication, payment integrations, and database-backed features, and manage application deployment using Docker.",
    },
    {
      company: "ExcellentITS",
      href: "https://queue1.net/LandingPage/",
      badges: [],
      location: "",
      title: "Frontend Developer — Queue1 (Inventory Management)",
      logoUrl: "https://ik.imagekit.io/pj6cjkmph/portfolio/queue1.png",
      start: "Dec 2024",
      end: "Dec 2025",
      description:
        "Worked on Queue1, an inventory management application, through ExcellentITS. Contributed to frontend development using HTML, CSS, JavaScript and Bootstrap, focusing on responsive interfaces and inventory management workflows.",
    },
    {
      company: "Crewdogs",
      href: "",
      badges: [],
      location: "",
      title: "Freelance Developer",
      logoUrl: "https://ik.imagekit.io/pj6cjkmph/portfolio/crewdogs_logo.jpeg",
      start: "Apr 2023",
      end: "Dec 2024",
      description:
        "Contributed to a client web development project during a freelance engagement.",
    },
  ],
  education: [
    {
      school: "Ballari Business College",
      degree: "BBA in Business Administration",
      start: "2020",
      end: "2023",
    }
  ],
  expertise: [
    {
      title: "Frontend Development",
      icon: Monitor,
      subtitle: "Web applications & user interfaces",
      tools: ["React.js","Next.js","TypeScript","Tailwind CSS","shadcn/ui"],
      description: "Building responsive web applications with reusable components and clean, accessible user interfaces.",
    },
    {
      title: "Backend & API Development",
      icon: Server,
      subtitle: "Server-side development & integrations",
      tools: ["Node.js","Express.js","REST APIs","Authentication","Payment integrations"],
      description: "Developing backend services, authentication systems, business logic and third-party integrations.",
    },
    {
      title: "Database Management",
      icon: Database,
      subtitle: "Data modeling & persistence",
      tools: ["PostgreSQL","SQL","Prisma ORM","Cloudflare D1"],
      description: "Designing database schemas, relationships and efficient data management systems.",
    },
    {
      title: "Mobile Application Development",
      icon: Smartphone,
      subtitle: "Cross-platform mobile applications",
      tools: ["Flutter","Dart","Android","iOS","REST APIs"],
      description: "Developing cross-platform mobile applications with backend API integrations.",
    },
    {
      title: "SaaS & Application Architecture",
      icon: Layers,
      subtitle: "Business platforms & application design",
      tools: ["Multi-tenancy","RBAC","System design","Admin dashboards"],
      description: "Building multi-tenant platforms, management dashboards and maintainable application structures.",
    },
    {
      title: "Deployment & Infrastructure",
      icon: Cloud,
      subtitle: "Deployment & server management",
      tools: ["Docker","Cloudflare Workers","Nginx","Git","GitHub"],
      description: "Managing application deployments, server configurations, containerization and domain integrations.",
    },
  ],
} as const;
