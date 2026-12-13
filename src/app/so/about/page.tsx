import { AboutPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("so", "about");

export default function Page() {
  return <AboutPage locale="so" />;
}
