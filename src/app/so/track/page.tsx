import { RequestTracking } from "@/components/RequestTracking";

export const metadata = {
  title: "La soco codsigaaga | Hiilsan",
  robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
  alternates: null,
};

export default function Page() {
  return <RequestTracking locale="so" />;
}
