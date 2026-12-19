/* eslint-disable @next/next/no-page-custom-font -- Google font links are defined in this root layout. */
import type { Metadata, Viewport } from "next";
import "../globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fatemeh-rostami.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "فاطمه رستمی | طراحی، اتوماسیون و بهینه‌سازی وبسایت در شیراز", template: "%s | فاطمه رستمی" },
  description: "فاطمه رستمی، توسعه‌دهنده فول‌استک در شیراز؛ طراحی و توسعه وب‌سایت‌های فروشگاهی، شرکتی و تجربه‌های دیجیتال.",
  applicationName: "Fatemeh Rostami Portfolio",
  creator: "Fatemeh Rostami",
  alternates: { canonical: "/", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
  openGraph: { type: "website", locale: "fa_IR", alternateLocale: ["en_US"], siteName: "Fatemeh Rostami", title: "فاطمه رستمی | طراحی، اتوماسیون و بهینه‌سازی وبسایت در شیراز", description: "توسعه و طراحی تجربه‌های وب برای کسب‌وکارها در شیراز و سراسر ایران.", url: "/" },
  twitter: { card: "summary_large_image", title: "فاطمه رستمی | طراحی، اتوماسیون و بهینه‌سازی وبسایت در شیراز", description: "طراحی و توسعه وب‌سایت‌های فروشگاهی، شرکتی و تجربه‌های دیجیتال." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};
export const viewport: Viewport = { themeColor: "#0D2B21", width: "device-width", initialScale: 1 };
export default function PersianLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa-IR" dir="rtl" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"/></head><body><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}` }} />{children}</body></html>;
}


