import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mysa Massaggi",
    short_name: "Mysa",
    description: "Massaggi per il benessere psicofisico a Ronchi dei Legionari.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#CB997E",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
