export const dynamic = "force-dynamic";
import { ArticlesPage, listMeta } from "@/components/articles";
export const metadata = listMeta("en");
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  return <ArticlesPage locale="en" category={typeof category === "string" ? category : "all"} />;
}
