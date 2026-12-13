import type { Locale } from "@/content/copy";
import { copy } from "@/content/copy";
import { pageHref, pages } from "@/content/pages";
import { FollowSale } from "./FollowSale";
import { CustomerLogos } from "./CustomerLogos";
import { Showcase } from "./Showcase";
import { HeroScene } from "./HeroScene";
import { Arrow, Businesses, Cta, Faq, FeatureRows, More, Pricing, Problems, Shell, Steps } from "./Sections";

// The homepage: a short version of every inner page, each with a link to the full one.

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
              <a className="btn btn--primary btn--lg" href={t.links.demo}>
                {t.hero.primary} <Arrow />
              </a>
              <a className="btn btn--secondary btn--lg" href="#story">
                {t.hero.secondary}
              </a>
            </div>
            <p className="hero__note">{t.hero.eyebrow}</p>
          </div>

          <HeroScene locale={locale} alt={t.hero.shotAlt} />
        </div>
      </section>

      <CustomerLogos locale={locale} />
      <FollowSale t={t.story} locale={locale} />
      <Showcase locale={locale} link={pageHref(locale, "features")} />
      <nav className="container feature-index" aria-label={t.nav.features}>
        <a id="sell" href={pageHref(locale, "features") + "#sell"}>{t.hero.till}</a>
        <a id="guests" href={pageHref(locale, "features") + "#guests"}>{t.guests.title}</a>
        <a href={pageHref(locale, "features") + "#restaurant-menu"}>{locale === "so" ? "Liiska cuntada" : "Restaurant menus"}</a>
      </nav>
      <Problems t={t} />
      <FeatureRows t={t} only={["credit", "tables"]} more={<More href={pageHref(locale, "features")} label={p.more.features} />} />
      <Businesses t={t} href={pageHref(locale, "businesses")} label={p.more.businesses} />
      <Pricing t={t} more={<More href={pageHref(locale, "pricing")} label={p.more.pricing} />} />
      <Steps t={t} />
      <Faq t={t} items={t.faq.items.slice(0, 3)} more={<More href={pageHref(locale, "faq")} label={p.more.faq} />} />
      <Cta t={t} />
    </Shell>
  );
}
