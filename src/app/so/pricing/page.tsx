import { PricingPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("so", "pricing");

export default function Page() {
  return <PricingPage locale="so" />;
}
