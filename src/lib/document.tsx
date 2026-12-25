import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { Locale } from "@/content/copy";
import { copy } from "@/content/copy";
import { entry } from "@/content/entry";
import type { PageKey } from "@/content/pages";
import { PAGE_SLUG, pages } from "@/content/pages";
import { StructuredData } from "./structuredData";
import "../app/globals.css";

const uncut = localFont({
  src: "../fonts/UncutSans-VF.woff2",
  weight: "400 600",
  style: "normal",
  display: "swap",
  variable: "--font-uncut",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
});

export const SITE_URL = "https://hiilsans.com";

/** Address, title and picture shown when a link is shared on WhatsApp, Facebook or X. */
function shareCard(locale: Locale, path: string, title: string, description: string): Pick<Metadata, "openGraph" | "twitter"> {
  const image = { url: `/share/hiilsan-${locale}.jpg`, width: 1200, height: 630, alt: copy[locale].hero.title };
  return {
    openGraph: { type: "website", url: path, siteName: "Hiilsan", title, description, locale: locale === "en" ? "en_US" : "so_SO", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function pageMetadata(locale: Locale): Metadata {
  const t = copy[locale];
  const path = locale === "en" ? "/" : "/so/";
  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: path,
      languages: { en: "/", so: "/so/", "x-default": "/" },
    },
    ...shareCard(locale, path, t.meta.title, t.meta.description),
    // Bing Webmaster Tools ownership check (public by design).
    verification: { other: { "msvalidate.01": "E46E0AC663C1E739C134311E34245B0E" } },
    ...(locale === "so" ? { other: { google: "notranslate" } } : {}),
    icons: {
      icon: [
        { url: "/brand/hiilsan-favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/brand/hiilsan-favicon-64.png", sizes: "64x64", type: "image/png" },
      ],
      apple: "/brand/hiilsan-apple-touch-180.png",
    },
  };
}

/** Title, description and links for an inner page, on top of the layout's. */
export function innerMetadata(locale: Locale, key: PageKey): Metadata {
  const p = pages[locale][key];
  const slug = PAGE_SLUG[key];
  const path = locale === "en" ? `/${slug}/` : `/so/${slug}/`;
  const title = `${p.metaTitle} | Hiilsan`;
  return {
    title,
    description: p.metaDescription,
    alternates: { canonical: path, languages: { en: `/${slug}/`, so: `/so/${slug}/`, "x-default": `/${slug}/` } },
    ...shareCard(locale, path, title, p.metaDescription),
  };
}

/** The demo form: kept out of search, but its link gets shared. */
export function demoMetadata(locale: Locale): Metadata {
  const t = entry[locale];
  const path = locale === "en" ? "/demo/" : "/so/demo/";
  const title = `${t.demo} | Hiilsan`;
  return {
    title,
    description: t.demoCaption,
    robots: { index: false },
    alternates: { canonical: path, languages: { en: "/demo/", so: "/so/demo/", "x-default": "/demo/" } },
    ...shareCard(locale, path, title, t.demoCaption),
  };
}

/** A page that exists in English only, such as the privacy policy. */
export function englishMetadata(path: string, title: string, description: string): Metadata {
  return { title, description, alternates: { canonical: path }, ...shareCard("en", path, title, description) };
}

export const viewport: Viewport = { themeColor: "#492BA5" };

// Hides the hero order lines before first paint so they can build in.
// CSS shows them anyway after 2.5 s, or at once under reduced motion.
const boot = "document.documentElement.classList.add('js')";

export function Document({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    // The Somali pages are written in Somali on purpose: ask browsers not to auto-translate them.
    <html lang={locale} dir="ltr" className={uncut.variable} translate={locale === "so" ? "no" : undefined} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <StructuredData locale={locale} />
        {/* Cloudflare Web Analytics: visits and page views, no cookies. The token is public. */}
        {process.env.NODE_ENV === "production" && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token": "3c5cc2be7ad449b0a37bc296bb23a5be"}'
          />
        )}
        {children}
      </body>
    </html>
  );
}
