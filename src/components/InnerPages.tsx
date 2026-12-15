import { Showcase } from "./Showcase";
import { RestaurantMenu } from "./RestaurantMenu";
import type { Locale } from "@/content/copy";
import { CONTACT_EMAIL, copy, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/content/copy";
import { pageHref, pages } from "@/content/pages";
import { FollowSale } from "./FollowSale";
import { Arrow, Check, Cta, Guests, Faq, FeatureRows, More, MoreFeatures, PageHero, Pricing, Shell, Steps } from "./Sections";

export function HowPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const p = pages[locale];
  return (
    <Shell t={t} locale={locale} current="how">
      <PageHero title={p.how.title} lead={p.how.lead} />
      <FollowSale t={t.story} locale={locale} />
      <Steps t={t} />
      <Faq t={t} items={t.faq.items.slice(0, 3)} more={<More href={pageHref(locale, "faq")} label={p.more.faq} />} />
      <Cta t={t} />
    </Shell>
  );
}

export function FeaturesPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const p = pages[locale];
  return (
    <Shell t={t} locale={locale} current="features">
      <PageHero title={p.features.title} lead={p.features.lead} />
      <nav className="container feature-index" aria-label={p.features.metaTitle}>
        <a href="#demo-order">{t.hero.till}</a>
        <a href="#restaurant-menu">{locale === "so" ? "Liiska cuntada" : "Restaurant menus"}</a>
        <a href="#guests">{t.guests.title}</a>
        <a href="#credit">{locale === "so" ? "Deynta" : "Customer credit"}</a>
        <a href="#insights">{locale === "so" ? "Warbixinnada" : "Sales reports"}</a>
      </nav>
      <Showcase locale={locale} />
      <RestaurantMenu locale={locale} />
      <Guests t={t} />
      <FeatureRows t={t} title={p.features.ownTitle} />
      <MoreFeatures t={t} title={p.features.moreTitle} />
      <Cta t={t} />
    </Shell>
  );
}

export function BusinessesPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const p = pages[locale];
  return (
    <Shell t={t} locale={locale} current="businesses">
      <PageHero title={p.businesses.title} lead={p.businesses.lead} />
      <section className="section section--tight" aria-label={p.businesses.metaTitle}>
        <div className="container">
          <ul className="types" data-stagger>
            {p.businesses.types.map((b) => (
              <li key={b.title} id={b.id} className="type">
                <h2 className="h3">{b.title}</h2>
                <p className="type__body">{b.body}</p>
                <ul className="checks type__points">
                  {b.points.map((x) => (
                    <li key={x}>
                      <Check />
                      {x}
                    </li>
                  ))}
                </ul>
                {b.id === "restaurants" && <More href={pageHref(locale, "features") + "#restaurant-menu"} label={locale === "so" ? "Eeg sida liiska cuntadu u shaqeeyo" : "Explore the restaurant menu"} />}
              </li>
            ))}
          </ul>
          <More href={pageHref(locale, "features")} label={p.more.features} />
        </div>
      </section>
      <Cta t={t} />
    </Shell>
  );
}

export function PricingPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const p = pages[locale];
  return (
    <Shell t={t} locale={locale} current="pricing">
      <PageHero title={p.pricing.title} lead={p.pricing.lead} />
      <Pricing t={t} head={false} compare />
      <Steps t={t} />
      <Cta t={t} />
    </Shell>
  );
}

