import { notFound } from "next/navigation";
import { EntryPreview } from "@/components/EntryPreview";

export const metadata = { title: "Open the app | Hiilsan", robots: { index: false } };

export default function Page() {
  if (process.env.NEXT_PUBLIC_ENTRY_PREVIEW !== "1") notFound();
  return <EntryPreview locale="en" mode="login" />;
}
