import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hirakada",

    short_name: "Hirakada",

    description:
      "Portfolio focused on digital marketing, creative content, UI/UX design, and frontend web development.",

    start_url: "/",

    display: "standalone",

    background_color: "#101010",

    theme_color: "#101010",

    icons: [
      {
        src: "/brand/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/brand/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}