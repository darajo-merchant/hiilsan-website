import type { Copy, Locale } from "@/content/copy";
import type { ScreenName } from "@/content/screens";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Motion } from "./Motion";
import { SiteAssistant } from "./SiteAssistant";
import { Shot } from "./Shot";
import type { PageKey } from "@/content/pages";
import { plans as planData, usd } from "@/content/plans";
import { useId } from "react";

// Shared building blocks for the homepage and the inner pages.

export function Arrow() {
  return (
    <svg className="icon-dir" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Shell({ t, locale, current, children }: { t: Copy; locale: Locale; current?: PageKey; children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header t={t} locale={locale} current={current} />
      <main id="main">{children}</main>
      <Footer t={t} locale={locale} current={current} />
      <SiteAssistant locale={locale} />
      <Motion />
    </>
  );
}

/** The top of an inner page: one h1 and a short lead. */
export function PageHero({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <h1 className="display page-hero__title">{title}</h1>
        <p className="lead page-hero__lead">{lead}</p>
      </div>
    </section>
  );
}

/** A quiet "See all ..." link under a homepage section. */
export function More({ href, label }: { href: string; label: string }) {
  return (
    <p className="more" data-reveal>
      <a className="more__link" href={href}>
        {label}
        <Arrow />
      </a>
    </p>
  );
}

function Head({ id, title, lead, as = "h2" }: { id: string; title: string; lead?: string; as?: "h2" }) {
  const H = as;
  return (
    <div className="section__head" data-reveal>
      <H id={id} className="h2">
        {title}
      </H>
      {lead && <p className="section__lead">{lead}</p>}
    </div>
  );
}

export function Problems({ t }: { t: Copy }) {
  return (
    <section className="section" aria-labelledby="problems-title">
      <div className="container">
        <Head id="problems-title" title={t.problems.title} />
        <ul className="pairs" data-stagger>
          {t.problems.items.map((p) => (
            <li key={p.before} className="pair">
              <div className="pair__before">
                <span className="pair__label">{t.problems.beforeLabel}</span>
                <p>{p.before}</p>
              </div>
              <div className="pair__after">
                <span className="pair__label pair__label--brand">{t.problems.afterLabel}</span>
                <p>{p.after}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Till on a countertop terminal, mirrored (scripts/mockups/pos-composite.mjs with "236,33,1669,985" flip). New picture, new hash.
const POS_MOCKUP = "/screens/pos-mockup-43ab954e";
const rowShot: Record<string, ScreenName> = { credit: "credit", crm: "crm", insights: "dashboard" };

/** The till, edge to edge. The picture opens to the full width as it scrolls in (Motion.tsx). */
export function TillBanner({ t, points = true }: { t: Copy; points?: boolean }) {
  const i = t.features.rows.findIndex((r) => r.key === "sell");
  const r = t.features.rows[i];
  const set = (ext: string) => [960, 1600, 2400].map((x) => `${POS_MOCKUP}-${x}.${ext} ${x}w`).join(", ");
  return (
    <section id="sell" className="section showpiece" aria-labelledby="sell-title">
      <div className="container">
        <Head id="sell-title" title={r.title} lead={r.body} />
      </div>
      <div className="showpiece__pic" data-open>
        <picture>
          <source type="image/avif" srcSet={set("avif")} sizes="100vw" />
          <img src={`${POS_MOCKUP}-1600.webp`} srcSet={set("webp")} sizes="100vw" width={3000} height={2000} alt={t.features.alt[i]} loading="lazy" decoding="async" />
        </picture>
      </div>
      {points && (
        <div className="container">
          <ul className="showpiece__points">
            {r.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/** Every way to pay, by name, on the one dark band of the page. */
export function Payments({ t }: { t: Copy }) {
  return (
    <section className="pays" aria-labelledby="pays-title">
      <div className="container">
        <h2 id="pays-title" className="pays__title">
          {t.payments.title}
        </h2>
        <ul className="pays__names">
          {t.hero.methods.map((m) => (
            <li key={m}>{m}</li>
          ))}
          <li className="pays__more">{t.hero.more}</li>
        </ul>
        <p className="pays__lead">{t.payments.lead}</p>
      </div>
    </section>
  );
}

/** `wide`: one feature at full container width, text above the picture, without the points (homepage). */
export function FeatureRows({ t, only, title, more, wide = false }: { t: Copy; only?: string[]; title?: string; more?: React.ReactNode; wide?: boolean }) {
  // The till has its own full-width section (TillBanner).
  const rows = t.features.rows.map((r, i) => ({ r, i })).filter(({ r }) => (only ? only.includes(r.key) : r.key !== "sell"));
  return (
    <section id="features" className={wide ? "section rows--wide" : "section"} aria-label={title === "" ? rows[0].r.title : undefined} aria-labelledby={title === "" ? undefined : "features-title"}>
      <div className="container">
        {title !== "" && <Head id="features-title" title={title ?? t.features.title} />}
        <div className="rows">
          {rows.map(({ r, i }, n) => (
            <article key={r.key} className={n % 2 ? "row row--flip" : "row"} id={r.key}>
              <div className="row__text" data-reveal>
                {wide ? <h2 className="h2">{r.title}</h2> : <h3 className="h3 h3--lg">{r.title}</h3>}
                <p>{r.body}</p>
                {!wide && (
                  <ul className="checks">
                    {r.points.map((p) => (
                      <li key={p}>
                        <Check />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className={`row__visual row__visual--${r.key}`} data-reveal>
                <div className="frame">
                  <Shot name={rowShot[r.key]} alt={t.features.alt[i]} sizes={wide ? "(min-width: 1248px) 1200px, calc(100vw - 32px)" : "(min-width: 1024px) 680px, calc(100vw - 32px)"} />
                </div>
                {r.key === "credit" && <Shot name="statement" alt={t.features.statementAlt} sizes="(min-width: 1024px) 344px, 34vw" className="shot-card row__receipt" />}
              </div>
            </article>
          ))}
        </div>
        {more}
      </div>
    </section>
  );
}

export function MoreFeatures({ t, title }: { t: Copy; title?: string }) {
  return (
    <section className="section section--canvas" aria-labelledby="more-title">
      <div className="container">
        <Head id="more-title" title={title ?? t.more.title} />
        <ul className="cards cards--four" data-stagger>
          {t.more.items.map((m) => (
            <li key={m.title} className="card">
              <h3 className="h4">{m.title}</h3>
              <p>{m.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Businesses({ t, href, label }: { t: Copy; href: string; label: string }) {
  return (
    <section id="businesses" className="section" aria-labelledby="biz-title">
      <div className="container">
        <div className="biz__head">
          <h2 id="biz-title" className="h2">{t.businesses.title}</h2>
          <More href={href} label={label} />
        </div>
        <ul className="biz" data-stagger>
          {t.businesses.items.map((b) => (
            <li key={b.kind}>
              <a className="biz__card" href={href + "#" + b.kind} aria-labelledby={"biz-" + b.kind}>
                <div className="biz__copy">
                  <h3 id={"biz-" + b.kind} className="h3">{b.title}</h3>
                  <p>{b.body}</p>
                </div>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

// Plans and prices come from the app (src/content/plans.json). Both cycles are in
// the page; two radio buttons show one or the other with CSS, so it works without
// JavaScript, and the platform's chosen cycle is the one checked when the page is built.
// `compare` is the full version for the Pricing page; without it the cards show only the limits.
export function Pricing({ t, head = true, more, compare = false }: { t: Copy; head?: boolean; more?: React.ReactNode; compare?: boolean }) {
  const p = t.pricing;
  const id = useId().replace(/:/g, "");
  const { plans, popular, yearly_saving: saving, default_cycle: first } = planData;
  return (
    <section id="pricing" className="section" aria-labelledby={head ? "pricing-title" : undefined} aria-label={head ? undefined : p.title}>
      <div className="container">
        {head && <Head id="pricing-title" title={p.title} lead={p.lead} />}
        <div className="pricing">
          <input className="cyc__in cyc__in--m" type="radio" name={`cycle-${id}`} id={`${id}-m`} defaultChecked={first === "monthly"} />
          <input className="cyc__in cyc__in--y" type="radio" name={`cycle-${id}`} id={`${id}-y`} defaultChecked={first === "yearly"} />
          <div className="cyc">
            <label htmlFor={`${id}-m`}>{p.monthly}</label>
            <label htmlFor={`${id}-y`}>
              {p.yearly}
              {saving > 0 && <em>{fill(p.save, { n: saving })}</em>}
            </label>
          </div>
          <ul className="plans" data-stagger>
            {plans.map((plan) => {
              const top = plan.key === popular;
              const extra = p.extras[plan.key];
              return (
                <li key={plan.key} className={top ? "plan plan--popular" : "plan"}>
                  <div className="plan__top">
                    <h3 className="h3">{plan.name}</h3>
                    {top && <span className="plan__tag">{p.popular}</span>}
                  </div>
                  {extra && <p className="plan__blurb">{extra.blurb}</p>}
                  <div className="plan__cost">
                    <div className="plan__cycle plan__cycle--y">
                      <p className="plan__price">
                        <strong>{usd(plan.yearly)}</strong> <span>{p.per}</span>
                      </p>
                      <p className="plan__billed">{fill(p.billedYearly, { total: usd(plan.yearly * 12) })}</p>
                    </div>
                    <div className="plan__cycle plan__cycle--m">
                      <p className="plan__price">
                        <strong>{usd(plan.monthly)}</strong> <span>{p.per}</span>
                      </p>
                      <p className="plan__billed">{p.billedMonthly}</p>
                    </div>
                  </div>
                  {/* One button per cycle in the same spot; the toggle shows one. The demo form
                      opens with this plan and cycle already picked. */}
                  <div className="plan__go">
                    {(["yearly", "monthly"] as const).map((c) => (
                      <a key={c} className={(top ? "btn btn--primary" : "btn btn--secondary") + " plan__cta plan__cycle plan__cycle--" + c[0]}
                        href={t.links.demo.startsWith("/") ? `${t.links.demo}?plan=${plan.key}&cycle=${c}` : t.links.demo}>
                        {p.cta}
                      </a>
                    ))}
                  </div>
                  <ul className="checks plan__points">
                    {[fill(p.seats, { n: plan.seats }), ...(extra?.points ?? []).slice(0, compare ? undefined : 1)].map((pt) => (
                      <li key={pt}>
                        <Check />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
        {compare && (
          <div className="compare" data-reveal>
            <h3 className="h3">{p.compare.title}</h3>
            <div className="compare__scroll">
              <table className="compare__table">
                <thead>
                  <tr>
                    <th scope="col">{p.compare.feature}</th>
                    {plans.map((plan) => (
                      <th key={plan.key} scope="col" className={plan.key === popular ? "is-popular" : undefined}>
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">{p.compare.seats}</th>
                    {plans.map((plan) => (
                      <td key={plan.key} className="compare__num">{plan.seats}</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">{p.compare.branches.label}</th>
                    {plans.map((plan) => (
                      <td key={plan.key} className="compare__num">{p.compare.branches.values[plan.key] ?? "-"}</td>
                    ))}
                  </tr>
                  {p.compare.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {plans.map((plan) => (
                        <td key={plan.key}>
                          {row.on.includes(plan.key) ? (
                            <span className="compare__yes" aria-label={p.compare.yes}><Check /></span>
                          ) : (
                            <span className="compare__no" aria-label={p.compare.no}>-</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        )}
        {compare && (
          <div className="included" data-reveal>
            <h3 className="h4">{p.includedTitle}</h3>
            <ul className="included__list">
              {p.included.map((x) => (
                <li key={x}>
                  <Check />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        )}
        {more}
      </div>
    </section>
  );
}
export function Steps({ t }: { t: Copy }) {
  return (
    <section className="section section--canvas" aria-labelledby="steps-title">
      <div className="container">
        <Head id="steps-title" title={t.steps.title} />
        <ol className="steps" data-stagger>
          {t.steps.items.map((s, i) => (
            <li key={s.title} className="steps__item">
              <span className="steps__num">
                <span className="sr-only">{t.steps.label} </span>
                {i + 1}
              </span>
              <h3 className="h4">{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Faq({ t, items, title, more }: { t: Copy; items: { q: string; a: string }[]; title?: string; more?: React.ReactNode }) {
  return (
    <section id="faq" className="section" aria-labelledby={title === "" ? undefined : "faq-title"} aria-label={title === "" ? t.faq.title : undefined}>
      <div className={title === "" ? "container faq faq--solo" : "container faq"}>
        {title !== "" && <Head id="faq-title" title={title ?? t.faq.title} />}
        <div>
          <div className="faq__list" data-reveal>
            {items.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>
                  {f.q}
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          {more}
        </div>
      </div>
    </section>
  );
}

export function Cta({ t }: { t: Copy }) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta__box" data-reveal>
          <div className="cta__text">
            <h2 id="cta-title" className="h2">
              {t.cta.title}
            </h2>
            <p>{t.cta.body}</p>
          </div>
          <a className="btn btn--primary btn--lg" href={t.links.demo}>
            {t.cta.button}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

/** The value proposition: what the business's own customers get. */
export function Guests({ t }: { t: Copy }) {
  const g = t.guests;
  return (
    <section id="guests" className="section" aria-labelledby="guests-title">
      <div className="container">
        <Head id="guests-title" title={g.title} lead={g.lead} />
        <div className="stand">
          <article className="stand__panel stand__panel--table" data-reveal>
            <h3 className="h3 h3--lg">{g.table.title}</h3>
            <p className="stand__body">{g.table.body}</p>
            <ul className="stand__items">
              {g.table.items.map((x) => (
                <li key={x.title}>
                  <h4 className="h4">{x.title}</h4>
                  <p>{x.body}</p>
                </li>
              ))}
            </ul>
          </article>
          <article className="stand__panel" data-reveal>
            <h3 className="h3 h3--lg">{g.ahead.title}</h3>
            <p className="stand__body">{g.ahead.body}</p>
          </article>
          <article className="stand__panel" data-reveal>
            <h3 className="h3 h3--lg">{g.delivery.title}</h3>
            <p className="stand__body">{g.delivery.body}</p>
          </article>
          <article className="stand__panel stand__panel--points" data-reveal>
            <div className="stand__intro">
              <h3 className="h3 h3--lg">{g.points.title}</h3>
              <p className="stand__body">{g.points.body}</p>
            </div>
            <ul className="stand__items stand__items--four">
              {g.points.items.map((x) => (
                <li key={x.title}>
                  <h4 className="h4">{x.title}</h4>
                  <p>{x.body}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
