import { CmsProjectPage, cmsProjectMeta } from "@/components/cms-project-page";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) { return cmsProjectMeta("en", (await params).slug); }
export default async function Page({ params }: Props) { return <CmsProjectPage locale="en" slug={(await params).slug}/>; }
