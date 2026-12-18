/* eslint-disable @next/next/no-page-custom-font -- Google font links are defined in this root layout. */
import type { Metadata, Viewport } from "next";
import "../globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fatemeh-rostami.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fatemeh Rostami | Web design, automation & optimization in Shiraz",
  description: "Fatemeh Rostami is a full-stack web developer in Shiraz, Iran, building e-commerce, corporate and interactive web experiences.",
  applicationName: "Fatemeh Rostami Portfolio",
  creator: "Fatemeh Rostami",
  alternates: { canonical: "/en", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
  openGraph: { type: "website", locale: "en_US", alternateLocale: ["fa_IR"], siteName: "Fatemeh Rostami", title: "Fatemeh Rostami | Web design, automation & optimization in Shiraz", description: "Web design and development for growing businesses in Shiraz, Iran and beyond.", url: "/en" },
  twitter: { card: "summary_large_image", title: "Fatemeh Rostami | Web design, automation & optimization in Shiraz", description: "E-commerce, corporate and interactive web experiences." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};
export const viewport: Viewport = { themeColor: "#0D2B21", width: "device-width", initialScale: 1 };
export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500;600;700&family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"/></head><body><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}` }} />{children}</body></html>;
}


