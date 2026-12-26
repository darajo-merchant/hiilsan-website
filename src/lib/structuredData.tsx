import type { Locale } from "@/content/copy";
import { CONTACT_EMAIL, copy } from "@/content/copy";
import plans from "@/content/plans.json";
import { SOCIALS } from "@/content/socials";

const SITE_URL = "https://hiilsans.com";

/**
 * Labels for search engines (schema.org): who Hiilsan is, what the software is and what it
 * costs. Prices come from plans.json (sent by the app), never typed here.
 */
export function StructuredData({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const monthly = plans.plans.map((p) => p.monthly / 100);
  const org = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: "Hiilsan",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/hiilsan-app-icon-512.png`,
    email: CONTACT_EMAIL,
    sameAs: SOCIALS.map((s) => s.href),
    founder: { "@type": "Person", name: "Shuceyb Ali Abdinor" },
    address: { "@type": "PostalAddress", addressLocality: "Mogadishu", addressCountry: "SO" },
    contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+252619501054", email: CONTACT_EMAIL, availableLanguage: ["en", "so"] },
  };
  const app = {
    "@type": "SoftwareApplication",
    name: "Hiilsan",
    url: `${SITE_URL}${locale === "en" ? "/" : "/so/"}`,
    description: t.meta.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: ["en", "so"],
    publisher: { "@id": `${SITE_URL}/#org` },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: plans.currency,
      lowPrice: Math.min(...monthly),
      highPrice: Math.max(...monthly),
      offerCount: plans.plans.length,
    },
  };
  const site = {
    "@type": "WebSite",
    name: "Hiilsan",
    url: `${SITE_URL}/`,
    inLanguage: locale,
    publisher: { "@id": `${SITE_URL}/#org` },
  };
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": [org, app, site] }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
