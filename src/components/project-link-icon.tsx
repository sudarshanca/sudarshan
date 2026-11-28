import { Icons } from "@/components/icons";

const icons: Record<string, typeof Icons.globe> = {
  "Google Play": Icons.googlePlay,
  "App Store": Icons.appStore,
};

export function ProjectLinkIcon({ type }: { type: string }) {
  const Icon = icons[type] ?? Icons.globe;
  return <Icon className="size-3 shrink-0" aria-hidden />;
}
