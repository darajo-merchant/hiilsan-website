import { FeaturesPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("so", "features");

export default function Page() {
  return <FeaturesPage locale="so" />;
}
