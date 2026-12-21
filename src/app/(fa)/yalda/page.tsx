import { redirect } from "next/navigation";
import YaldaExperience from "@/components/yalda-experience";
import { withSeo } from "@/lib/seo";
import { YALDA_EXPIRES_AT } from "@/lib/yalda-window";
import "./yalda.css";

export const dynamic = "force-dynamic";
export const metadata = withSeo({ title: "شب یلدا | فال حافظ", description: "امشب رو مهمون حافظ باش و فال امشبت را بگیر." }, "fa", "/yalda");
export default function Page() {
  if (Date.now() >= Date.parse(YALDA_EXPIRES_AT)) redirect("/");
  return <YaldaExperience expiresAt={YALDA_EXPIRES_AT}/>;
}
