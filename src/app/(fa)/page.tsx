import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";

const base = withSeo({
  title: "فاطمه رستمی | طراحی سایت اختصاصی در شیراز و توسعه وب",
  description: "سئو، اتوماسیون و هوشمندسازی، طراحی سایت، ساخت ربات تلگرام، ویدیو تبلیغاتی و لوگو در شیراز با فاطمه رستمی.",
  alternates: { canonical: "/", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
}, "fa", "/");

// Link previews lead with the brand; the search title above stays unchanged.
const shareTitle = "Synaptic Web | سئو، اتوماسیون و طراحی سایت در شیراز";
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, title: shareTitle },
  twitter: { ...base.twitter, title: shareTitle },
};

export default function HomePage() {
  return <Portfolio locale="fa" />;
}
