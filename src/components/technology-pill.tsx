import { Code2, Smartphone, ShieldCheck, CreditCard, Layers, LayoutDashboard, Workflow, HardDrive } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { ExpressIcon, RestApiIcon, JavaScriptIcon, TailwindIcon, ShadcnIcon, SqlIcon, PrismaIcon, D1Icon, GitIcon, GitHubIcon, CloudflareIcon, NginxIcon, FlutterIcon, HtmlIcon, CssIcon, BootstrapIcon, PhpIcon } from "@/components/ui/svgs/skill-icons";
import { cn } from "@/lib/utils";

const icons = {
  "node.js": Nodejs, "express.js": ExpressIcon, "rest apis": RestApiIcon,
  react: ReactLight, "react.js": ReactLight, "next.js": NextjsIconDark,
  javascript: JavaScriptIcon, typescript: Typescript, "tailwind css": TailwindIcon,
  "shadcn/ui": ShadcnIcon, sql: SqlIcon, postgresql: Postgresql,
  prisma: PrismaIcon, "prisma orm": PrismaIcon, "cloudflare d1": D1Icon,
  git: GitIcon, github: GitHubIcon, docker: Docker, cloudflare: CloudflareIcon,
  "cloudflare workers": CloudflareIcon, "cloudflare r2": HardDrive,
  nginx: NginxIcon, flutter: FlutterIcon, html: HtmlIcon, css: CssIcon,
  bootstrap: BootstrapIcon, php: PhpIcon, dart: Code2, android: Smartphone, ios: Smartphone,
  authentication: ShieldCheck, "payment integrations": CreditCard,
  "multi-tenancy": Layers, rbac: ShieldCheck, "system design": Workflow,
  "admin dashboards": LayoutDashboard,
} satisfies Record<string, unknown>;

export function TechnologyIcon({ name, className }: { name: string; className?: string }) {
  const key = name.trim().toLowerCase() as keyof typeof icons;
  const Icon = icons[key] ?? Code2;
  return <Icon className={cn("size-4 shrink-0 rounded overflow-hidden object-contain", className)} aria-hidden />;
}

export function TechnologyPill({ name, compact = false }: { name: string; compact?: boolean }) {
  return (
    <div className={cn(
      "border bg-background border-border ring-2 ring-border/20 rounded-xl w-fit flex items-center gap-2",
      compact ? "h-7 px-2 gap-1.5" : "h-8 px-4"
    )}>
      <TechnologyIcon name={name} className={compact ? "size-3.5" : undefined} />
      <span className={cn("text-foreground font-medium", compact ? "text-[11px]" : "text-sm")}>{name}</span>
    </div>
  );
}
