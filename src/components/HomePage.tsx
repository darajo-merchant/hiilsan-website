import type { Locale } from "@/content/copy";
import { copy } from "@/content/copy";
import { pageHref, pages } from "@/content/pages";
import { CustomerLogos } from "./CustomerLogos";
import { HeroScene } from "./HeroScene";
import { Journey } from "./Journey";
import { Businesses, Cta, Faq, Go, More, Pricing, Shell } from "./Sections";

// The homepage: the hero, one order followed through the business (Journey), then
// business types, prices, questions and the demo.

export function HomePage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const p = pages[locale];


  return (
    <Shell t={t} locale={locale}>
      <section className="hero">
        <div className="container hero__in">
          <div className="hero__text">
            <h1 className="display hero__title">{t.hero.title}</h1>
            <p className="lead hero__lead">{t.hero.lead}</p>
            <div className="actions hero__actions">
              <a className="btn btn--primary btn--lg btn--go" href={t.links.demo}>
                {t.hero.primary}
                <Go />
              </a>
              <a className="btn btn--secondary btn--lg btn--go" href="#story">
                {t.hero.secondary}
                <Go down />
              </a>
            </div>
          </div>

          <HeroScene locale={locale} alt={t.hero.shotAlt} />
        </div>
      </section>

      <CustomerLogos locale={locale} />
      <Journey t={t} locale={locale} />
      <Businesses t={t} locale={locale} href={pageHref(locale, "businesses")} label={p.more.businesses} />
      <Pricing t={t} more={<More href={pageHref(locale, "pricing")} label={p.more.pricing} />} />
      <Faq t={t} items={t.faq.items.slice(0, 3)} more={<More href={pageHref(locale, "faq")} label={p.more.faq} />} />
      <Cta t={t} />
    </Shell>
  );
}
