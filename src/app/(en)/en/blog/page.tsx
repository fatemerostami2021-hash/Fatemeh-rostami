import { BlogList, listMeta } from "@/components/blog";
export const metadata = listMeta("en");
export default function Page() { return <BlogList locale="en" />; }
