import { ArticlesPage, listMeta } from "@/components/articles";
export const metadata = listMeta("en");
export default function Page() { return <ArticlesPage locale="en" />; }
