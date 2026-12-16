import type { Metadata } from "next";
import AboutPage from "@/components/about-page";
export const metadata: Metadata = { title: "درباره ما | فاطمه رستمی", description: "درباره فاطمه رستمی، توسعه‌دهنده وب در شیراز و خدمات طراحی، توسعه نرم‌افزار و اتوماسیون کسب‌وکار." };
export default function Page(){ return <AboutPage />; }
