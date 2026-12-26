"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/copy";
import { CONTACT_EMAIL, entryLinks, WHATSAPP_URL } from "@/content/copy";
import type { Action, TopicId } from "@/content/assistant";
import { assistant, METHODS } from "@/content/assistant";
import type { Reply } from "@/lib/ask-engine";
import { answer } from "@/lib/ask-engine";
import { PAGE_SLUG } from "@/content/pages";
import { plans } from "@/content/plans";

// "Ask Hiilsan": a question helper that answers from the website's own text.
// It opens only when the visitor asks for it, runs entirely in the browser,
// and sends nothing anywhere. The conversation is kept for this visit only.

type Msg = { from: "me"; text: string } | { from: "bot"; r: Reply } | { from: "bot"; hello: true };

const STORE = "hs-ask";
const HINT = "hs-ask-hint";

/** Restores this visit's conversation; anything in an older format starts fresh. */
function restore(): Msg[] {
  const fresh: Msg[] = [{ from: "bot", hello: true }];
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "null");
    if (Array.isArray(saved) && saved.length && saved.every((m) => m && (("text" in m && typeof m.text === "string") || "hello" in m || ("r" in m && m.r && typeof m.r.t === "string"))))
      return saved;
  } catch {}
  return fresh;
}
export function SiteAssistant({ locale }: { locale: Locale }) {
  const c = assistant[locale];
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>(() => (typeof window === "undefined" ? [{ from: "bot", hello: true }] : restore()));
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const [hint, setHint] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(msgs.slice(-40)));
    } catch {}
  }, [msgs]);

  // One quiet hint on the pricing page, once per browser, never on its own open.
  useEffect(() => {
    if (!location.pathname.replace(/^\/so/, "").startsWith(`/${PAGE_SLUG.pricing}`)) return;
    try {
      if (localStorage.getItem(HINT)) return;
    } catch {
      return;
    }
    const id = window.setTimeout(() => setHint(true), 25000);
    return () => window.clearTimeout(id);
  }, []);
  const dropHint = useCallback(() => {
    setHint(false);
    try {
      localStorage.setItem(HINT, "1");
    } catch {}
  }, []);

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing, open]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcher.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const reply = useCallback((rs: Reply[]) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTyping(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => {
        setTyping(false);
        setMsgs((x) => [...x, ...rs.map((r) => ({ from: "bot" as const, r }))]);
      },
      calm ? 0 : 450 + rs.length * 150,
    );
  }, []);

  const ask = (id: TopicId) => {
    setMsgs((x) => [...x, { from: "me", text: c.topics[id].q }]);
    reply([{ t: "topic", id }]);
  };

  const lastTopic = [...msgs].reverse().find((m): m is { from: "bot"; r: Reply } => "r" in m && m.r.t === "topic");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = text.trim().slice(0, 300);
    if (!q) return;
    setText("");
    setMsgs((x) => [...x, { from: "me", text: q }]);
    const last = lastTopic && lastTopic.r.t === "topic" ? lastTopic.r.id : undefined;
    reply(answer(q, [assistant[locale].topics, assistant[locale === "en" ? "so" : "en"].topics], METHODS, last));
  };
  const page = (key: keyof typeof PAGE_SLUG) => `${locale === "so" ? "/so" : ""}/${PAGE_SLUG[key]}/`;
  const wa = (q?: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(q ? `${c.waText} ${q}` : c.waText)}`;
  const href = (a: Action, q?: string) =>
    ({
      demo: entryLinks(locale).demo,
      pricing: page("pricing"),
      businesses: page("businesses"),
      features: page("features"),
      faq: page("faq"),
    trust: page("trust"),
      about: page("about"),
      whatsapp: wa(q),
      email: `mailto:${CONTACT_EMAIL}`,
    })[a];

  const Links = ({ list, q }: { list: Action[]; q?: string }) => (
    <div className="ask__links">
      {list.map((a, i) => {
        const out = a === "whatsapp";
        return (
          <a
            key={a}
            className={i === 0 ? "ask__link ask__link--main" : "ask__link"}
            href={href(a, q)}
            {...(out ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={() => !out && a !== "email" && setOpen(false)}
          >
            {c.actions[a]}
          </a>
        );
      })}
    </div>
  );

  // Each reply, in the page's language. Stored replies are data, so a
  // conversation switches language with the page.
  const Answer = ({ r }: { r: Reply }) => {
    if (r.t === "topic") {
      const tp = c.topics[r.id];
      // The price answer is built from the synced plan prices.
      const pr = r.id === "price" ? c.prices(plans) : null;
      const list = pr ? pr.list : tp.list;
      return (
        <>
          {(pr ? pr.a : tp.a).map((p) => (
            <p key={p}>{p}</p>
          ))}
          {list && (
            <ul className="ask__list">
              {list.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          {pr?.after.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {tp.actions && <Links list={tp.actions} q={tp.ask ? tp.q : undefined} />}
        </>
      );
    }
    if (r.t === "plan")
      return (
        <>
          {c.plan(r.n, plans).map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Links list={r.n > Math.max(...plans.plans.map((p) => p.seats)) ? ["whatsapp", "demo"] : ["pricing", "demo"]} />
        </>
      );
    if (r.t === "method")
      return (
        <>
          {c.method(r.name, r.listed).map((p) => (
            <p key={p}>{p}</p>
          ))}
          {!r.listed && <Links list={["whatsapp"]} q={r.name} />}
        </>
      );
    if (r.t === "small") return <p>{c.small[r.k]}</p>;
    return (
      <>
        <p>{c.notFound}</p>
        <Links list={["whatsapp", "email"]} q={r.q} />
      </>
    );
  };

  const last = msgs[msgs.length - 1];
  const lr = last && "r" in last ? last.r : null;
  const choice = lr?.t === "small" && lr.ids; // "Did you mean" and "tell me more" offer their own options
  const chips: TopicId[] = typing
    ? []
    : !lr
      ? c.start
      : lr.t === "topic"
        ? c.topics[lr.id].next
        : lr.t === "plan"
          ? ["start", "support", "person"]
          : lr.t === "method"
            ? ["payments", "deyn", "person"]
            : lr.t === "miss"
              ? ["person", "start"]
              : choice || (lr.k === "help" ? c.help : lr.k === "bye" ? [] : c.start);
  const asked = new Set(msgs.flatMap((m) => ("r" in m && m.r.t === "topic" ? [m.r.id] : [])));
  const shown = choice ? chips.slice(0, 4) : chips.filter((id) => !asked.has(id) || id === "person").slice(0, lr?.t === "small" && lr.k === "help" ? 6 : 4);

  return (
    <div className={open ? "ask is-open" : "ask"} translate={locale === "so" ? "no" : undefined}>
      {open && (
        <section className="ask__panel" role="dialog" aria-modal="false" aria-labelledby="ask-title">
          <header className="ask__head">
            <span className="ask__mark" aria-hidden="true">
              <BubbleIcon />
            </span>
            <div>
              <h2 id="ask-title">{c.title}</h2>
              <p>{c.subtitle}</p>
            </div>
            <button
              type="button"
              className="ask__icon"
              aria-label={c.close}
              onClick={() => {
                setOpen(false);
                launcher.current?.focus();
              }}
            >
              <CloseIcon />
            </button>
          </header>

          <div className="ask__log" ref={log} aria-live="polite" data-lenis-prevent>
            {msgs.map((m, i) =>
              m.from === "me" ? (
                <p key={i} className="ask__me">
                  <span className="sr-only">{c.you}: </span>
                  {m.text}
                </p>
              ) : (
                <div key={i} className="ask__bot">
                  {"hello" in m ? <p>{c.hello}</p> : <Answer r={m.r} />}                </div>
              ),
            )}
            {typing && (
              <span className="ask__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
            {shown.length > 0 && (
              <div className="ask__chips">
                {shown.map((id) => (
                  <button key={id} type="button" className="ask__chip" onClick={() => ask(id)}>
                    {c.topics[id].q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="ask__form" onSubmit={submit}>
            <label className="sr-only" htmlFor="ask-input">
              {c.placeholder}
            </label>
            <input
              id="ask-input"
              ref={input}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={c.placeholder}
              autoComplete="off"
              maxLength={300}
              enterKeyHint="send"
            />
            <button type="submit" className="ask__send" aria-label={c.send} disabled={!text.trim()}>
              <SendIcon />
            </button>
          </form>
          {msgs.length > 1 && (
            <button type="button" className="ask__restart" onClick={() => setMsgs([{ from: "bot", hello: true }])}>
              {c.restart}
            </button>
          )}
        </section>
      )}

      {hint && !open && (
        <div className="ask__hint">
          <button
            type="button"
            className="ask__hinttext"
            onClick={() => {
              dropHint();
              setOpen(true);
            }}
          >
            {c.hint}
          </button>
          <button type="button" className="ask__icon ask__icon--sm" aria-label={c.hintClose} onClick={dropHint}>
            <CloseIcon />
          </button>
        </div>
      )}

      <button
        ref={launcher}
        type="button"
        className="ask__launch"
        aria-expanded={open}
        aria-controls={open ? "ask-title" : undefined}
        onClick={() => {
          dropHint();
          setOpen((o) => !o);
        }}
      >
        {open ? <CloseIcon /> : <BubbleIcon />}
        <span className="ask__long">{open ? c.close : c.open}</span>
        <span className="ask__short">{open ? c.close : c.openShort}</span>
      </button>
    </div>
  );
}

const BubbleIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 18l-1.5 3 4-1.5H18a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 18 4.5H6A2.5 2.5 0 0 0 3.5 7v8.5" />
    <path d="M8 10h8M8 13.5h5" />
  </svg>
);
const CloseIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const SendIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);
