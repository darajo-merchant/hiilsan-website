import { notFound } from "next/navigation";
import { EntryPreview } from "@/components/EntryPreview";

export const metadata = { title: "Ballanso tijaabo | Hiilsan", robots: { index: false } };

export default function Page() {
  if (process.env.NEXT_PUBLIC_ENTRY_PREVIEW !== "1" && process.env.NEXT_PUBLIC_DEMO_INBOX !== "1") notFound();
  return <EntryPreview locale="so" mode="demo" />;
}
