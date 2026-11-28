import type { SVGProps } from "react";
import type { LucideProps } from "lucide-react";
import { Database, Network, Github } from "lucide-react";

type Props = SVGProps<SVGSVGElement>;

export const ExpressIcon = (props: Props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M2 13h9c0-6-9-6-9 0s6 7 9 4M14 8l8 11M22 8l-8 11"/></svg>
);
export const RestApiIcon = (props: LucideProps) => <Network {...props} color="#64748b" />;
export const JavaScriptIcon = (props: Props) => (
  <svg {...props} viewBox="0 0 24 24"><rect width="24" height="24" rx="2" fill="#F7DF1E"/><path fill="#222" d="M10 7h3v10c0 4-5 5-7 2l2-2c1 2 2 1 2 0zm10 3c-2-2-4 0-2 1l2 1c5 3 1 9-4 7l-2-2 2-2c2 3 5 1 2 0l-2-1c-4-3 0-8 4-6l2 1z"/></svg>
);
export const TailwindIcon = (props: Props) => (
  <svg {...props} viewBox="0 0 24 24" fill="#38bdf8"><path d="M12 5c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.4 1.7C13.9 11 15.4 12.5 18 12.5c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.4-1.7C16.1 6.5 14.6 5 12 5zM6 12.5c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.4 1.7C7.9 18.5 9.4 20 12 20c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.4-1.7C10.1 14 8.6 12.5 6 12.5z"/></svg>
);
export const ShadcnIcon = (props: Props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 19 19 5M12 21l9-9"/></svg>
);
export const SqlIcon = (props: LucideProps) => <Database {...props} color="#64748b" />;
export const PrismaIcon = (props: Props) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor"><path d="M13.8 1.8a1 1 0 0 0-1.7-.3L3 15.6a1.5 1.5 0 0 0 0 1.7l3.3 4.8a1.5 1.5 0 0 0 1.6.6l13-3.8a1 1 0 0 0 .6-1.4L13.8 1.8ZM8 19.9l5-13.5 5.4 10.5L8 19.9Z"/></svg>
);
export const D1Icon = (props: LucideProps) => <Database {...props} color="#f48120" />;
export const GitIcon = (props: Props) => (
  <svg {...props} viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="2" transform="rotate(45 12 12)" fill="#F05032"/><path d="m7 7 10 10M12 12V7" stroke="white" strokeWidth="1.7" fill="none"/><g fill="white"><circle cx="7" cy="7" r="1.5"/><circle cx="12" cy="7" r="1.5"/><circle cx="17" cy="17" r="1.5"/></g></svg>
);
export const GitHubIcon = (props: LucideProps) => <Github {...props} />;
export const CloudflareIcon = (props: Props) => (
  <svg {...props} viewBox="0 0 24 24"><path fill="#f48120" d="M16 16H2a4 4 0 0 1 4-5 6 6 0 0 1 11-2 4 4 0 0 1 1 7z"/><path fill="#faad3f" d="M18 11a4 4 0 0 1 4 5h-5z"/></svg>
);
export const NginxIcon = (props: Props) => (
  <svg {...props} viewBox="0 0 24 24"><path fill="#009639" d="m12 1 10 5.5v11L12 23 2 17.5v-11z"/><path d="M7.5 17V7l9 10V7" fill="none" stroke="white" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/></svg>
);
