import { PageHero, Shell } from "@/components/Sections";
import { SystemStatus } from "@/components/SystemStatus";
import { copy } from "@/content/copy";
import { pages } from "@/content/pages";
import { innerMetadata } from "@/lib/document";

export const metadata = innerMetadata("en", "status");

export default function Page() {
  return (
    <Shell t={copy.en} locale="en" current="status">
      <PageHero title={pages.en.status.title} lead={pages.en.status.lead} />
      <SystemStatus locale="en" />
    </Shell>
  );
}
