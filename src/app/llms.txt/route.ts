import { services, SITE_URL, PHONE_LABEL } from "@/lib/services";
import { posts } from "@/lib/posts";
import { sites } from "@/lib/sites";

export const dynamic = "force-static";
export function GET() {
  const lines = [
    "# Fatemeh Rostami (فاطمه رستمی)",
    "> Full-stack web developer and freelancer in Shiraz, Iran. Web design, automation and website optimization (طراحی، اتوماسیون و بهینه‌سازی وبسایت در شیراز). Persian and English.",
    "",
    "## Services",
    ...services.map(s => `- [${s.en.name}](${SITE_URL}/en/services/${s.slug}): ${s.en.text}`),
    "",
    "## Projects",
    ...sites.map(s => `- ${s.en.name} (${s.en.kind}): ${s.en.desc}${s.url ? " " + s.url : ""}`),
    "",
    "## Articles",
    ...posts.map(p => `- [${p.en.title}](${SITE_URL}/en/articles/${p.slug}): ${p.en.body[0]}`),
    "",
    "## Contact",
    `- Website: ${SITE_URL}`,
    `- Phone / WhatsApp: ${PHONE_LABEL}`,
    `- Pricing: ${SITE_URL}/en/pricing`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
