import icons from "@/data/technology-icons.json";
import { TECHNOLOGY_ICONS_PATH } from "@/lib/portfolio-assets";
import { cn } from "@/lib/utils";

const iconIds: Record<string, string> = icons;

export function TechnologyIcon({ name, className }: { name: string; className?: string }) {
  const id = iconIds[name.trim().toLowerCase()] ?? "code";

  return (
    <svg className={cn("technology-icon", className)} aria-hidden="true">
      <use href={`${TECHNOLOGY_ICONS_PATH}#${id}`} />
    </svg>
  );
}

export function TechnologyPill({ name, compact = false }: { name: string; compact?: boolean }) {
  return (
    <div className={cn("technology-pill", compact && "technology-pill-compact")}>
      <TechnologyIcon name={name} />
      <span>{name}</span>
    </div>
  );
}
