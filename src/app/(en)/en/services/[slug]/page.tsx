import { ServicePage, serviceMeta, serviceParams, type Props } from "@/components/service-page";
export const dynamicParams = false;
export const generateStaticParams = serviceParams;
export const generateMetadata = ({ params }: Props) => serviceMeta(params, "en");
export default function Page({ params }: Props) { return <ServicePage params={params} locale="en" />; }
