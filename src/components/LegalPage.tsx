import type { Metadata } from "next";
import { copy } from "@/content/copy";
import { legal, type LegalKey } from "@/content/legal";
import { PageHero, Shell } from "./Sections";

// Privacy and terms on the website's own domain, in the same words as the app.
// The documents are in English only, so these pages live at /privacy/ and /terms/.

export function legalMetadata(key: LegalKey): Metadata {
  const d = legal[key];
  return {
    title: `${d.title} | Hiilsan`,
    alternates: { canonical: `/${key}/` },
  };
}

export function LegalPage({ doc }: { doc: LegalKey }) {
  const t = copy.en;
  const d = legal[doc];
  return (
    <Shell t={t} locale="en">
      <PageHero title={d.title} lead={d.effective} />
      <section className="section section--tight">
        <div className="container">
          <article className="legal" dangerouslySetInnerHTML={{ __html: d.html }} />
        </div>
      </section>
    </Shell>
  );
}
