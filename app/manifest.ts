import type { MetadataRoute } from "next";
import { siteName } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    description: "Bengaluru directory and editorial website.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#151515",
    lang: "en-IN",
  };
}
