import type { Metadata } from "next";
import { PageHero, Shell } from "@/components/Sections";
import { copy } from "@/content/copy";
import { homeHref, pageHref } from "@/content/pages";
import { Document } from "@/lib/document";

export const metadata: Metadata = {
  title: "Page not found | Hiilsan",
  icons: { icon: "/brand/hiilsan-favicon-32.png" },
};

// Any address the site doesn't have. The visitor may have come from either language.
export default function NotFound() {
  const t = copy.en;
  return (
    <Document locale="en">
      <Shell t={t} locale="en">
        <PageHero title="We can’t find that page" lead="The link may be old or mistyped. Start again from the home page, or message us and we’ll help." />
        <section className="section section--tight">
          <div className="container actions">
            <a className="btn btn--primary btn--lg" href={homeHref("en")}>Go to the home page</a>
            <a className="btn btn--secondary btn--lg" href={homeHref("so")} lang="so">Bogga hore ee Soomaaliga</a>
            <a className="btn btn--secondary btn--lg" href={pageHref("en", "contact")}>{t.nav.contact}</a>
          </div>
        </section>
      </Shell>
    </Document>
  );
}
