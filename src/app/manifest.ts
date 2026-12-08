import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Michi Quest 道",
    short_name: "Michi Quest",
    description: "Ton parcours vers l'IA, jour après jour.",
    lang: "fr",
    start_url: "/",
    display: "standalone",
    background_color: "#0e0a22",
    theme_color: "#0e0a22",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
