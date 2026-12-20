import { SeoCasePage, caseMetadata } from "@/components/seo-case-page";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return caseMetadata("fa", slug);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <SeoCasePage locale="fa" slug={slug}/>;
}

