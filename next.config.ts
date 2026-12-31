import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  
  images: { qualities: [65, 75] },
  productionBrowserSourceMaps: true,
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "synapticweb.ir" }], destination: "https://www.synapticweb.ir/:path*", permanent: true },
      // The old Vercel address permanently points to the new domain (query strings are kept).
      { source: "/:path*", has: [{ type: "host", value: "fatemeh-rostami.vercel.app" }], destination: "https://www.synapticweb.ir/:path*", permanent: true },
      { source: "/blog", destination: "/articles", permanent: true },
      { source: "/blog/:slug", destination: "/articles/:slug", permanent: true },
      { source: "/en/blog", destination: "/en/articles", permanent: true },
      { source: "/en/blog/:slug", destination: "/en/articles/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/work/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/brand/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
    ] }];
  },
};

export default nextConfig;
