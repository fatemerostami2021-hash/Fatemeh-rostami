import { Article, postMeta, type Props } from "@/components/articles";
export const dynamic = "force-dynamic";
export const generateMetadata = ({ params }: Props) => postMeta(params, "en");
export default function Page({ params }: Props) { return <Article params={params} locale="en" />; }
