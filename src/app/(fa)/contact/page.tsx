import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import ContactPage from "@/components/contact-page";
export const metadata: Metadata = withSeo({ title: "تماس با ما | فاطمه رستمی", description: "برای طراحی وب‌سایت، توسعه نرم‌افزار، اتوماسیون و راهکارهای دیجیتال با فاطمه رستمی در شیراز گفت‌وگو کنید." }, "fa", "/contact");
export default function Page(){return <ContactPage/>;}
