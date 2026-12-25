"use client";

import { useEffect, useRef, useState } from "react";
import type { Copy, Locale } from "@/content/copy";
import { BusinessPicture, type Pictured } from "./BusinessPicture";

// Home: the names of four business types beside one large picture. Only the open one shows its
// text, on the brand purple, and after 6 s the next one opens. It waits while a mouse is over the
// list, and once someone picks a type it stays there. Without motion the first one stays open.

const more = { en: "See what you get", so: "Eeg waxa aad helayso" };

export function BusinessList({ items, href, locale }: { items: Copy["businesses"]["items"]; href: string; locale: Locale }) {
  const [on, setOn] = useState(0);
  const [picked, setPicked] = useState(false);
  const [over, setOver] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className="biz-show" ref={box} data-run={!picked || undefined} data-wait={!seen || over || undefined} data-reveal>
      <div className="biz-show__stage">
        {items.map((b, i) => (
          <div key={b.kind} className="biz-show__shot" data-on={i === on || undefined}>
            <BusinessPicture name={b.kind as Pictured} locale={locale} />
          </div>
        ))}
      </div>
      <ul
        className="biz-show__list"
        onPointerEnter={(e) => e.pointerType === "mouse" && setOver(true)}
        onPointerLeave={() => setOver(false)}
        onFocus={() => setOver(true)}
        onBlur={() => setOver(false)}
      >
        {items.map((b, i) => (
          <li key={b.kind} data-on={i === on || undefined}>
            <h3>
              <button
                type="button"
                aria-expanded={i === on}
                aria-controls={"biz-" + b.kind}
                onClick={() => {
                  setOn(i);
                  setPicked(true);
                }}
              >
                {b.title}
              </button>
            </h3>
            <div id={"biz-" + b.kind} className="biz-show__more" inert={i !== on}>
              <div>
                <p>{b.body}</p>
                <a href={href + "#" + b.kind} aria-label={more[locale] + ": " + b.title}>{more[locale]}</a>
                <i className="biz-show__time" onAnimationEnd={() => setOn((i + 1) % items.length)} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}