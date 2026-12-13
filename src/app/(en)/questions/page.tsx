import { FaqPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("en", "faq");

export default function Page() {
  return <FaqPage locale="en" />;
}
