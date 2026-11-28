import type { MetadataRoute } from "next";
import { PORTFOLIO_ASSETS } from "@/lib/portfolio-assets";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sudarshan Reddy CA — Full Stack Developer",
    short_name: "Sudarshan",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#111111",
    icons: [
      { src: PORTFOLIO_ASSETS.android192, sizes: "192x192", type: "image/png" },
      { src: PORTFOLIO_ASSETS.android512, sizes: "512x512", type: "image/png" },
    ],
  };
}
