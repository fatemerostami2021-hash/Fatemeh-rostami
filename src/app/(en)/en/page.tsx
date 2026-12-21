import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";

export const metadata: Metadata = withSeo({
  title: "Fatemeh Rostami | Custom Web Design & Development in Shiraz",
  description: "Fatemeh Rostami is a web designer and developer in Shiraz, building custom websites, online stores, web applications and business automation.",
  alternates: { canonical: "/en", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
}, "en", "/");

export default function EnglishHomePage() {
  return <Portfolio locale="en" />;
}
