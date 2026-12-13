import { ContactPage } from "@/components/InnerPages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("en", "contact");

export default function Page() {
  return <ContactPage locale="en" />;
}
