import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";

export const metadata: Metadata = withSeo({
  title: "فاطمه رستمی | طراح و توسعه‌دهنده وب در شیراز",
  description: "فاطمه رستمی، توسعه‌دهنده وب در شیراز؛ طراحی و توسعه وب‌سایت‌های فروشگاهی، شرکتی و تجربه‌های تعاملی.",
  alternates: { canonical: "/", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
}, "fa", "/");

export default function HomePage() {
  return <Portfolio locale="fa" />;
}
