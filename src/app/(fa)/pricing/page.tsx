import { withSeo } from "@/lib/seo";
import { PricingPage, pricingMeta } from "@/components/pricing-page";
export const metadata = withSeo(pricingMeta("fa"), "fa", "/pricing");
export default function Page() { return <PricingPage locale="fa" />; }
