"use client";

import { useEffect, useRef, useState } from "react";
import type { Copy, Locale } from "@/content/copy";
import { LangSwitch } from "./LangSwitch";
import type { PageKey } from "@/content/pages";
import { pageHref } from "@/content/pages";

export function Header({ t, locale, current }: { t: Copy; locale: Locale; current?: PageKey }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const home = locale === "en" ? "/" : "/so/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("menu-open");
    const first = sheet.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
      if (e.key === "Tab" && sheet.current) {
        const items = [...sheet.current.querySelectorAll<HTMLElement>("a,button")];
        const a = items[0];
        const z = items[items.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("menu-open");
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const links: { key: PageKey; href: string; label: string }[] = [
    { key: "how", href: pageHref(locale, "how"), label: t.nav.story },
    { key: "features", href: pageHref(locale, "features"), label: t.nav.features },
    { key: "businesses", href: pageHref(locale, "businesses"), label: t.nav.businesses },
    { key: "pricing", href: pageHref(locale, "pricing"), label: t.nav.pricing },
    { key: "faq", href: pageHref(locale, "faq"), label: t.nav.faq },
    { key: "about", href: pageHref(locale, "about"), label: t.nav.about },
    { key: "contact", href: pageHref(locale, "contact"), label: t.nav.contact },
  ];
  // The bar keeps the five a visitor needs first; the menu on phones and the footer have them all.
  const bar = links.filter((l) => l.key !== "faq" && l.key !== "about");
  const close = () => setOpen(false);

  return (
    <header className={scrolled ? "header header--scrolled" : "header"}>
      <div className="container header__in">
        <a href={home} className="header__logo" aria-label="Hiilsan">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/hiilsan-logo.svg" alt="" width={112} height={28} />
        </a>
        <nav aria-label={t.nav.label} className="header__nav">
          <ul>
            {bar.map((l) => (
              <li key={l.href}>
                <a href={l.href} aria-current={l.key === current ? "page" : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__end">
          <LangSwitch locale={locale} current={current} compact />
          <a className="btn btn--ghost btn--sm header__wide" href={t.links.login}>
            {t.nav.signIn}
          </a>
          <a className="btn btn--primary btn--sm header__wide" href={t.links.demo}>
            {t.nav.demo}
          </a>
          <button
            ref={btn}
            type="button"
            className="header__menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
            <span className="sr-only">{open ? t.nav.close : t.nav.menu}</span>
          </button>
        </div>
      </div>
      <div id="mobile-menu" ref={sheet} className="sheet" hidden={!open}>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close} aria-current={l.key === current ? "page" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="sheet__actions">
          <a className="btn btn--secondary" href={t.links.login}>
            {t.nav.signIn}
          </a>
          <a className="btn btn--primary" href={t.links.demo}>
            {t.nav.demo}
          </a>
        </div>
      </div>
    </header>
  );
}
