import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";

export const metadata: Metadata = {
  title: "Fatemeh Rostami | Web Developer in Shiraz",
  description: "Fatemeh Rostami is a web developer in Shiraz, Iran, building e-commerce, corporate and interactive web experiences.",
  alternates: { canonical: "/en", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
};

export default function EnglishHomePage() {
  return <Portfolio locale="en" />;
}
