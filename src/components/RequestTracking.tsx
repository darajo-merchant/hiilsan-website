"use client";

import { useEffect, useState } from "react";
import { SIGN_IN_URL, WHATSAPP_URL, type Locale } from "@/content/copy";
import { homeHref } from "@/content/pages";
import styles from "./RequestTracking.module.css";

const labels = {
  en: {
    title: "Your request", track: "Track your request", copy: "Copy private link", copied: "Link copied",
    save: "Save this private link to check your progress. Anyone with the link can view this page.",
    back: "Back to website", support: "Contact us on WhatsApp", login: "Open the app",
    loading: "Checking your request…", invalid: "This link is incomplete or has expired. Open the full link you saved or contact us.",
    retry: "Refresh status", unavailable: "We couldn’t refresh your status. Please try again.", sync: "Last synced",
    submitted: "Request received", review: "Review", decision: "Decision", preview: "Sample request",
    received: ["Request received", "Your request is saved. This page will update when it reaches our team."],
    pending: ["Pending review", "Your request is in our team’s inbox. We’ll contact you using the details you provided."],
    approved: ["Approved", "Your system is ready. Sign in with the details our team shared with you."],
    rejected: ["Not approved", "We couldn’t set up your system at this time. Contact us if you’d like to discuss your request."],
    contact: ["Contact our team", "Please contact us so we can confirm the status of your request."],
  },
  so: {
    title: "Codsigaaga", track: "La soco codsigaaga", copy: "Nuqul ka samee xiriirka", copied: "Waa la koobiyeeyay",
    save: "Kaydso xiriirkan gaarka ah si aad ula socoto codsigaaga. Qof kasta oo haysta xiriirka wuu arki karaa boggan.",
    back: "Ku noqo bogga", support: "Nagala soo xiriir WhatsApp", login: "Fur app-ka",
    loading: "Waxaan hubinaynaa codsigaaga…", invalid: "Xiriirkani wuu dhiman yahay ama wuu dhacay. Fur xiriirkii aad kaydsatay ama nala soo xiriir.",
    retry: "Dib u hubi", unavailable: "Ma hubin karno xaaladda codsiga hadda. Mar kale isku day.", sync: "Markii ugu dambaysay ee la hubiyay",
    submitted: "Codsiga waa la helay", review: "Dib u eegis", decision: "Go’aan", preview: "Tusaale codsi",
    received: ["Codsiga waa la helay", "Codsigaaga waa la kaydiyay. Boggan ayaa isbeddeli doona marka uu kooxda soo gaaro."],
    pending: ["Wuxuu sugayaa dib u eegis", "Kooxdayadu way heshay codsigaaga. Waxaan kaala soo xiriiri doonnaa xogta aad bixisay."],
    approved: ["Waa la oggolaaday", "Nidaamkaagu waa diyaar. Ku gal xogta ay kooxdayadu kula wadaagtay."],
    rejected: ["Lama oggolaan", "Hadda ma awoodno inaan kuu diyaarinno nidaamka. Nala soo xiriir haddii aad rabto inaan ka wada hadalno codsigaaga."],
    contact: ["La xiriir kooxdayada", "Nala soo xiriir si aan u xaqiijinno xaaladda codsigaaga."],
  },
};

type RecordView = {
  status: "received" | "pending" | "approved" | "rejected" | "contact";
  business: string;
  received: number;
  synced: number | null;
};

export function TrackingLinks({ locale, token, confirmation = false }: { locale: Locale; token: string; confirmation?: boolean }) {
  const t = labels[locale];
  const path = homeHref(locale) + "track/#" + token;
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState("");
  async function copyLink() {
    const url = new URL(path, location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setManual(url);
    }
  }
  return (
    <div className={styles.links}>
      {confirmation && <a className="btn btn--primary btn--lg" href={path}>{t.track} →</a>}
      {token !== "preview" && <>
        <p>{t.save}</p>
        <button type="button" className="btn btn--secondary" onClick={copyLink} aria-live="polite">{copied ? t.copied : t.copy}</button>
        {manual && <input aria-label={t.copy} readOnly value={manual} onFocus={event => event.target.select()} />}
      </>}
    </div>
  );
}

