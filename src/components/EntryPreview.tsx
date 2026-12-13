"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { entryLinks, type Locale } from "@/content/copy";
import { businessTypes, entry } from "@/content/entry";
import { homeHref } from "@/content/pages";
import { TrackingLinks } from "./RequestTracking";
import { Shot } from "./Shot";
import { plans, usd } from "@/content/plans";
import styles from "./EntryPreview.module.css";

const groups = [["business", "type", "staff", "city", "plan", "cycle"], ["name", "phone", "email", "message"]] as const;
const empty = { business: "", type: "", staff: "", city: "", plan: "", cycle: plans.default_cycle as string, name: "", phone: "", email: "", message: "" };

export function EntryPreview({ locale, mode }: { locale: Locale; mode: "login" | "demo" }) {
  const [language, setLanguage] = useState(locale);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(empty);
  const [show, setShow] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const t = entry[language];
  const home = homeHref(language);
  const demo = mode === "demo";
  const live = demo && process.env.NEXT_PUBLIC_DEMO_INBOX === "1" && process.env.NEXT_PUBLIC_ENTRY_PREVIEW !== "1";
  const [whatsapp, setWhatsapp] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [tracking, setTracking] = useState("preview");
  const submission = useRef("");
  const finished = step === (demo ? 3 : 1);
  const types = Object.entries(businessTypes).map(([id, labels]) => ({ id, label: labels[language === "en" ? 0 : 1] }));

  const focusStep = useRef(false);
  function move(to: number) {
    focusStep.current = true;
    setFailed(false);
    setStep(to);
    setShow(false);
  }

  useLayoutEffect(() => {
    if (!focusStep.current) return;
    focusStep.current = false;
    title.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [step]);

  // The pricing page links here with ?plan=premium&cycle=yearly: start with that choice.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const plan = query.get("plan") ?? "";
    const cycle = query.get("cycle") ?? "";
    if (!plans.plans.some(p => p.key === plan)) return;
    // After the first paint, so the prerendered page and the browser agree when React takes over.
    const frame = requestAnimationFrame(() =>
      setValues(v => ({ ...v, plan, cycle: cycle === "monthly" || cycle === "yearly" ? cycle : v.cycle })));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("lang", language);
    document.title = (demo ? t.demo : t.open) + " | Hiilsan";
  }, [language, demo, t]);

  function switchLanguage(next: Locale) {
    setLanguage(next);
    window.history.replaceState(null, "", homeHref(next) + mode + "/");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    if (!live || step < 2) {
      move(step + 1);
      return;
    }
    setSending(true);
    setFailed(false);
    try {
      submission.current ||= crypto.randomUUID();
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          submission: submission.current,
          locale: language,
          whatsapp,
          business_name: values.business,
          business_type: values.type,
          owner_name: values.name,
          staff_count: values.staff === "" ? null : Number(values.staff),
          city: values.city,
          phone: values.phone,
          email: values.email,
          message: values.message,
          plan: values.plan || null,
          cycle: values.plan ? values.cycle : null,
        }),
      });
      const receipt = await response.json();
      if (response.status !== 202 || !receipt.accepted || !/^[a-f0-9]{64}$/.test(receipt.tracking)) {
        setFailed(true);
        return;
      }
      setTracking(receipt.tracking);
      setValues({ ...empty, cycle: values.cycle });
      submission.current = "";
      move(3);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  const done = live ? t.received : t.done;
  const heading = demo ? (finished ? done : t.demo) : (finished ? t.dashboard : t.welcome);
  return (
    <div className={styles.page} lang={language}>
      <header className={styles.header}>
        <a href={home} aria-label="Hiilsan">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/hiilsan-logo.svg" width="112" height="28" alt="" />
        </a>
        <div className={styles.languages}>
          {(["en", "so"] as const).map(code => (
            <button key={code} type="button" lang={code} aria-label={code === "en" ? "English" : "Soomaali"}
              aria-pressed={language === code} onClick={() => switchLanguage(code)}>{code.toUpperCase()}</button>
          ))}
        </div>
      </header>
      <main className={styles.layout}>
        <section className={styles.content}>
          <a className={styles.back} href={home}>← {t.back}</a>
          <div key={step} className={styles.panel}>
            <p className="eyebrow">{live ? "Hiilsan" : t.preview}</p>
            <h1 className="h2" ref={title} tabIndex={-1}>{heading}</h1>
            {finished ? (
              <>
                <p>{live ? t.accepted : demo ? t.confirmation : t.sampleView}</p>
                {!demo && <Shot name="hero" alt={t.dashboard} sizes="(max-width: 760px) 95vw, 500px" eager className={styles.dashboard} />}
                {demo ? <TrackingLinks locale={language} token={tracking} confirmation /> : (
                  <button className="btn btn--primary btn--lg" onClick={() => move(0)}>{t.exit}</button>
                )}
              </>
            ) : demo ? (
              <form autoComplete="off" onSubmit={submit}>
                <ol className={styles.progress}>
                  {t.steps.map((label, index) => (
                    <li key={index} aria-current={step === index ? "step" : undefined} data-reached={step >= index}>
                      {label}
                    </li>
                  ))}
                </ol>
                <p>{live && step === 2 ? t.review : t.intro[step]}</p>
                {step < 2 ? (
                  <div className={styles.fields}>
                    {groups[step].map(field => {
                      if (field === "cycle" && !values.plan) return null;
                      const optional = ["staff", "city", "plan", "cycle", "email", "message"].includes(field);
                      const bind = {
                        value: values[field],
                        required: !optional,
                        onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
                          setValues({ ...values, [field]: event.target.value }),
                      };
                      return (
                        <label key={field} className={["staff", "city", "plan", "cycle"].includes(field) ? styles.half : undefined}>
                          <span>{t.fields[field]} {optional && field !== "cycle" && <small>{t.optional}</small>}</span>
                          {field === "plan" ? (
                            <select {...bind}>
                              <option value="">{t.planNone}</option>
                              {plans.plans.map(p => <option key={p.key} value={p.key}>{p.name}</option>)}
                            </select>
                          ) : field === "cycle" ? (
                            <select {...bind}>
                              {(["monthly", "yearly"] as const).map(c => (
                                <option key={c} value={c}>{t.cycles[c]}, {t.perMonth.replace("{price}", usd(plans.plans.find(p => p.key === values.plan)?.[c] ?? 0))}</option>
                              ))}
                            </select>
                          ) : field === "type" ? (
                            <select {...bind}>
                              <option value="">{t.choose}</option>
                              {types.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                            </select>
                          ) : field === "message" ? (
                            <textarea {...bind} rows={3} maxLength={1000} />
                          ) : field === "staff" ? (
                            <input {...bind} type="number" min="0" max="100000" inputMode="numeric" placeholder="5" />
                          ) : field === "phone" ? (
                            <input {...bind} type="tel" maxLength={40} pattern={String.raw`\+?(?:[0-9] ?){7,15}`} title={t.phoneHint} placeholder="+252 61 000 0000" />
                          ) : (
                            <input {...bind} type={field === "email" ? "email" : "text"} maxLength={field === "name" || field === "city" ? 120 : 150}
                              pattern={optional ? undefined : ".*\\S.*"} placeholder={field === "business" ? "Hiilsan Café" : undefined} />
                          )}
                        </label>
                      );
                    })}
                    {step === 1 && (
                      <label className={styles.consent}>
                        <input type="checkbox" checked={whatsapp} onChange={event => setWhatsapp(event.target.checked)} />
                        {t.whatsapp}
                      </label>
                    )}
                  </div>
                ) : groups.map((group, index) => (
                  <section key={index} className={styles.review}>
                    <div><h2 className="h4">{t.steps[index]}</h2>
                      <button type="button" disabled={sending} aria-label={t.edit + " " + t.steps[index]} onClick={() => move(index)}>{t.edit}</button>
                    </div>
                    <dl>
                      {group.map(field => values[field].trim() && (
                        <div key={field}><dt>{t.fields[field]}</dt><dd>{field === "type" ? types.find(type => type.id === values.type)?.label
                          : field === "plan" ? plans.plans.find(p => p.key === values.plan)?.name
                          : field === "cycle" ? (values.plan ? t.cycles[values.cycle as "monthly" | "yearly"] : null) : values[field]}</dd></div>
                      ))}
                    </dl>
                    {index === 1 && whatsapp && <p className={styles.notice}>{t.whatsapp}</p>}
                  </section>
                ))}
                <p className={styles.notice}>{live ? <a href="/privacy/">{t.privacy}</a> : t.notice}</p>
                {failed && <p role="alert">{t.error}</p>}
                <div className={styles.actions}>
                  {step > 0 && <button className="btn btn--secondary btn--lg" type="button" disabled={sending} onClick={() => move(step - 1)}>{t.backStep}</button>}
                  <button className="btn btn--primary btn--lg" type="submit" disabled={sending}>{sending ? t.sending : step < 2 ? t.next : live ? t.send : t.finish} →</button>
                </div>
              </form>
            ) : (
              <>
                <p>{t.sample}</p>
                <div className={styles.fields}>
                  <label>{t.user}<input readOnly value="owner@example.com" /></label>
                  <div className={styles.passField}>
                    <label htmlFor="sample-password">{t.password}</label>
                    <span className={styles.password}>
                      <input id="sample-password" readOnly type={show ? "text" : "password"} autoComplete="off" value="Hiilsan-demo" />
                      <button type="button" aria-pressed={show} onClick={() => setShow(!show)}>{show ? t.hide : t.show}</button>
                    </span>
                  </div>
                </div>
                <button className="btn btn--primary btn--lg" onClick={() => move(1)}>{t.login} →</button>
              </>
            )}
            {!(finished && demo) && <p className={styles.cross}>{demo ? t.existing : t.newHere} <a href={demo ? entryLinks(language).login : entryLinks(language).demo}>{demo ? t.open : t.demo}</a></p>}
          </div>
        </section>
        <aside className={styles.visual}>
          <h2 className="h2">{demo ? t.demoHeading : t.heading}</h2>
          <p>{demo ? t.demoCaption : t.caption}</p>
          <picture>
            <source media="(max-width: 899px)" srcSet="/brand/hiilsan-logo.svg" />
            <img alt="" src={demo ? "/screens/pos-mockup-9e92e241-1600.webp" : "/screens/hero-mockup-1502902b-1600.webp"} width="960" height="640" />
          </picture>
        </aside>
      </main>
    </div>
  );
}
