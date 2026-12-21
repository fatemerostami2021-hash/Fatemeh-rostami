import BusinessCard from "@/components/business-card";
import { withSeo } from "@/lib/seo";
export const metadata = withSeo({ title: "Digital Business Card | Fatemeh Rostami", description: "Portfolio, services and contact details for Fatemeh Rostami." }, "en", "/business-card");
export default function Page() { return <BusinessCard locale="en"/>; }

