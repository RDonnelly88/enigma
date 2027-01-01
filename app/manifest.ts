import type { MetadataRoute } from "next";

/** What a phone needs to put the site on its home screen and open it like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Enigma",
    short_name: "Enigma",
    description: "The story of the Enigma machine, with a working one to try.",
    start_url: "/",
    display: "standalone",
    background_color: "#e9e2d4",
    theme_color: "#1c1a17",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-mask.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
