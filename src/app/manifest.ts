import type { MetadataRoute } from "next";
import profile from "@/data/profile.json";
import { PORTFOLIO_ASSETS } from "@/lib/portfolio-assets";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.name} — ${profile.jobTitle}`,
    short_name: "Sudarshan",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: PORTFOLIO_ASSETS.android192, sizes: "192x192", type: "image/png" },
      { src: PORTFOLIO_ASSETS.android512, sizes: "512x512", type: "image/png" },
    ],
  };
}