export function RequestTracking({ locale }: { locale: Locale }) {
  const t = labels[locale];
  const [token, setToken] = useState("");
  const [record, setRecord] = useState<RecordView>();
  const [error, setError] = useState<"invalid" | "unavailable">();
  const [refresh, setRefresh] = useState(0);
  const [busy, setBusy] = useState(true);
  useEffect(() => {
    const reload = () => location.reload();
    window.addEventListener("hashchange", reload);
    const key = location.hash.slice(1);
    let closed = false;
    async function check() {
      setToken(key);
      setBusy(true);
      try {
        if (key === "preview") {
          setRecord({ status: "received", business: t.preview, received: Date.now() / 1000, synced: null });
          return;
        }
        if (!/^[a-f0-9]{64}$/.test(key)) {
          setError("invalid");
          return;
        }
        const response = await fetch("/api/demo", { method: "POST", credentials: "omit", headers: { "X-Tracking-Link": key }, signal: AbortSignal.timeout(12000) });
        if (closed) return;
        if (response.status === 404) {
          setRecord(undefined);
          setError("invalid");
          return;
        }
        if (!response.ok) throw new Error();
        const result: RecordView = await response.json();
        if (!closed) {
          setRecord(result);
          setError(undefined);
        }
      } catch {
        if (!closed) setError("unavailable");
      } finally {
        if (!closed) setBusy(false);
      }
    }
    void check();
    const timer = setInterval(() => {
      if (!document.hidden && key !== "preview") void check();
    }, 60000);
    return () => {
      closed = true;
      clearInterval(timer);
      window.removeEventListener("hashchange", reload);
    };
  }, [refresh, t]);
  const other = locale === "en" ? "so" : "en";
  const date = (seconds: number) => new Date(seconds * 1000).toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" });
  const final = record?.status === "approved" || record?.status === "rejected";
  const current = final ? 2 : record?.status === "pending" ? 1 : 0;
  return (
    <div className={styles.page}>
      <header>
        <a href={homeHref(locale)} aria-label="Hiilsan"><span className={styles.logo} /></a>
        <a href={homeHref(other) + "track/#" + token} lang={other}>{other === "so" ? "Soomaali" : "English"}</a>
      </header>
      <main>
        <a href={homeHref(locale)}>← {t.back}</a>
        <article>
          <p className="eyebrow">{t.title}</p>
          <div aria-live="polite">
            {record && <section key={record.status}>
              <h1 className="h2">{t[record.status][0]}</h1>
              <strong>{record.business}</strong>
              <p>{t[record.status][1]}</p>
              <ol>
                {[t.submitted, t.review, final ? t[record.status][0] : t.decision].map((label, index) => (
                  <li key={index} data-done={index < current || (final && index === 2)} aria-current={index === current ? "step" : undefined}>
                    {label}
                    {index === 0 && <small>{date(record.received)}</small>}
                  </li>
                ))}
              </ol>
              {record.synced && <small>{t.sync} · {date(record.synced)}</small>}
            </section>}
            {!record && !error && <p>{t.loading}</p>}
            {error && <p role="alert">{t[error]}</p>}
          </div>
          {record?.status === "approved" && <a className="btn btn--primary" href={SIGN_IN_URL}>{t.login} →</a>}
          {record && <TrackingLinks locale={locale} token={token} />}
          {error !== "invalid" && token !== "preview" && <button type="button" disabled={busy} onClick={() => setRefresh(value => value + 1)}>{busy ? t.loading : t.retry}</button>}
        </article>
        <a href={WHATSAPP_URL} rel="noreferrer">{t.support} ↗</a>
      </main>
    </div>
  );
}
