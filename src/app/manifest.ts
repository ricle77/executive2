import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Executive Transferts",
    // short_name: "ET",
    // description: "A Progressive Web App built with Next.js",
    start_url: "/",
    display: "standalone",
    // background_color: "#ffffff",
    // theme_color: "#000000",
    icons: [
      {
        src: "/img/group-executive-transfers-logo.png",
        sizes: "144x144",
        type: "image/png",
      },
    ],
  };
}
