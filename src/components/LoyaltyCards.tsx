"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { Copy, Locale } from "@/content/copy";
import s from "./LoyaltyCards.module.css";

// The four loyalty cards, in the colours of the guest's card page in the app. The front card
// slides to the back and the next one comes forward; picking a level brings its card to the
// front and waits. Pointing at a card in the stack pulls it out and lays it in front; it goes
// back when the mouse leaves, and a click keeps it. Without motion Bronze stays in front until someone picks another.

const TIERS = ["bronze", "silver", "gold", "platinum"];
const POINTS = [40, 180, 420, 960];
const words = {
  en: { cafe: "Your Cafe", points: "Points" },
  so: { cafe: "Kafeegaaga", points: "Dhibco" },
};

export function LoyaltyCards({ points, locale }: { points: Copy["guests"]["points"]; locale: Locale }) {
  const t = words[locale];
  const [{ on, last }, setTurn] = useState({ on: 0, last: -1 });
  const [held, setHeld] = useState(false);
  const [peek, setPeek] = useState(-1);
  const shown = peek < 0 ? on : peek;
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const deck = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const turn = (i: number) => setTurn((now) => (now.on === i ? now : { on: i, last: now.on }));
  const pick = (i: number) => {
    turn(i);
    setHeld(true);
  };
  const look = (i: number) => {
    setTurn((now) => ({ on: now.on, last: -1 }));
    setPeek(i === on ? -1 : i);
    setHeld(true);
  };
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !deck.current) return;
    const r = deck.current.getBoundingClientRect();
    deck.current.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 14).toFixed(2)}deg`);
    deck.current.style.setProperty("--rx", `${((0.5 - (e.clientY - r.top) / r.height) * 10).toFixed(2)}deg`);
  };
  const level = () => {
    setPeek(-1);
    setHeld(false);
    deck.current?.style.removeProperty("--rx");
    deck.current?.style.removeProperty("--ry");
  };

  return (
    <div className={s.box} ref={box} data-run={(seen && !held) || undefined}>
      <div className={s.text}>
        <h3 className="h3 h3--lg">{points.title}</h3>
        <p className={s.body}>{points.body}</p>
        <div className={s.levels} onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
          {points.items.map((x, i) => (
            <button
              key={x.title}
              type="button"
              aria-pressed={i === shown}
              onClick={() => pick(i)}
              onFocus={() => pick(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
            >
              <span className={s.line} onAnimationEnd={() => turn((i + 1) % TIERS.length)} />
              {x.title}
            </button>
          ))}
        </div>
        <div className={s.notes}>
          {points.items.map((x, i) => (
            <p key={x.title} data-on={i === shown || undefined}>{x.body}</p>
          ))}
        </div>
      </div>
      <div className={s.stage} onPointerMove={tilt} onPointerLeave={level} aria-hidden="true">
        <div className={s.deck} ref={deck}>
          {TIERS.map((k, i) => (
            <div
              key={k}
              className={s.slot}
              data-back={(i - on + TIERS.length) % TIERS.length}
              data-left={i === last || undefined}
              data-peek={i === peek || undefined}
              data-under={(peek >= 0 && i !== peek) || undefined}
              style={{ "--tier": `var(--${k})` } as CSSProperties}
            >
              <div className={s.card} data-tier={k}>
                <svg className={s.rings} viewBox="0 0 200 200">
                  {[98, 82, 66, 50, 34].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
                </svg>
                <p className={s.top}><span>{t.cafe}</span><b>{points.items[i].title}</b></p>
                <svg className={s.chip} viewBox="0 0 44 32">
                  <rect x="0.5" y="0.5" width="43" height="31" rx="6" />
                  <path d="M0 11h14v10H0M44 11H30v10h14M14 0v32M30 0v32M14 16h16" />
                </svg>
                <p className={s.foot}><span>Amina Ali<small>•••• 054</small></span><span>{t.points}<b>{POINTS[i]}</b></span></p>
              </div>
            </div>
          ))}
        </div>
        {/* What the mouse meets: the places in the stack, which stay put while the cards move. */}
        <div className={s.places}>
          {TIERS.map((k, back) => {
            const i = (on + back) % TIERS.length;
            return (
              <div
                key={k}
                className={s.slot}
                data-back={back}
                onPointerEnter={(e) => e.pointerType === "mouse" && look(i)}
                onClick={() => {
                  setPeek(-1);
                  pick(i);
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}