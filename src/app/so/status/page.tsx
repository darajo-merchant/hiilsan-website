import { PageHero, Shell } from "@/components/Sections";
import { SystemStatus } from "@/components/SystemStatus";
import { copy } from "@/content/copy";
import { pages } from "@/content/pages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("so", "status");

export default function Page() {
  return (
    <Shell t={copy.so} locale="so" current="status">
      <PageHero title={pages.so.status.title} lead={pages.so.status.lead} />
      <SystemStatus locale="so" />
    </Shell>
  );
}
