import type { Copy } from "@/content/copy";
import { Shot } from "./Shot";

// "Follow one sale": one real order (0778, Table 5, $2.63) moving from the
// waiter's phone to the cashier to the owner's branch total.
//
// Every step carries its own screens, so the section reads top to bottom on
// phones, without JavaScript and with reduced motion. On wide, tall screens
// Motion adds `sale--live`: the step screens hide and the pinned stage on the
// right plays the same screens as the captions scroll past.

function Strip({ t, status }: { t: Copy["story"]; status: number }) {
  return (
    <p className="strip">
      <span className="strip__order">{t.order}</span>
      <span className={`strip__status strip__status--${status}`}>{t.status[status]}</span>
    </p>
  );
}

export function FollowSale({ t }: { t: Copy["story"] }) {
  return (
    <section id="story" className="sale" aria-labelledby="sale-title">
      <div className="container">
        <div className="section__head sale__head">
          <p className="eyebrow">{t.eyebrow}</p>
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
                  <Strip t={t} status={i + 1} />
                  {i === 0 && (
                    <div className="fig-phones">
                      <Shot name="u-menu" alt={t.alt.cart} sizes="(min-width: 640px) 260px, 45vw" className="phone" />
                      <Shot name="u-order" alt={t.alt.sent} sizes="(min-width: 640px) 260px, 45vw" className="phone" />
                    </div>
                  )}
                  {i === 1 && (
                    <div className="fig-pay">
                      <Shot name="u-paid" alt={t.alt.paid} sizes="(min-width: 640px) 340px, 90vw" className="shot-card" />
                      <Shot name="u-receipt" alt={t.alt.receipt} sizes="(min-width: 640px) 250px, 70vw" className="shot-card fig-pay__receipt" />
                    </div>
                  )}
                  {i === 2 && (
                    <div className="fig-owner">
                      <Shot name="u-branch" alt={t.alt.after} sizes="(min-width: 1024px) 640px, 100vw" className="shot-card" />
                      <Shot name="u-recent" alt={t.alt.recent} sizes="(min-width: 1024px) 560px, 100vw" className="shot-card" />
                    </div>
                  )}
                </figure>
              </li>
            ))}
          </ol>
          </div>

          {/* Desktop stage. The same screens as above, so it is hidden from screen readers. */}
          <div className="sale__stage" aria-hidden="true">
            <div className="stage">
              <p className="strip strip--stage">
                <span className="strip__order">{t.order}</span>
                <span className="strip__statuses">
                  {t.status.map((st, i) => (
                    <span key={st} className={`strip__status strip__status--${i}`} data-status={i}>
                      {st}
                    </span>
                  ))}
                </span>
              </p>
              <div className="stage__body">
                <div className="pane pane--0" data-pane="0">
                  <Shot name="u-menu" alt="" sizes="260px" className="phone pane0__cart" />
                  <Shot name="u-order" alt="" sizes="260px" className="phone pane0__sent" />
                </div>
                <div className="pane pane--1" data-pane="1">
                  <Shot name="u-paid" alt="" sizes="330px" className="shot-card pane1__paid" />
                  <Shot name="u-receipt" alt="" sizes="245px" className="shot-card pane1__receipt" />
                </div>
                <div className="pane pane--2" data-pane="2">
                  <Shot name="u-branch" alt="" sizes="640px" className="shot-card pane2__branch" />
                  <Shot name="u-recent" alt="" sizes="560px" className="shot-card pane2__recent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
