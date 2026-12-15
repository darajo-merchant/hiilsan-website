import type { MetadataRoute } from "next";
import { PAGE_SLUG, type PageKey } from "@/content/pages";
import { SITE_URL } from "@/lib/document";

export const dynamic = "force-static";

// Every page meant for search, in English and Somali. Demo, login and track are left out:
// they are marked noindex. Privacy and terms are English only.
export default function sitemap(): MetadataRoute.Sitemap {
  const pair = (en: string, so: string, priority: number): MetadataRoute.Sitemap => {
    const languages = { en: `${SITE_URL}${en}`, so: `${SITE_URL}${so}` };
    return [
      { url: `${SITE_URL}${en}`, changeFrequency: "monthly", priority, alternates: { languages } },
      { url: `${SITE_URL}${so}`, changeFrequency: "monthly", priority, alternates: { languages } },
    ];
  };
  const inner = (Object.keys(PAGE_SLUG) as PageKey[]).flatMap((key) =>
    pair(`/${PAGE_SLUG[key]}/`, `/so/${PAGE_SLUG[key]}/`, key === "pricing" || key === "features" ? 0.9 : 0.7),
  );

  return [
    ...pair("/", "/so/", 1),
    ...inner,
    { url: `${SITE_URL}/privacy/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms/`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
