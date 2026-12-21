import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";

export const metadata: Metadata = withSeo({
  title: "فاطمه رستمی | طراحی سایت اختصاصی در شیراز و توسعه وب",
  description: "فاطمه رستمی، طراح و توسعه‌دهنده وب در شیراز؛ طراحی سایت اختصاصی، فروشگاه اینترنتی، وب‌اپلیکیشن و اتوماسیون برای کسب‌وکارها.",
  alternates: { canonical: "/", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
}, "fa", "/");

export default function HomePage() {
  return <Portfolio locale="fa" />;
}
