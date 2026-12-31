import { AnalyticsConsent } from "@/components/analytics-consent";
import { DeferredSynapseFx } from "@/components/deferred-synapse-fx";
import { PwaInstall } from "@/components/pwa-install";
import { NewYearProvider } from "@/components/new-year";
import localFont from "next/font/local";
import { headers } from "next/headers";
import type { Metadata, Viewport } from "next";
import "../globals.css";

const persianFont = localFont({ src: "../../../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-arabic-wght-normal.woff2", weight: "100 900", display: "swap", variable: "--font-persian", adjustFontFallback: "Arial" });
const sansFont = localFont({ src: "../../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2", weight: "100 1000", display: "swap", variable: "--font-sans", adjustFontFallback: "Arial" });
const monoFont = localFont({ src: "../../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2", weight: "400", display: "swap", variable: "--font-mono", adjustFontFallback: false });

const siteUrl = "https://www.synapticweb.ir";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "فاطمه رستمی | طراحی، اتوماسیون و بهینه‌سازی وبسایت در شیراز", template: "%s | فاطمه رستمی" },
  description: "فاطمه رستمی، توسعه‌دهنده فول‌استک در شیراز؛ طراحی و توسعه وب‌سایت‌های فروشگاهی، شرکتی و تجربه‌های دیجیتال.",
  applicationName: "Fatemeh Rostami Portfolio",
  creator: "Fatemeh Rostami",
  alternates: { canonical: "/", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
  openGraph: { images: [{ url: "/brand/synaptic-share-v3.jpg", alt: "Synaptic Web" }], type: "website", locale: "fa_IR", alternateLocale: ["en_US"], siteName: "Synaptic Web", title: "فاطمه رستمی | طراحی، اتوماسیون و بهینه‌سازی وبسایت در شیراز", description: "توسعه و طراحی تجربه‌های وب برای کسب‌وکارها در شیراز و سراسر ایران.", url: "/" },
  twitter: { images: ["/brand/synaptic-share-v3.jpg"], card: "summary_large_image", title: "فاطمه رستمی | طراحی، اتوماسیون و بهینه‌سازی وبسایت در شیراز", description: "طراحی و توسعه وب‌سایت‌های فروشگاهی، شرکتی و تجربه‌های دیجیتال." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};
export const viewport: Viewport = { themeColor: "#0D2B21", width: "device-width", initialScale: 1 };
export default async function PersianLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-csp-nonce") ?? undefined;
  return <html lang="fa-IR" dir="rtl" className={`${persianFont.variable} ${sansFont.variable} ${monoFont.variable}`} suppressHydrationWarning><body><script nonce={nonce} dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}` }} /><NewYearProvider>{children}</NewYearProvider><PwaInstall locale="fa" /><DeferredSynapseFx locale="fa" /><AnalyticsConsent locale="fa" /></body></html>;
}
