"use client";

import { useEffect, useState } from "react";
import { APP_URL, WHATSAPP_URL, type Locale } from "@/content/copy";
import styles from "./SystemStatus.module.css";

/** Seen from the visitor's own browser, so it says what they would meet when opening the app. */
type State = "checking" | "ok" | "problem" | "updating" | "down" | "offline" | "unknown";
type Parts = { app: boolean; data: boolean; messages: boolean };

const labels = {
  en: {
    state: {
      checking: ["Checking now", "This takes a moment."],
      ok: ["Everything is working", "You can sign in and work as usual."],
      problem: ["Part of the system has a problem", "See below which part. We are sorry for the trouble."],
      updating: ["Hiilsan is being updated", "This usually takes a few minutes. The page checks again by itself."],
      down: ["The app is not answering", "A till that is already open can keep selling. Its sales are sent when the app is back."],
      offline: ["Your device is offline", "Check your own internet first. This page checks again when you are back."],
      unknown: ["We could not check just now", "The app may still be working. Try again in a minute."],
    },
    parts: { app: "The app and the till", data: "Your records", messages: "SMS, WhatsApp and email" },
    good: "Working",
    bad: "Problem",
    checked: "Last checked",
    again: "Check again",
    ask: "Still having trouble?",
    contact: "Write to us on WhatsApp",
  },
  so: {
    state: {
      checking: ["Hadda waa la hubinayaa", "Waxay qaadanaysaa wax yar."],
      ok: ["Wax walba way shaqaynayaan", "Waad geli kartaa oo u shaqayn kartaa sidii caadiga ahayd."],
      problem: ["Qayb ka mid ah nidaamka ayaa cilad leh", "Hoos ka eeg qaybta. Waan ka xunnahay dhibka."],
      updating: ["Hiilsan waa la cusboonaysiinayaa", "Badanaa waxay qaadataa dhowr daqiiqo. Boggu iskiis ayuu mar kale u hubinayaa."],
      down: ["App-ku ma jawaabayo", "Khasnad hore u furnayd way sii iibin kartaa. Iibkeeda waa la diraa marka app-ku soo noqdo."],
      offline: ["Qalabkaagu internet kuma xidhna", "Marka hore hubi internetkaaga. Boggani mar kale ayuu hubin doonaa marka aad soo noqoto."],
      unknown: ["Hadda ma hubin karin", "App-ku weli wuu shaqayn karaa. Isku day daqiiqad kadib."],
    },
    parts: { app: "App-ka iyo khasnadda", data: "Xogtaada", messages: "SMS, WhatsApp iyo iimayl" },
    good: "Way shaqaynaysaa",
    bad: "Cilad",
    checked: "Markii ugu dambaysay ee la hubiyay",
    again: "Mar kale hubi",
    ask: "Weli dhibaato ma haysataa?",
    contact: "WhatsApp noogu soo qor",
  },
};

async function ask(): Promise<{ state: State; parts?: Parts }> {
  if (!navigator.onLine) return { state: "offline" };
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 12000);
  try {
    const res = await fetch(`${APP_URL}/api/public/status`, { cache: "no-store", signal: stop.signal });
    if (res.status === 503) return { state: "updating" };
    if (res.status >= 500) return { state: "down" };
    if (!res.ok) return { state: "unknown" };
    const body = await res.json();
    return typeof body?.parts?.app === "boolean" ? { state: body.status === "ok" ? "ok" : "problem", parts: body.parts } : { state: "unknown" };
  } catch {
    return { state: navigator.onLine ? "down" : "offline" };
  } finally {
    clearTimeout(timer);
  }
}

export function SystemStatus({ locale }: { locale: Locale }) {
  const t = labels[locale];
  const [seen, setSeen] = useState<{ state: State; parts?: Parts }>({ state: "checking" });
  const [at, setAt] = useState<Date>();
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    let closed = false;
    async function check() {
      if (document.hidden) return;
      const now = await ask();
      if (closed) return;
      setSeen(now);
      setAt(new Date());
    }
    const again = () => void check();
    again();
    const every = setInterval(again, 60000);
    window.addEventListener("online", again);
    window.addEventListener("offline", again);
    document.addEventListener("visibilitychange", again);
    return () => {
      closed = true;
      clearInterval(every);
      window.removeEventListener("online", again);
      window.removeEventListener("offline", again);
      document.removeEventListener("visibilitychange", again);
    };
  }, [turn]);

  const [title, text] = t.state[seen.state];
  return (
    <section className="section section--tight">
      <div className="container">
        <div className={styles.box}>
          <div className={styles.now} role="status">
            <span className={styles.dot} data-state={seen.state} aria-hidden="true" />
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          </div>
          {seen.parts && (
            <ul className={styles.parts}>
              {(Object.keys(t.parts) as (keyof Parts)[]).map((key) => (
                <li key={key}>
                  <span>{t.parts[key]}</span>
                  <b data-ok={seen.parts![key]}>{seen.parts![key] ? t.good : t.bad}</b>
                </li>
              ))}
            </ul>
          )}
          <div className={styles.foot}>
            <span>{at && `${t.checked} ${at.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`}</span>
            <button type="button" className="btn btn--secondary" disabled={seen.state === "checking"} onClick={() => { setSeen({ state: "checking" }); setTurn(turn + 1); }}>
              {t.again}
            </button>
          </div>
        </div>
        <p className={styles.ask}>
          {t.ask} <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">{t.contact}</a>
        </p>
      </div>
    </section>
  );
}
