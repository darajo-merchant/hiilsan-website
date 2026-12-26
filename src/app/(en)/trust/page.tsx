import { TrustPage } from "@/components/TrustPage";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("en", "trust");

export default function Page() {
  return <TrustPage locale="en" />;
}
