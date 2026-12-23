import { NewYearProvider } from "@/components/new-year";
import { headers } from "next/headers";
import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/dm-sans";
import localFont from "next/font/local";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import type { Metadata, Viewport } from "next";
import "../globals.css";

const headingFont = localFont({ src: "../../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2", weight: "200 900", display: "swap", variable: "--font-heading", adjustFontFallback: "Times New Roman" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fatemeh-rostami.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fatemeh Rostami | Web design, automation & optimization in Shiraz",
  description: "Fatemeh Rostami is a full-stack web developer in Shiraz, Iran, building e-commerce, corporate and interactive web experiences.",
  applicationName: "Fatemeh Rostami Portfolio",
  creator: "Fatemeh Rostami",
  alternates: { canonical: "/en", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
  openGraph: { images: [{ url: "/brand/social-preview.jpg", alt: "Fatemeh Rostami portfolio" }], type: "website", locale: "en_US", alternateLocale: ["fa_IR"], siteName: "Fatemeh Rostami", title: "Fatemeh Rostami | Web design, automation & optimization in Shiraz", description: "Web design and development for growing businesses in Shiraz, Iran and beyond.", url: "/en" },
  twitter: { images: ["/brand/social-preview.jpg"], card: "summary_large_image", title: "Fatemeh Rostami | Web design, automation & optimization in Shiraz", description: "E-commerce, corporate and interactive web experiences." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};
export const viewport: Viewport = { themeColor: "#0D2B21", width: "device-width", initialScale: 1 };
export default async function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-csp-nonce") ?? undefined;
  return <html lang="en" dir="ltr" className={headingFont.variable} suppressHydrationWarning><body><script nonce={nonce} dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}` }} /><NewYearProvider>{children}</NewYearProvider></body></html>;
}


