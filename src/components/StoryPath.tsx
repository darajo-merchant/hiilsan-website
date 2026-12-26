"use client";

import { useEffect, useRef } from "react";
import s from "./StoryPath.module.css";

// Table, kitchen, till, payment, owner
const icons = [
  "M4 9h16M6 9v10M18 9v10M12 9v10M8 5h8",
  "M5 10h14v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.500 12H5M19 12h2.500M9 4v3M15 4v3M12 3v4",
  "M4 5h16v10H4zM12 15v4M8 19h8M8 9h5",
  "M3 6h18v12H3zM3 10h18M7 14.500h4",
  "M7 3h10v18H7zM10 15v-2M12 15v-4M14 15V9",
];

/** Phones only: the five places an order goes through. The line fills with the scroll and leads into the story. */
export function StoryPath({ places }: { places: string[] }) {
  const path = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = path.current!;
    if (!matchMedia("(max-width: 639px) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      // Starts as the path comes into view and is complete a little above the middle of the screen.
      const p = Math.min(1, Math.max(0, (innerHeight * 0.88 - el.getBoundingClientRect().top) / (innerHeight * 0.46)));
      el.style.setProperty("--p", p.toFixed(3));
      [...el.children].forEach((item, i) => item.toggleAttribute("data-on", p > 0 && p >= i / 4 - 0.01));
    };
    const scroll = () => void (frame ||= requestAnimationFrame(draw));
    draw();
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <ol className={s.path} ref={path}>
      {places.map((place, i) => (
        <li key={place} data-on="">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[i]} /></svg>
          {place}
        </li>
      ))}
    </ol>
  );
}
