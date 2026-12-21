import YaldaExperience from "@/components/yalda-experience";
import { withSeo } from "@/lib/seo";
import "./yalda.css";

export const metadata = withSeo({ title: "شب یلدا | فال حافظ", description: "امشب رو مهمون حافظ باش و فال امشبت را بگیر." }, "fa", "/yalda");
export default function Page() {
  return <YaldaExperience/>;
}
