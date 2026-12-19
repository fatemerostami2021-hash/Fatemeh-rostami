import { withSeo } from "@/lib/seo";
import { PricingPage, pricingMeta } from "@/components/pricing-page";
export const metadata = withSeo(pricingMeta("en"), "en", "/pricing");
export default function Page() { return <PricingPage locale="en" />; }
