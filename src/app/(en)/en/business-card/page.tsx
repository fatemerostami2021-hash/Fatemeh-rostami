import CardChoices from "@/components/card-choices";
import { withSeo } from "@/lib/seo";
export const metadata = withSeo({ title: "Connect | Fatemeh Rostami", description: "Visit the portfolio, view payment details or open the digital business card." }, "en", "/business-card");
export default function Page() { return <CardChoices locale="en"/>; }
