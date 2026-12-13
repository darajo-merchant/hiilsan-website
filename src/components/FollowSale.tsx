import type { Copy, Locale } from "@/content/copy";
import { SaleDemo } from "./SaleDemo";

export function FollowSale({ t, locale }: { t: Copy["story"]; locale: Locale }) {
  return (
    <section id="story" className="sale" aria-labelledby="sale-title">
      <div className="container">
        <div className="section__head sale__head">
          <h2 id="sale-title" className="h2">
            {t.title}
          </h2>
          <p className="sale__note">{t.note}</p>
        </div>

        <div className="sale__grid">
          <div className="sale__list">
          <span className="sale__rail" aria-hidden="true">
            <span className="sale__rail-fill" />
          </span>
          <ol className="sale__steps">
            {t.steps.map((s, i) => (
              <li key={s.title} className="sale__step" data-step={i}>
                <div className="sale__text">
                  <span className="sale__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <span className="sale__role">{s.role}</span>
                    <h3 className="h3">{s.title}</h3>
                    <div className="sale__body">
                      <p>{s.body}</p>
                    </div>
                  </div>
                </div>
                <figure className={`sale__fig sale__fig--${i}`}>
                  <SaleDemo step={i} locale={locale} order={t.order} status={t.status} />
                </figure>
              </li>
            ))}
          </ol>
          </div>

          <div className="sale__stage">
            <div className="stage">
              <div className="stage__body">
                {t.steps.map((s, i) => (
                  <div key={s.role} className={"pane pane--" + i} data-pane={i}>
                    <SaleDemo step={i} locale={locale} order={t.order} status={t.status} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
