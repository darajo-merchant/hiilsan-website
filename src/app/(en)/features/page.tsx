import { FeaturesPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("en", "features");

export default function Page() {
  return <FeaturesPage locale="en" />;
}
