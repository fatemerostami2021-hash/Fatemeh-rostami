import { Article, postMeta, postParams, type Props } from "@/components/articles";
export const dynamicParams = false;
export const generateStaticParams = postParams;
export const generateMetadata = ({ params }: Props) => postMeta(params, "fa");
export default function Page({ params }: Props) { return <Article params={params} locale="fa" />; }
