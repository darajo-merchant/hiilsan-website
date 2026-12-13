import { HowPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("en", "how");

export default function Page() {
  return <HowPage locale="en" />;
}
