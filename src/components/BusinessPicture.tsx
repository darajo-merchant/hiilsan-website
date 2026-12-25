import type { Locale } from "@/content/copy";
import s from "./BusinessPicture.module.css";

// One small picture per main business type on the Businesses page: its own daily work.
// CSS alone moves them, and they stand still for people who ask for less motion.

export const pictured = ["restaurants", "shops", "clothing", "hotels"] as const;
export type Pictured = (typeof pictured)[number];

const words = {
  en: {
    table: "Table 4", unpaid: "to pay", item: "Rice 5 kg", stock: "In stock",
    shirt: "Shirt", colours: ["Purple", "Teal", "Black"], free: "Free", guest: "Guest", clean: "Cleaning",
  },
  so: {
    table: "Miiska 4", unpaid: "ma bixin", item: "Bariis 5 kg", stock: "Kaydka",
    shirt: "Shaadh", colours: ["Carwaajis", "Cagaar", "Madow"], free: "Bannaan", guest: "Marti", clean: "Nadiifin",
  },
};

const TABLES = [[70, 72, 1], [200, 72, 0], [330, 72, 1], [70, 196, 0], [200, 196, 1], [330, 196, 0]];
const BARS = [3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1];
const LEFT = [[4, 9, 6, 2], [7, 3, 0, 5], [2, 8, 11, 1]];
const ROOMS = ["guest", "free", "guest", "clean", "free", "guest", "clean", "free"] as const;

export function BusinessPicture({ name, locale }: { name: Pictured; locale: Locale }) {
  const t = words[locale];
  if (name === "restaurants") {
    return (
      <div className={s.pic} aria-hidden="true">
        <svg className={s.floor} viewBox="0 0 400 268">
          {TABLES.map(([x, y, busy], i) => (
            <g key={i} transform={`translate(${x} ${y})`} className={i === 4 ? s.due : busy ? s.busy : undefined}>
              {[[-14, -44], [-14, 32], [-44, -14], [32, -14]].map(([a, b]) => (
                <rect key={`${a} ${b}`} className={s.seat} x={a} y={b} width={a === -14 ? 28 : 12} height={a === -14 ? 12 : 28} rx="6" />
              ))}
              <circle className={s.top} r="28" />
              <text textAnchor="middle" y="6">{i === 4 ? 4 : i === 3 ? 5 : i + 1}</text>
            </g>
          ))}
        </svg>
        <p className={s.bill}>{t.table}<b>$12.50</b><span>{t.unpaid}</span></p>
      </div>
    );
  }
  if (name === "shops") {
    return (
      <div className={s.pic} aria-hidden="true">
        <div className={s.label}>
          <p>{t.item}<b>$6.00</b></p>
          <div className={s.code}>
            <svg viewBox="0 0 79 30" preserveAspectRatio="none">
              {BARS.map((w, i) => <rect key={i} x={BARS.slice(0, i).reduce((n, b) => n + b + 1, 0)} width={w} height="30" />)}
            </svg>
            <i />
          </div>
          <p>{t.stock}<b className={s.count}><span>24</span><span>23</span></b></p>
        </div>
      </div>
    );
  }
  if (name === "clothing") {
    return (
      <div className={s.pic} aria-hidden="true">
        <div className={s.sizes}>
          <b>{t.shirt}</b>
          {["S", "M", "L", "XL"].map((x) => <span key={x} className={s.size}>{x}</span>)}
          {t.colours.map((c, r) => [
            <span key={c} className={s.colour}><i data-tone={r} />{c}</span>,
            ...LEFT[r].map((n, i) => <span key={c + i} className={s.cell} data-none={n === 0 || undefined} data-pick={(r === 2 && i === 2) || undefined}>{n}</span>),
          ])}
        </div>
      </div>
    );
  }
  return (
    <div className={s.pic} aria-hidden="true">
      <ul className={s.rooms}>
        {ROOMS.map((r, i) => (
          <li key={i} data-state={r}><b>{(i < 4 ? 201 : 97) + i}</b>{t[r]}</li>
        ))}
      </ul>
    </div>
  );
}