import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import AboutPage from "@/components/about-page";
export const metadata: Metadata = withSeo({ title: "درباره ما | فاطمه رستمی", description: "درباره فاطمه رستمی، توسعه‌دهنده وب در شیراز و خدمات طراحی، توسعه نرم‌افزار و اتوماسیون کسب‌وکار." }, "fa", "/about");
export default function Page(){ return <AboutPage />; }
