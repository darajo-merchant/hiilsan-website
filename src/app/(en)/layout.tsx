import { Document, pageMetadata } from "@/lib/document";
export { viewport } from "@/lib/document";

export const metadata = pageMetadata("en");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Document locale="en">{children}</Document>;
}