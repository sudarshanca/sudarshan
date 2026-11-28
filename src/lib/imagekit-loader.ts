import type { ImageLoaderProps } from "next/image";

export default function imageKitLoader({ src, width, quality = 80 }: ImageLoaderProps) {
  if (!src.startsWith("https://ik.imagekit.io/")) return src;

  const url = new URL(src);
  const transformation = `w-${width},c-at_max,q-${quality}`;
  const existing = url.searchParams.get("tr");
  url.searchParams.set("tr", existing ? `${existing}:${transformation}` : transformation);
  return url.href;
}
