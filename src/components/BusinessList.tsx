"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Copy, Locale } from "@/content/copy";
import { BusinessIcon, type IconName } from "./BusinessIcon";
import { Go } from "./Sections";
import s from "./BusinessList.module.css";

// Home: one card per business type, a line icon beside a few words. The cards stick under the
// header and stack as the page scrolls, and each icon draws itself with the scroll (--p, 0 to 1).
// Once drawn, one part of it moves. Without scripts or with reduced motion it is all simply there.

type Item = Copy["businesses"]["items"][number];

const more: Record<Locale, string> = { en: "See what you get", so: "Eeg waxa aad helayso" };

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function BusinessList({ items, href, locale }: { items: Item[]; href: string; locale: Locale }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = box.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(root.children) as HTMLElement[];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const h = window.innerHeight;
      // How far each card has come: 0 as it enters at the bottom, 1 shortly before it rests
      const come = cards.map((c) => clamp((h * 0.92 - c.getBoundingClientRect().top) / (h * 0.62)));
      cards.forEach((c, i) => {
        const over = come[i + 1] ?? 0;
        c.style.setProperty("--p", come[i].toFixed(3));
        c.style.setProperty("--c", over.toFixed(3));
        c.toggleAttribute("data-live", come[i] > 0.95 && over < 0.9);
      });
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  return (
    <div className={"container " + s.stack} ref={box}>
      {items.map((b, i) => (
        <article key={b.kind} className={s.card} style={{ "--i": i } as CSSProperties}>
          <div className={s.face}>
            <div className={s.icon} aria-hidden="true">
              <BusinessIcon name={b.kind as IconName} />
            </div>
            <div className={s.text}>
              <h3>{b.title}</h3>
              <p>{b.body}</p>
              <a className="btn btn--secondary btn--go" href={href + "#" + b.kind} aria-label={more[locale] + ": " + b.title}>
                {more[locale]}
                <Go />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}