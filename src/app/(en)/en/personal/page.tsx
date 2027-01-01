import { PersonalPage } from "@/components/personal-page";
export const metadata = { title: "My personal space | Fatemeh Rostami", alternates: { canonical: "/en/personal", languages: { "fa-IR": "/personal", en: "/en/personal", "x-default": "/personal" } } };
export default function Page() { return <PersonalPage locale="en"/>; }
