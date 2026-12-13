# Walkthrough layout

Saved 10 December 2026. The role sits above the step heading. Below 1024 px, the text and product screens share a single bordered card. The order reference stays plain and the status uses the existing brand colours. The payment and receipt sit side by side. This component expects the role fields in change 01. The CSS excerpt replaces the corresponding Follow one sale block in src/app/globals.css.

## src/components/FollowSale.tsx

```tsx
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
```

## src/app/globals.css

```css
/* Follow one sale */
.sale { padding-block: 56px; background: var(--surface); }
.sale__head .h2 { max-width: 19ch; text-wrap: balance; }
.sale__note { max-width: 48ch; margin-block-start: 12px; color: var(--muted); font-size: 16px; }
.sale__role { display: block; margin-bottom: 4px; font-size: 13px; font-weight: 600; letter-spacing: .04em; color: var(--hs-purple-600); }
.sale__steps { display: grid; gap: 48px; counter-reset: step; }
.sale__text { display: grid; grid-template-columns: 36px 1fr; gap: 16px; }
.sale__text p { margin-block-start: 8px; color: var(--muted); max-width: 34em; }
.sale__num {
  width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid var(--line-strong);
  display: grid; place-items: center; font-weight: 600; font-size: 15px; color: var(--ink);
  transition: background-color 300ms var(--ease), border-color 300ms var(--ease), color 300ms var(--ease);
}
.sale__fig {
  margin-block-start: 24px; padding: 20px; border-radius: var(--r-media);
  background: var(--canvas); border: 1px solid var(--line);
  display: grid; gap: 20px; justify-items: center;
}
.sale__fig > .strip { justify-self: stretch; }
.sale .shot-card { box-shadow: none; border: 1px solid var(--line); }
.fig-phones { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; width: 100%; max-width: 520px; }
.fig-pay { display: grid; gap: 16px; justify-items: center; width: 100%; max-width: 380px; }
.fig-pay__receipt { width: 100%; max-width: 260px; }
@media (min-width: 640px) {
  .fig-pay { grid-template-columns: 340fr 250fr; align-items: center; max-width: 620px; }
  .fig-pay__receipt { max-width: none; }
}
.fig-owner { display: grid; gap: 16px; width: 100%; max-width: 640px; }

/* The order strip: the same order number and amount on every step */
.strip {
  display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin: 0;
  font-size: 14px; color: var(--ink); font-variant-numeric: tabular-nums;
}
.strip__order { font-weight: 600; }
.strip__status {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: var(--r-chip);
  background: var(--surface); border: 1px solid var(--line); color: var(--ink); font-weight: 500;
}
.strip__status::before { content: ""; width: 8px; height: 8px; border-radius: 50%; background: var(--line-strong); }
.strip__status--1::before { background: var(--hs-purple-600); }
.strip__status--2::before { background: var(--hs-teal); }
.strip__status--3::before { background: var(--hs-teal-700); }
.sale .strip { justify-content: space-between; gap: 6px 12px; font-size: 13px; }
.sale .strip__status { padding: 3px 8px; background: var(--hs-purple-50); color: var(--hs-purple-900); border: 0; }
.sale .strip__status--2, .sale .strip__status--3 { background: var(--hs-teal-50); color: var(--hs-teal-700); }
@media (max-width: 1023px) {
  .sale__steps { gap: 24px; }
  .sale__step { overflow: hidden; border: 1px solid var(--line); border-radius: var(--r-card); }
  .sale__text { padding: clamp(16px, 4vw, 28px); gap: 12px; }
  .sale__num { background: var(--hs-purple-50); border-color: var(--hs-purple-100); color: var(--hs-purple-600); }
  .sale__step .sale__fig { margin: 0; padding: 16px; border: 0; border-top: 1px solid var(--line); border-radius: 0; gap: 16px; }
  .sale__fig--0 { background: var(--hs-purple-50); }
  .sale__fig--1 { background: var(--hs-teal-50); }
  .fig-phones { max-width: 410px; gap: 10px; }
  .fig-pay { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); align-items: center; max-width: 500px; gap: 10px; }
  .sale__fig .strip { border-bottom: 1px solid var(--line-strong); padding-bottom: 10px; }
}
```
