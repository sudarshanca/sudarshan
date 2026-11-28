import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "h1" | "p";
}

export default function BlurFade({ children, className, delay = 0, as: Tag = "div" }: BlurFadeProps) {
  const text = Tag !== "div";
  const style = {
    "--fade-delay": `${text ? delay : delay + 0.04}s`,
    "--fade-offset": text ? "-8px" : "-6px",
    "--fade-blur": text ? "8px" : "6px",
  } as CSSProperties;

  return <Tag className={cn("portfolio-blur-fade", className)} style={style}>{children}</Tag>;
}
