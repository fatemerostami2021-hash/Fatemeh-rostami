import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/services";

// Explicit rules so AI search crawlers are clearly welcome. Remove a name from `training` to opt out of model training only.
const search = ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "DuckAssistBot", "Googlebot", "Bingbot"];
const training = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"];
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }, ...[...search, ...training].map(userAgent => ({ userAgent, allow: "/" }))], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL };
}
