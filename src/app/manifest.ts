import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/", name: "Synaptic", short_name: "Synaptic",
    description: "سئو، اتوماسیون، طراحی سایت، ربات تلگرام، ویدیو تبلیغاتی و لوگو",
    start_url: "/", scope: "/", display: "standalone", lang: "fa", dir: "rtl",
    background_color: "#fbf6ea", theme_color: "#fbf6ea",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
