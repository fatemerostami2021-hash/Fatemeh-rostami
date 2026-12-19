import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import AboutPage from "@/components/about-page";
export const metadata: Metadata = withSeo({ title: "About | Fatemeh Rostami", description: "About Fatemeh Rostami, Shiraz-based web developer building custom software and business automation." }, "en", "/about");
export default function Page(){ return <AboutPage locale="en" />; }
