import { AnalyticsConsent } from "@/components/analytics-consent";
import { DeferredSynapseFx } from "@/components/deferred-synapse-fx";
import { PwaInstall } from "@/components/pwa-install";
import { NewYearProvider } from "@/components/new-year";
import { headers } from "next/headers";
import localFont from "next/font/local";
import type { Metadata, Viewport } from "next";
import "../globals.css";

const headingFont = localFont({ src: "../../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2", weight: "200 900", display: "swap", variable: "--font-heading", adjustFontFallback: "Times New Roman" });
const sansFont = localFont({ src: "../../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2", weight: "100 1000", display: "swap", variable: "--font-sans", adjustFontFallback: "Arial" });
const monoFont = localFont({ src: "../../../node_modules/@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2", weight: "400", display: "swap", variable: "--font-mono", adjustFontFallback: false });

const siteUrl = "https://www.synapticweb.ir";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fatemeh Rostami | Web design, automation & optimization in Shiraz",
  description: "Fatemeh Rostami is a full-stack web developer in Shiraz, Iran, building e-commerce, corporate and interactive web experiences.",
  applicationName: "Fatemeh Rostami Portfolio",
  creator: "Fatemeh Rostami",
  alternates: { canonical: "/en", languages: { "fa-IR": "/", en: "/en", "x-default": "/" } },
  openGraph: { images: [{ url: "/brand/synaptic-share-v3.jpg", alt: "Synaptic Web" }], type: "website", locale: "en_US", alternateLocale: ["fa_IR"], siteName: "Synaptic Web", title: "Fatemeh Rostami | Web design, automation & optimization in Shiraz", description: "Web design and development for growing businesses in Shiraz, Iran and beyond.", url: "/en" },
  twitter: { images: ["/brand/synaptic-share-v3.jpg"], card: "summary_large_image", title: "Fatemeh Rostami | Web design, automation & optimization in Shiraz", description: "E-commerce, corporate and interactive web experiences." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};
export const viewport: Viewport = { themeColor: "#0D2B21", width: "device-width", initialScale: 1 };
export default async function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-csp-nonce") ?? undefined;
  return <html lang="en" dir="ltr" className={`${headingFont.variable} ${sansFont.variable} ${monoFont.variable}`} suppressHydrationWarning><body><script nonce={nonce} dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=t==="light"||t==="dark"?t:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}` }} /><NewYearProvider>{children}</NewYearProvider><PwaInstall locale="en" /><DeferredSynapseFx locale="en" /><AnalyticsConsent locale="en" /></body></html>;
}
