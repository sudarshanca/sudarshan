import type { MetadataRoute } from "next";
import profile from "@/data/profile.json";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.jobTitle}`,
    short_name: "Sudarshan",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icons/android-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/android-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
