"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Locale } from "@/content/copy";
import { heroScene } from "@/content/heroScene";
import { Shot } from "./Shot";
import s from "./HeroScene.module.css";

// Sales per day for the sample report; they add up to the $4,860 shown.
const week = [620, 540, 690, 650, 720, 910, 730];
const ENTER = 1.2;  // seconds for a card to turn in and settle
const HOLD = 3.8;   // seconds it stays, drifting slowly
const EXIT = 0.65;

// The home hero: the real dashboard behind, and the documents Hiilsan makes
// (invoice, quotation, statement, report) turning in one after another, each
// with the notification that goes with it.
export function HeroScene({ locale, alt }: { locale: Locale; alt: string }) {
  const t = heroScene[locale];
  const [active, setActive] = useState(0);
  const root = useRef<HTMLElement>(null);
  const go = useRef<(i: number, manual: boolean) => void>(() => {});

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const q = gsap.utils.selector(el);
    const stages = q("[data-scene]") as HTMLElement[];
    const fills = q("[data-fill]") as HTMLElement[];
    const part = (i: number, sel: string) => stages[i].querySelectorAll(sel);
    let current = 0;
    let auto = true;
    let tl: gsap.core.Timeline | null = null;
    let onScreen = true;

    gsap.set(stages, { autoAlpha: 0 });
    gsap.set(stages[0], { autoAlpha: 1 });
    gsap.set(part(0, "[data-toast]"), { autoAlpha: 0 });
    const drift = gsap.to(q("[data-backdrop]"), {
      scale: 1.045, xPercent: -2.5, yPercent: -1.5, duration: 16, ease: "sine.inOut", yoyo: true, repeat: -1,
    });

    function enter(tl: gsap.core.Timeline, i: number, first: boolean, at: number) {
      const card = part(i, "[data-card]");
      tl.set(stages[i], { autoAlpha: 1 }, at);
      if (first) {
        // Already on screen from the server render: turn it into place without hiding it.
        tl.fromTo(card, { rotationY: -14, rotationX: 6 }, { rotationY: 0, rotationX: 0, duration: ENTER, ease: "power3.out" }, at);
      } else {
        tl.fromTo(card,
          { rotationY: -32, rotationX: 12, z: -200, x: -28, y: 28 },
          { rotationY: 0, rotationX: 0, z: 0, x: 0, y: 0, duration: ENTER, ease: "power3.out" }, at);
        tl.fromTo(card, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: "power1.out" }, at);
        tl.fromTo(part(i, "[data-row]"), { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "power2.out" }, at + 0.35);
        tl.fromTo(part(i, "[data-bar]"), { scaleY: 0 },
          { scaleY: 1, duration: 0.8, stagger: 0.06, ease: "power3.out" }, at + 0.5);
      }
      tl.fromTo(part(i, "[data-toast]"),
        { autoAlpha: 0, x: 40, rotationY: -18, scale: 0.96 },
        { autoAlpha: 1, x: 0, rotationY: 0, scale: 1, duration: 0.85, ease: "power3.out" }, at + 1.1);
      // A slow turn while it rests, so the scene never sits dead still.
      tl.to(card, { rotationY: -5, rotationX: 2.5, duration: HOLD, ease: "sine.inOut" }, at + ENTER);
    }

    function exit(tl: gsap.core.Timeline, i: number) {
      tl.to(part(i, "[data-toast]"), { autoAlpha: 0, x: 24, duration: 0.4, ease: "power2.in" }, 0);
      tl.to(part(i, "[data-card]"), { rotationY: 24, x: 32, z: -160, duration: EXIT, ease: "power2.in" }, 0);
      tl.to(part(i, "[data-card]"), { autoAlpha: 0, duration: EXIT * 0.7, ease: "power1.in" }, EXIT * 0.3);
      tl.set(stages[i], { autoAlpha: 0 }, EXIT);
    }

    function play(i: number, manual: boolean, first = false) {
      if (manual) auto = false;
      tl?.kill();
      tl = gsap.timeline();
      const at = first ? 0 : EXIT; // the old card is gone before the next turns in
      if (!first) exit(tl, current);
      enter(tl, i, first, at);
      gsap.set(fills, { scaleX: 0 });
      if (auto) {
        tl.fromTo(fills[i], { scaleX: 0 }, { scaleX: 1, duration: ENTER + HOLD, ease: "none" }, at);
        tl.call(() => play((i + 1) % stages.length, false), [], at + ENTER + HOLD);
      } else {
        gsap.set(fills[i], { scaleX: 1 });
      }
      current = i;
      setActive(i);
      if (!onScreen) tl.pause();
    }
    go.current = (i, manual) => { if (i !== current || manual) play(i, manual); };

    // Hold everything while the hero is scrolled away. Clicking a tab stops the rotation.
    const sync = () => {
      const stop = !onScreen;
      if (stop) { tl?.pause(); drift.pause(); } else { tl?.resume(); drift.resume(); }
    };
    const watch = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); }, { threshold: 0.2 });
    watch.observe(el);

    play(0, false, true);
    return () => {
      tl?.kill();
      drift.kill();
      watch.disconnect();
      go.current = () => {};
    };
  }, []);

  function choose(i: number) {
    setActive(i);
    go.current(i, true);
  }

  const { invoice, quotation, statement, report } = t;
  const top = Math.max(...week);
  const toast = (i: number, tone: "teal" | "ink") => (
    <div className={s.toast} data-toast data-tone={tone}>
      <span className={s.toastIcon} aria-hidden="true">
        <svg viewBox="0 0 16 16" width="14" height="14"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
      <span><b>{t.toasts[i][0]}</b><small>{t.toasts[i][1]}</small></span>
    </div>
  );

  return (
    <figure ref={root} className={s.scene} aria-label={t.label}>
      <div className={s.frame}>
        <div className={s.backdrop} data-backdrop>
          <Shot name="hero" alt={alt} eager sizes="(min-width: 960px) min(56vw, 700px), 160vw" />
        </div>

        <div className={s.stage} data-scene data-on={active === 0} aria-hidden={active !== 0}>
          <article className={s.doc} data-card>
            <header className={s.head}><span>{t.shop}</span><b>{invoice.title}</b></header>
            <p className={s.meta} data-row>{invoice.to}: <b>{invoice.customer}</b></p>
            {invoice.items.map(([name, price]) => (
              <p key={name} className={s.line} data-row><span>{name}</span><span>{price}</span></p>
            ))}
            <p className={s.line + " " + s.soft} data-row><span>{invoice.vat}</span><span>{invoice.vatValue}</span></p>
            <p className={s.total} data-row><span>{invoice.total}</span><span>{invoice.totalValue}</span></p>
            <p className={s.stamp} data-row>{invoice.status}</p>
          </article>
          {toast(0, "teal")}
        </div>

        <div className={s.stage} data-scene data-on={active === 1} aria-hidden={active !== 1}>
          <article className={s.doc} data-card>
            <header className={s.head}><span>{t.shop}</span><b>{quotation.title}</b></header>
            <p className={s.meta} data-row><b>{quotation.customer}</b><span>{quotation.valid}</span></p>
            {quotation.items.map(([name, price]) => (
              <p key={name} className={s.line} data-row><span>{name}</span><span>{price}</span></p>
            ))}
            <p className={s.total} data-row><span>{quotation.total}</span><span>{quotation.totalValue}</span></p>
            <p className={s.button} data-row>{quotation.action}</p>
          </article>
          {toast(1, "teal")}
        </div>

        <div className={s.stage} data-scene data-on={active === 2} aria-hidden={active !== 2}>
          <article className={s.doc} data-card>
            <header className={s.head}><span>{t.shop}</span><b>{statement.title}</b></header>
            <p className={s.meta} data-row><b>{statement.customer}</b></p>
            <p className={s.cols} data-row>{statement.cols.map(c => <span key={c}>{c}</span>)}</p>
            {statement.rows.map(([date, detail, balance]) => (
              <p key={date} className={s.entry} data-row><span>{date}</span><span>{detail}</span><span>{balance}</span></p>
            ))}
            <p className={s.total} data-row><span>{statement.balance}</span><span>{statement.balanceValue}</span></p>
          </article>
          {toast(2, "ink")}
        </div>

        <div className={s.stage} data-scene data-on={active === 3} aria-hidden={active !== 3}>
          <article className={s.doc} data-card>
            <header className={s.head}><span>{t.shop}</span><b>{report.title}</b></header>
            <p className={s.figure} data-row>{report.total}</p>
            <div className={s.chart}>
              {week.map((value, i) => (
                <span key={i} className={s.bar} data-top={value === top}>
                  <i data-bar style={{ height: `calc(${value / top} * (100% - 1.6em))` }} />
                  <small>{report.days[i]}</small>
                </span>
              ))}
            </div>
            <p className={s.meta + " " + s.noteLine} data-row>{report.note}</p>
          </article>
          {toast(3, "teal")}
        </div>
      </div>

      <div className={s.tabs} role="group" aria-label={t.label}>
        {t.tabs.map((label, i) => (
          <button key={label} type="button" aria-pressed={active === i} onClick={() => choose(i)}>
            <span className={s.track}><span data-fill /></span>
            {label}
          </button>
        ))}
      </div>
    </figure>
  );
}
