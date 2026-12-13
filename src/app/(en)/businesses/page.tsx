import { BusinessesPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("en", "businesses");

export default function Page() {
  return <BusinessesPage locale="en" />;
}
