import { PricingPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("en", "pricing");

export default function Page() {
  return <PricingPage locale="en" />;
}
