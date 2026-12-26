import { useEffect, useState } from "react";
import s from "./DemoPhone.module.css";

export type PhoneField = { label: string; example: string; value: string; pick?: boolean };
const TICK = 75; // ms for one typed letter

// When each field starts and stops, in ticks. A choice from a list lands at once.
function plan(fields: PhoneField[]) {
  let clock = 8;
  const times = fields.map(field => {
    const from = clock;
    const to = from + (field.pick ? 5 : field.example.length);
    clock = to + 6;
    return { from, to };
  });
  return { times, clock };
}

// A phone filling in the demo form. It types an example until the visitor starts; then it shows their own answers.
export function DemoPhone({ title, send, received, fields, sent }: {
  title: string; send: string; received: string; fields: PhoneField[]; sent: boolean;
}) {
  const own = fields.some(field => field.value.trim());
  const play = !own && !sent;
  const { times, clock } = plan(fields);
  const tap = clock + 4, done = tap + 5, end = done + 36;
  const [tick, setTick] = useState<number | null>(null); // null: filled in and still, also without scripts or motion
  useEffect(() => {
    if (!play || !matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)").matches) return;
    const timer = setInterval(() => setTick(now => ((now ?? -1) + 1) % end), TICK);
    return () => clearInterval(timer);
  }, [play, end]);
  const now = tick ?? clock;
  return (
    <div className={s.phone} aria-hidden="true">
      <div className={s.screen}>
        <div className={s.bar}><span>9:41</span></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/hiilsan-logo.svg" width="82" height="28" alt="" />
        <strong className={s.title}>{title}</strong>
        <div className={s.fields}>
          {fields.map((field, i) => {
            const { from, to } = times[i];
            const typing = play && now >= from && now < to + 3;
            const text = !play ? field.value : field.pick ? (now >= to ? field.example : "") : field.example.slice(0, Math.max(0, now - from));
            return (
              <div key={i} className={s.field} data-on={typing || undefined}>
                <small>{field.label}</small>
                <span>{text}{typing && !field.pick && <i />}</span>
              </div>
            );
          })}
        </div>
        <div className={s.send} data-tap={(play && now >= tap && now < done) || undefined}>{send}</div>
        <div className={s.done} data-on={sent || (play && now >= done) || undefined}>
          <svg viewBox="0 0 96 96"><circle cx="48" cy="48" r="48" /><path pathLength={1} d="M29 50l13 13 26-29" /></svg>
          <strong>{received}</strong>
        </div>
      </div>
    </div>
  );
}
