"use client";

import { useEffect, useState } from "react";

const two = (i: number) => String(i + 1).padStart(2, "0");

/**
 * The About story's chapter list beside the text. While the reader scrolls, the chapter
 * they are reading is marked; each entry also jumps to its chapter.
 */
export function StoryIndex({ chapters, label }: { chapters: string[]; label: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = chapters.map((_, i) => document.getElementById(`chapter-${i + 1}`)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // The chapter whose top has passed 40% of the screen is the one being read.
      const line = window.innerHeight * 0.4;
      let current = 0;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [chapters]);

  return (
    <nav className="story__index" aria-label={label}>
      <ol>
        {chapters.map((title, i) => (
          <li key={title} className={i === active ? "is-active" : undefined}>
            <a href={`#chapter-${i + 1}`} aria-current={i === active ? "step" : undefined}>
              <span>{two(i)}</span>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
