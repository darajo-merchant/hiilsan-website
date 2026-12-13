import { HowPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("so", "how");

export default function Page() {
  return <HowPage locale="so" />;
}
