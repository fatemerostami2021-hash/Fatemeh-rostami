import { AutomationPage, automationMeta } from "@/components/automation-page";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) { return automationMeta("fa", (await params).slug); }
export default async function Page({ params }: Props) { return <AutomationPage locale="fa" slug={(await params).slug}/>; }
