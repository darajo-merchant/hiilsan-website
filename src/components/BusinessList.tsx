"use client";

import { useEffect, useRef, useState } from "react";
import type { Copy, Locale } from "@/content/copy";
import { BusinessPicture, type Pictured } from "./BusinessPicture";

// Home: four business types beside one large picture. The line above the open type fills
// and then the next one opens. Pointing at a type, or tabbing to it, opens it and waits.
// Without motion the first type stays open until someone picks another.

export function BusinessList({ items, href, locale }: { items: Copy["businesses"]["items"]; href: string; locale: Locale }) {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const pick = (i: number) => {
    setOn(i);
    setHeld(true);
  };

  return (
    <div className="biz-show" ref={box} data-run={(seen && !held) || undefined} data-reveal>
      <div className="biz-show__stage">
        {items.map((b, i) => (
          <div key={b.kind} className="biz-show__shot" data-on={i === on || undefined}>
            <BusinessPicture name={b.kind as Pictured} locale={locale} />
          </div>
        ))}
      </div>
      <ul className="biz-show__list" onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
        {items.map((b, i) => (
          <li key={b.kind} data-on={i === on || undefined}>
            <span className="biz-show__line" onAnimationEnd={() => setOn((i + 1) % items.length)} />
            <a
              href={href + "#" + b.kind}
              aria-labelledby={"biz-" + b.kind}
              onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
              onFocus={() => pick(i)}
            >
              <h3 id={"biz-" + b.kind}>{b.title}</h3>
              <p>{b.body}</p>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 12h12M13 7l5 5-5 5" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}