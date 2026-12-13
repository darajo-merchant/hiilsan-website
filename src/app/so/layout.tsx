import { Document, pageMetadata } from "@/lib/document";
export { viewport } from "@/lib/document";

export const metadata = pageMetadata("so");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Document locale="so">{children}</Document>;
}