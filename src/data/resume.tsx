import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon, Monitor, Server, Database, Smartphone, Layers, Cloud } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { ExpressIcon, RestApiIcon, JavaScriptIcon, TailwindIcon, ShadcnIcon, SqlIcon, PrismaIcon, D1Icon, GitIcon, GitHubIcon, CloudflareIcon, NginxIcon } from "@/components/ui/svgs/skill-icons";

export const DATA = {
  name: "Sudarshan Reddy CA",
  initials: "DV",
  url: "https://dillion.io",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "Full Stack Developer building reliable web and mobile applications with modern technologies.",
  summary:
    "I’m a Full Stack Developer with 3+ years of experience building responsive websites, admin dashboards, REST APIs, business platforms, and mobile applications. I work with Next.js, React, TypeScript, Node.js, Express.js, Flutter, PostgreSQL, and Prisma. My focus is on clean, maintainable code, reliable application architecture, and user-friendly software.",
  avatarUrl: "/me.png",
  skills: [
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js", icon: ExpressIcon },
    { name: "REST APIs", icon: RestApiIcon },
    { name: "React.js", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "JavaScript", icon: JavaScriptIcon },
    { name: "TypeScript", icon: Typescript },
    { name: "Tailwind CSS", icon: TailwindIcon },
    { name: "shadcn/ui", icon: ShadcnIcon },
    { name: "SQL", icon: SqlIcon },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Prisma ORM", icon: PrismaIcon },
    { name: "Cloudflare D1", icon: D1Icon },
    { name: "Git", icon: GitIcon },
    { name: "GitHub", icon: GitHubIcon },
    { name: "Docker", icon: Docker },
    { name: "Cloudflare", icon: CloudflareIcon },
    { name: "Nginx", icon: NginxIcon },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "sudarshanca77@gmail.com",
    tel: "+91 7090607571",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://dub.sh/dillion-github",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://dub.sh/dillion-linkedin",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://dub.sh/dillion-twitter",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://dub.sh/dillion-youtube",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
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
      logoUrl: "",
      start: "Jan 2026",
      end: "Present",
      description:
        "Develop web applications, admin dashboards, and backend APIs. Implement authentication, payment integrations, and database-backed features, and manage application deployment using Docker.",
    },
    {
      company: "Inventory Management",
      href: "",
      badges: [],
      location: "",
      title: "Developer",
      logoUrl: "",
      start: "Dec 2024",
      end: "Dec 2025",
      description:
        "Worked on an inventory management application designed to support business operations and organize inventory workflows.",
    },
    {
      company: "Crewdogs",
      href: "",
      badges: [],
      location: "",
      title: "Freelance Developer",
      logoUrl: "",
      start: "Apr 2023",
      end: "Dec 2024",
      description:
        "Contributed to a client web development project during a freelance engagement.",
    },
  ],
  education: [
    {
      school: "Ballari Business College",
      href: "https://buildspace.so",
      degree: "BBA in Business Administration",
      logoUrl: "/buildspace.jpg",
      start: "2020",
      end: "2023",
    }
  ],
  projects: [
    {
      title: "Chat Collect",
      slug: "chat-collect",
      featured: true,
      category: "Email collection and audience management",
      overview: "A sample SaaS case study illustrating how creators can collect and organize audience sign-ups.",
      approach: "Design a straightforward opt-in flow and a dashboard for managing subscribers.",
      features: ["Email capture forms","Subscriber management","Dashboard reporting"],
      href: "https://chatcollect.com",
      dates: "Jan 2024 - Feb 2024",
      active: true,
      description:
        "With the release of the [OpenAI GPT Store](https://openai.com/blog/introducing-the-gpt-store), I decided to build a SaaS which allows users to collect email addresses from their GPT users. This is a great way to build an audience and monetize your GPT API usage.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Stripe",
        "Shadcn UI",
        "Magic UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://chatcollect.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    },
    {
      title: "Magic UI",
      slug: "magic-ui",
      featured: true,
      category: "Reusable component library",
      overview: "A sample component-library case study focused on reusable interface patterns.",
      approach: "Create consistent, documented components that can be composed across different pages.",
      features: ["Reusable components","Responsive layouts","Component documentation"],
      href: "https://magicui.design",
      dates: "June 2023 - Present",
      active: true,
      description:
        "Designed, developed and sold animated UI components for developers.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Stripe",
        "Shadcn UI",
        "Magic UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://magicui.design",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/magicuidesign/magicui",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://cdn.magicui.design/bento-grid.mp4",
    },
    {
      title: "llm.report",
      slug: "llm-report",
      featured: true,
      category: "API analytics dashboard",
      overview: "A sample analytics case study for exploring API usage and costs.",
      approach: "Present usage information in a readable dashboard with useful filtering and summaries.",
      features: ["Usage analytics","Request history","Cost reporting"],
      href: "https://llm.report",
      dates: "April 2023 - September 2023",
      active: true,
      description:
        "Developed an open-source logging and analytics platform for OpenAI: Log your ChatGPT API requests, analyze costs, and improve your prompts.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Magic UI",
        "Stripe",
        "Cloudflare Workers",
      ],
      links: [
        {
          type: "Website",
          href: "https://llm.report",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/dillionverma/llm.report",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://cdn.llm.report/openai-demo.mp4",
    },
    {
      title: "Automatic Chat",
      slug: "automatic-chat",
      featured: true,
      category: "Customer support application",
      overview: "A sample support-platform case study with conversation management.",
      approach: "Organize customer enquiries and provide a straightforward support experience.",
      features: ["Conversation management","Support dashboard","Chat interface"],
      href: "https://automatic.chat",
      dates: "April 2023 - March 2024",
      active: true,
      description:
        "Developed an AI Customer Support Chatbot which automatically responds to customer support tickets using the latest GPT models.",
      technologies: [
        "Next.js",
        "Typescript",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
        "Shadcn UI",
        "Magic UI",
        "Stripe",
        "Cloudflare Workers",
      ],
      links: [
        {
          type: "Website",
          href: "https://automatic.chat",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "",
      video:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/automatic-chat.mp4",
    },
    {
      "title": "Inventory Dashboard (Demo)",
      "slug": "inventory-dashboard",
      "featured": false,
      "category": "Business management",
      "overview": "A fictional inventory management dashboard for demonstrating the project detail layout.",
      "approach": "Group inventory records, stock updates and reporting into a simple interface.",
      "features": [
        "Product management",
        "Stock tracking",
        "Inventory reports"
      ],
      "href": "",
      "dates": "Demo project",
      "active": false,
      "description": "A sample dashboard for managing products, stock levels and inventory records.",
      "technologies": [
        "Next.js",
        "TypeScript",
        "PostgreSQL"
      ],
      "links": [],
      "image": "",
      "video": ""
    },
    {
      "title": "Service Booking (Demo)",
      "slug": "service-booking",
      "featured": false,
      "category": "Service platform",
      "overview": "A fictional booking platform used to demonstrate the portfolio layout.",
      "approach": "Provide a clear booking flow and an organized management dashboard.",
      "features": [
        "Service catalogue",
        "Booking management",
        "Responsive interface"
      ],
      "href": "",
      "dates": "Demo project",
      "active": false,
      "description": "A sample web application for browsing services and managing bookings.",
      "technologies": [
        "React",
        "Node.js",
        "Tailwind CSS"
      ],
      "links": [],
      "image": "",
      "video": ""
    },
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
