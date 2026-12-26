import type { Locale } from "@/content/copy";
import { APP_URL, copy } from "@/content/copy";
import { pageHref, pages } from "@/content/pages";
import { Arrow, Cta, PageHero, Shell } from "./Sections";
import s from "./TrustPage.module.css";

/**
 * How records are looked after. Every line here is a promise: it must match the
 * privacy policy and what the live server does. No technical detail that would
 * help an attacker, and nothing about any client.
 */
export function TrustPage({ locale }: { locale: Locale }) {
  const p = pages[locale].trust;
  const links = [
    { href: pageHref(locale, "status"), ...p.see.status },
    { href: `${APP_URL}/whats-new?lang=${locale}`, ...p.see.news },
    { href: `${APP_URL}/help?lang=${locale}`, ...p.see.help },
    { href: "/privacy/", ...p.see.privacy },
  ];
  return (
    <Shell t={copy[locale]} locale={locale} current="trust">
      <PageHero title={p.title} lead={p.lead} />
      <section className="section section--tight" aria-label={p.metaTitle}>
        <div className="container">
          <dl className={s.list}>
            {p.items.map((x) => (
              <div key={x.title} className={s.row}>
                <dt>{x.title}</dt>
                <dd>{x.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section section--canvas" aria-labelledby="see-title">
        <div className="container">
          <h2 id="see-title" className="h2">
            {p.see.title}
          </h2>
          <ul className={s.links}>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>
                  <span>
                    <b>{l.label}</b>
                    <span>{l.body}</span>
                  </span>
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Cta t={copy[locale]} />
    </Shell>
  );
}
