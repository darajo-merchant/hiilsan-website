"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { Copy, Locale } from "@/content/copy";
import { Go } from "./Sections";
import s from "./BusinessList.module.css";

// Home: one card per business type, a line icon beside a few words. The cards stick under the
// header and stack as the page scrolls, and each icon draws itself with the scroll (--p, 0 to 1).
// Once drawn, one part of it moves. Without scripts or with reduced motion it is all simply there.

type Item = Copy["businesses"]["items"][number];

const more: Record<Locale, string> = { en: "See what you get", so: "Eeg waxa aad helayso" };

// One hand for all four: a 240 box, 6 px round lines in purple, white inside, one teal part.
// "line" is drawn by the scroll and --d says how late it starts; "fill" fades in behind it.
const at = (d: number) => ({ "--d": d }) as CSSProperties;

const icons: Record<string, React.ReactNode> = {
  restaurants: (
    <>
      <path className={s.teal} d="M74 156a46 42 0 0 1 92 0Z" />
      <g className={s.lid}>
        <path className={s.white} d="M46 156a74 74 0 0 1 148 0Z" />
        <path className={s.line} pathLength={1} d="M46 156a74 74 0 0 1 148 0Z" />
        <circle className={s.line} pathLength={1} style={at(0.25)} cx="120" cy="71" r="9" />
        <path className={s.line} pathLength={1} style={at(0.35)} d="M70 142a51 51 0 0 1 28-34" />
      </g>
      <path className={s.line} pathLength={1} style={at(0.2)} d="M30 158H210M50 158l8 16a8 8 0 0 0 7 4H175a8 8 0 0 0 7-4l8-16" />
    </>
  ),
  shops: (
    <>
      <path className={s.white} d="M56 88H184L195 197a10 10 0 0 1-10 11H55a10 10 0 0 1-10-11Z" />
      <path className={s.line} pathLength={1} d="M56 88H184L195 197a10 10 0 0 1-10 11H55a10 10 0 0 1-10-11Z" />
      <path className={s.line} pathLength={1} style={at(0.2)} d="M86 110V68a34 34 0 0 1 68 0v42" />
      {[82, 97, 107, 122, 137, 147, 160].map((x, i) => (
        <path key={x} className={s.line} pathLength={1} style={{ ...at(0.25 + i * 0.03), strokeWidth: i % 3 === 0 ? 7 : 4 }} d={`M${x} 136V180`} />
      ))}
      <path className={s.beam} d="M70 126V190" />
    </>
  ),
  clothing: (
    <g className={s.hang}>
      <path className={s.white} d="M94 78L54 95 35 136 64 149 71 134V204a7 7 0 0 0 7 7H162a7 7 0 0 0 7-7V134L176 149 205 136 186 95 146 78Q120 104 94 78Z" />
      <path className={s.line} pathLength={1} style={at(0.25)} d="M94 78L120 62 146 78M120 62V52a13 13 0 1 0-13-13" />
      <path className={s.line} pathLength={1} d="M94 78L54 95 35 136 64 149 71 134V204a7 7 0 0 0 7 7H162a7 7 0 0 0 7-7V134L176 149 205 136 186 95 146 78Q120 104 94 78Z" />
      <rect className={s.teal} x="99" y="126" width="42" height="42" rx="12" />
      {["S", "M", "L"].map((size) => <text key={size} className={s.size} x="120" y="156" textAnchor="middle">{size}</text>)}
    </g>
  ),
  hotels: (
    <>
      <rect className={s.white} x="60" y="36" width="120" height="172" rx="10" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const [x, y] = [[82, 58], [110, 58], [138, 58], [82, 94], [110, 94], [138, 94], [82, 130], [138, 130]][i];
        return (
          <g key={i}>
            <rect className={s.lamp} style={{ "--n": (i * 5) % 8 } as CSSProperties} x={x} y={y} width="20" height="22" rx="4" />
            <rect className={s.line} pathLength={1} style={{ ...at(0.25 + i * 0.03), strokeWidth: 4 }} x={x} y={y} width="20" height="22" rx="4" />
          </g>
        );
      })}
      <rect className={s.line} pathLength={1} x="60" y="36" width="120" height="172" rx="10" />
      <path className={s.line} pathLength={1} style={at(0.3)} d="M102 208V174a18 18 0 0 1 36 0v34" />
      <path className={s.line} pathLength={1} style={at(0.15)} d="M28 208H212" />
    </>
  ),
};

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
              <svg viewBox="0 0 240 240">{icons[b.kind]}</svg>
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