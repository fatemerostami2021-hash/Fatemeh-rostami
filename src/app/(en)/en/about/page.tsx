import type { Metadata } from "next";
import AboutPage from "@/components/about-page";
export const metadata: Metadata = { title: "About | Fatemeh Rostami", description: "About Fatemeh Rostami, Shiraz-based web developer building custom software and business automation." };
export default function Page(){ return <AboutPage locale="en" />; }