export function FaqPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const p = pages[locale];
  return (
    <Shell t={t} locale={locale} current="faq">
      <PageHero title={p.faq.title} lead={p.faq.lead} />
      <Faq t={t} items={[...t.faq.items, ...p.faq.extra]} title="" />
      <Cta t={t} />
    </Shell>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const a = pages[locale].about;
  const two = (n: number) => String(n + 1).padStart(2, "0");
  return (
    <Shell t={t} locale={locale} current="about">
      <PageHero title={a.title} lead={a.lead} />

      {/* The founder's story, told in chapters beside a sticky title. */}
      <section className="section section--tight story" aria-labelledby="story-title">
        <div className="container story__grid">
          <div className="story__aside">
            <h2 id="story-title" className="h2" data-reveal>
              {a.story.title}
            </h2>
            <ol className="story__index" aria-hidden="true">
              {a.story.chapters.map((c, i) => (
                <li key={c.title}>
                  <span>{two(i)}</span>
                  {c.title}
                </li>
              ))}
            </ol>
          </div>
          <div className="story__body">
            {a.story.chapters.map((c, i) => (
              <article key={c.title} className="story__chapter" data-reveal>
                <h3 className="story__moment">{c.moment}</h3>
                {c.body.map((x) => (
                  <p key={x}>{x}</p>
                ))}
              </article>
            ))}
            <figure className="story__quote" data-reveal>
              <blockquote>
                <p>{a.story.quote}</p>
              </blockquote>
              <figcaption>{a.story.quoteBy}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* What was seen at the counter, and the part of Hiilsan that answers it. */}
      <section className="section section--canvas" aria-labelledby="fixes-title">
        <div className="container">
          <div className="section__head" data-reveal>
            <h2 id="fixes-title" className="h2">
              {a.fixes.title}
            </h2>
            <p className="section__lead">{a.fixes.lead}</p>
          </div>
          <div className="fixes__head" aria-hidden="true">
            <span>{a.fixes.saw}</span>
            <span>{a.fixes.does}</span>
          </div>
          <ul className="fixes" data-stagger>
            {a.fixes.items.map((f) => (
              <li key={f.problem} className="fix">
                <div className="fix__saw">
                  <span className="fix__label">{a.fixes.saw}</span>
                  <p>{f.problem}</p>
                </div>
                <div className="fix__does">
                  <span className="fix__label">{a.fixes.does}</span>
                  <p>{f.answer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The name, set like a word being explained: the whole word, then its two halves. */}
      <section className="section" aria-labelledby="name-title">
        <div className="container name">
          <h2 id="name-title" className="h2" data-reveal>
            {a.name.title}
          </h2>
          <div className="name__body">
            <p className="name__word" data-reveal aria-hidden="true">
              {a.name.parts.map((w, i) => (
                <span key={w.word} className={i === 0 ? "name__half name__half--lead" : "name__half"}>
                  {i === 0 ? w.word : w.word.toLowerCase()}
                </span>
              ))}
            </p>
            <dl className="name__parts" data-stagger>
              {a.name.parts.map((w) => (
                <div key={w.word} className="name__part">
                  <dt>{w.word}</dt>
                  <dd>{w.meaning}</dd>
                </div>
              ))}
            </dl>
            <p className="name__text" data-reveal>
              {a.name.body}
            </p>
          </div>
        </div>
      </section>
      <section className="section section--canvas" aria-labelledby="values-title">
        <div className="container">
          <div className="section__head" data-reveal>
            <h2 id="values-title" className="h2">
              {a.values.title}
            </h2>
          </div>
          <ul className="cards cards--four" data-stagger>
            {a.values.items.map((v) => (
              <li key={v.title} className="card">
                <h3 className="h4">{v.title}</h3>
                <p>{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="founder-title">
        <div className="container split">
          <div data-reveal>
            <h2 id="founder-title" className="h2">
              {a.founder.title}
            </h2>
            <div className="founder">
              <p className="founder__name">{a.founder.name}</p>
              <p className="founder__role">{a.founder.role}, Hiilsan</p>
              <p className="founder__role">{a.founder.place}</p>
            </div>
          </div>
          <div className="split__body" data-reveal>
            {a.founder.body.map((x) => (
              <p key={x}>{x}</p>
            ))}
            <p className="founder__ask">{a.founder.ask}</p>
            <div>
              <a className="btn btn--primary" href={t.links.demo}>
                {t.pricing.cta}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--canvas" aria-labelledby="next-title">
        <div className="container split">
          <h2 id="next-title" className="h2" data-reveal>
            {a.next.title}
          </h2>
          <div className="split__body" data-reveal>
            <p className="split__quote">{a.next.body}</p>
            <More href={pageHref(locale, "how")} label={pages[locale].more.how} />
          </div>
        </div>
      </section>
      <Cta t={t} />
    </Shell>
  );
}
export function ContactPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const c = pages[locale].contact;
  const ways = [
    { key: "whatsapp", ...c.whatsapp, value: WHATSAPP_DISPLAY, href: WHATSAPP_URL, external: true, primary: true },
    { key: "email", ...c.email, value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, external: false, primary: false },
    { key: "demo", ...c.demo, value: "", href: t.links.demo, external: false, primary: false },
  ];
  return (
    <Shell t={t} locale={locale} current="contact">
      <PageHero title={c.title} lead={c.lead} />
      <section className="section section--tight" aria-label={c.title}>
        <div className="container">
          <ul className="ways" data-stagger>
            {ways.map((w) => (
              <li key={w.key} className="way">
                <h2 className="h4">{w.title}</h2>
                {w.value && (
                  <p className="way__value" dir="ltr">
                    {w.value}
                  </p>
                )}
                <p className="way__body">{w.body}</p>
                <a
                  className={w.primary ? "btn btn--primary way__cta" : "btn btn--secondary way__cta"}
                  href={w.href}
                  {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {w.action}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
          <p className="ways__note">{c.language}</p>
        </div>
      </section>
    </Shell>
  );
}
