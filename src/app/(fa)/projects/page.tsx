import { ProjectsPage, projectsMeta } from "@/components/projects-page";
export const metadata = projectsMeta("fa");
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  return <ProjectsPage locale="fa" category={typeof category === "string" ? category : "all"} />;
}
