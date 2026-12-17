import { Post, postMeta, postParams, type Props } from "@/components/blog";
export const dynamicParams = false;
export const generateStaticParams = postParams;
export const generateMetadata = ({ params }: Props) => postMeta(params, "en");
export default function Page({ params }: Props) { return <Post params={params} locale="en" />; }
