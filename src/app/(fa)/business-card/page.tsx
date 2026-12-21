import BusinessCard from "@/components/business-card";
import { withSeo } from "@/lib/seo";
export const metadata = withSeo({ title: "کارت ویزیت دیجیتال | فاطمه رستمی", description: "معرفی، نمونه‌کارها و راه‌های ارتباط با فاطمه رستمی." }, "fa", "/business-card");
export default function Page() { return <BusinessCard locale="fa"/>; }

