import type { Metadata } from "next";
import { copy } from "@/content/copy";
import { legal, type LegalKey } from "@/content/legal";
import { englishMetadata } from "@/lib/document";
import { PageHero, Shell } from "./Sections";

// Privacy and terms on the website's own domain, in the same words as the app.
// The documents are in English only, so these pages live at /privacy/ and /terms/.

const description: Record<LegalKey, string> = {
  privacy: "What information Hiilsan keeps for the businesses that use it, why, who else sees it, and the choices you have.",
  terms: "The agreement between Hiilsan and each business that uses it: your account, payment, your records and support.",
};

export function legalMetadata(key: LegalKey): Metadata {
  const d = legal[key];
  return englishMetadata(`/${key}/`, `${d.title} | Hiilsan`, description[key]);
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
