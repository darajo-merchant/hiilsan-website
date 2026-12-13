import { AboutPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("en", "about");

export default function Page() {
  return <AboutPage locale="en" />;
}
