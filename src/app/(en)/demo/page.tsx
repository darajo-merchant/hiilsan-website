import { notFound } from "next/navigation";
import { EntryPreview } from "@/components/EntryPreview";
import { demoMetadata } from "@/lib/document";

export const metadata = demoMetadata("en");

export default function Page() {
  if (process.env.NEXT_PUBLIC_ENTRY_PREVIEW !== "1" && process.env.NEXT_PUBLIC_DEMO_INBOX !== "1") notFound();
  return <EntryPreview locale="en" mode="demo" />;
}
