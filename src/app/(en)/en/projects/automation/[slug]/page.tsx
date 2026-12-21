import { AutomationPage, automationMeta } from "@/components/automation-page";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) { return automationMeta("en", (await params).slug); }
export default async function Page({ params }: Props) { return <AutomationPage locale="en" slug={(await params).slug}/>; }
