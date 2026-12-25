import type { MetadataRoute } from "next";

// Self-contained: no imports from the rest of the project.
const base = process.env.NEXT_PUBLIC_SITE_URL || "https://fatemeh-rostami.vercel.app";
const bots = ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "DuckAssistBot", "Googlebot", "Bingbot", "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"];
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }, ...bots.map(userAgent => ({ userAgent, allow: "/" }))], sitemap: `${base}/sitemap.xml`, host: base };
}
