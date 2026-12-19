import { withSeo } from "@/lib/seo";
import type { Metadata } from "next";
import ContactPage from "@/components/contact-page";
export const metadata: Metadata = withSeo({ title: "Contact | Fatemeh Rostami", description: "Contact Fatemeh Rostami in Shiraz about web design, software development, automation and digital solutions." }, "en", "/contact");
export default function Page(){return <ContactPage locale="en"/>;}
