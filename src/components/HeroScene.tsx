"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/copy";
import { heroScene } from "@/content/heroScene";
import { Shot } from "./Shot";
import s from "./HeroScene.module.css";

const week = [620, 540, 690, 650, 720, 910, 730];
const peak = Math.max(...week);

// The tip is positioned by its target, so it stays aligned in both languages.
function DemoPointer() {
  return (
    <span className={s.pointer} aria-hidden="true">
      <svg viewBox="0 0 24 28" fill="currentColor" stroke="white" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M2 2 21 15.5 12.6 16.3 9 24 Z" />
      </svg>
    </span>
  );
}

export function HeroScene({ locale, alt }: { locale: Locale; alt: string }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [automatic, setAutomatic] = useState(true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(root.current!);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const t = heroScene[locale];
  const { invoice, quotation, statement, report } = t;
  const doc = [invoice, quotation, statement, report][active];
  const details = [invoice.customer, quotation.customer, statement.customer, report.total];
  const highlights = [invoice.no, quotation.no, statement.rows[1][1], "$" + peak];
  const amounts = [invoice.total, quotation.total, statement.balanceValue, report.total];
  const items = active === 0 ? invoice.items : t.quoteItems;

  return (
    <figure ref={root} className={s.scene} aria-label={t.label}
      data-auto={automatic} data-visible={visible}>
      <div className={s.frame}>
        <div className={s.backdrop}>
          <Shot name="hero" alt={alt} eager sizes="(min-width: 960px) 56vw, 100vw" />
        </div>
        <div className={s.stage} key={active}>
          <article className={s.doc}>
            <header><span aria-hidden="true" /></header>
            <strong>
              {t.tabs[active]}
              {active < 3 && (
                <span className={s.action} aria-hidden="true">
                  <span>{t.actions[active]}</span>
                  <DemoPointer />
                </span>
              )}
            </strong>
            <p>{"customer" in doc ? doc.customer : report.label}</p>
            {active < 2 && items.map(([name, value]) => (
              <div className={s.row} key={name}><span>{name}</span>{value}</div>
            ))}
            {active === 2 && statement.rows.map(([date, value], i) => (
              <div className={s.row} key={date}><span>{date}</span><span>{t.entries[i]}</span>{value}</div>
            ))}
            {active === 3 && (
              <div className={s.chart}>
                {week.map((value, i) => (
                  <span key={i}>
                    <i data-peak={value === peak} style={{ height: value / peak * 76 + "%", animationDelay: (0.32 + i * 0.05) + "s" }}>
                      {value === peak && <DemoPointer />}
                    </i>
                    {report.days[i]}
                  </span>
                ))}
              </div>
            )}
            <footer>{active === 2 ? statement.balance : t.total}<b>{amounts[active]}</b></footer>
          </article>
          <div className={s.notice}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12 4 4 8-9" /></svg>
            <div><b>{active === 0 ? t.paid.label : doc.label}</b><p>{details[active]}</p></div>
          </div>
          <div className={s.detail}>
            <span>{[invoice.label, quotation.state, t.entries[1], report.note][active]}</span>
            <b>{highlights[active]}</b>
          </div>
        </div>
      </div>
      <div className={s.tabs} role="group" aria-label={t.examples}>
        {t.tabs.map((label, i) => (
          <button key={i} type="button" aria-pressed={active === i}
            onClick={() => { setAutomatic(false); setActive(i); }}>
            {label}
            {active === i && <span onAnimationEnd={() => {
              if (automatic) setActive((i + 1) % t.tabs.length);
            }} />}
          </button>
        ))}
        <button className={s.toggle} type="button" aria-label={automatic ? t.pause : t.play}
          onClick={() => setAutomatic(!automatic)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d={automatic ? "M4 3h3v10H4zM9 3h3v10H9z" : "M4 2l10 6-10 6z"} />
          </svg>
        </button>
      </div>
    </figure>
  );
}
