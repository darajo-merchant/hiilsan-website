import type { Locale } from "@/content/copy";
import { copy } from "@/content/copy";
import { pageHref, pages } from "@/content/pages";
import { FollowSale } from "./FollowSale";
import { CustomerLogos } from "./CustomerLogos";
import { Showcase } from "./Showcase";
import { Arrow, Businesses, Cta, Faq, FeatureRows, More, Pricing, Problems, Shell, Steps } from "./Sections";

// The homepage: a short version of every inner page, each with a link to the full one.

export function HomePage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const p = pages[locale];

  const views = [
    { label: t.hero.dashboard, image: "/screens/hero-mockup-1502902b", alt: t.hero.shotAlt },
    { label: t.hero.till, image: "/screens/pos-mockup-9e92e241", alt: t.features.alt[0] },
  ];
  const sizes = "(min-width: 960px) min(54vw, 660px), calc(100vw - 32px)";

  return (
    <Shell t={t} locale={locale}>
      <section className="hero">
        <div className="container hero__in">
          <div className="hero__text">
            <p className="eyebrow">{t.hero.eyebrow}</p>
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
          </div>

          <fieldset className="hero-views">
            <legend className="sr-only">{t.hero.view}</legend>
            {views.map(({ label, image, alt }, index) => (
              <div key={image} className="hero-view">
                <input className="sr-only" type="radio" id={"product-view-" + index} name="product-view" defaultChecked={index === 0} />
                <label htmlFor={"product-view-" + index}>{label}</label>
                <picture>
                  <source type="image/avif" srcSet={image + "-960.avif 960w, " + image + "-1600.avif 1600w, " + image + "-2400.avif 2400w"} sizes={sizes} />
                  <img
                    src={image + "-960.webp"}
                    srcSet={image + "-960.webp 960w, " + image + "-1600.webp 1600w, " + image + "-2400.webp 2400w"}
                    sizes={sizes}
                    width={960}
                    height={640}
                    alt={alt}
                    fetchPriority={index === 0 ? "high" : "low"}
                  />
                </picture>
              </div>
            ))}
          </fieldset>
        </div>
      </section>

      <CustomerLogos locale={locale} />
      <FollowSale t={t.story} />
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
