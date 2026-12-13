import { ContactPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("so", "contact");

export default function Page() {
  return <ContactPage locale="so" />;
}
