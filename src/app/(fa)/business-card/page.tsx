import CardChoices from "@/components/card-choices";
import { withSeo } from "@/lib/seo";
export const metadata = withSeo({ title: "انتخاب مقصد | فاطمه رستمی", description: "بازدید از وب‌سایت، مشاهده شماره کارت‌ها و کارت ویزیت دیجیتال." }, "fa", "/business-card");
export default function Page() { return <CardChoices locale="fa"/>; }
