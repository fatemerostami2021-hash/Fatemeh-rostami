import { withSeo } from "@/lib/seo";
import { ProjectsPage, projectsMeta } from "@/components/projects-page";
export const metadata = withSeo(projectsMeta("en"), "en", "/projects");
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  return <ProjectsPage locale="en" category={typeof category === "string" ? category : "all"} />;
}
