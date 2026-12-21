import { CmsProjectPage, cmsProjectMeta } from "@/components/cms-project-page";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) { return cmsProjectMeta("fa", (await params).slug); }
export default async function Page({ params }: Props) { return <CmsProjectPage locale="fa" slug={(await params).slug}/>; }
