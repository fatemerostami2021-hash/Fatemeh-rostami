import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";

export const metadata: Metadata = withSeo({
  title: "فاطمه رستمی | طراحی سایت اختصاصی در شیراز و توسعه وب",
  description: "Synaptic Web؛ سئو، اتوماسیون و هوشمندسازی، طراحی سایت، ساخت ربات تلگرام، ویدیو تبلیغاتی و لوگو در شیراز با فاطمه رستمی.",
  alternates: { canonical: "/", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
}, "fa", "/");

export default function HomePage() {
  return <Portfolio locale="fa" />;
}
