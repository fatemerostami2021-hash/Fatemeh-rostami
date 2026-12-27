import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/", name: "Synaptic Web | سیناپتیک وب", short_name: "Synaptic Web",
    description: "سئو، اتوماسیون، طراحی سایت، ربات تلگرام، ویدیو تبلیغاتی و لوگو",
    start_url: "/", scope: "/", display: "standalone", lang: "fa", dir: "rtl",
    background_color: "#0d2a1f", theme_color: "#0d2a1f",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
