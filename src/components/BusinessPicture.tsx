import type { Locale } from "@/content/copy";
import s from "./BusinessPicture.module.css";

// One picture per main business type: a thing people there handle every day, in the brand
// colours; the menu uses a real photo. No shadows. CSS alone moves them; they stand still for reduced motion.
// Keep what matters between x 62 and 418: narrow screens cut the sides.

export const pictured = ["restaurants", "shops", "clothing", "hotels"] as const;
export type Pictured = (typeof pictured)[number];

const words = {
  en: { table: "Table 5", menu: "Menu", rice: "RICE", stock: "In stock", guest: "Guest", clean: "Cleaning" },
  so: { table: "Miiska 5", menu: "Cuntada", rice: "BARIIS", stock: "Kaydka", guest: "Marti", clean: "Nadiifin" },
};

const BARS = [3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2];
// Adds up to the $12.50 on the bill
const DISHES = [["Suqaar", "$7.00"], ["Casiir mango", "$3.00"], ["Shuwaarmo", "$2.00"], ["Canjeero", "$0.50"]];
const SHIRTS: [string, number, string][] = [["S", 4, "#2b1b66"], ["M", 9, "#47d1c1"], ["L", 6, "#fbfaff"], ["XL", 0, ""], ["XXL", 2, "#7a62cc"]];
const ROOMS = ["guest", "free", "guest", "clean", "free", "guest", "free", "free"];

function Menu({ t }: { t: (typeof words)["en"] }) {
  return (
    <>
      <image href="/screens/menu-mango-800.webp" x="-10" width="227" height="340" preserveAspectRatio="xMidYMid slice" />
      <rect x="200" width="280" height="340" fill="#f3f0fb" />
      <text x="222" y="62" fontSize="30" fontWeight="600" letterSpacing="-1" fill="#120b2e">{t.menu}</text>
      {DISHES.map(([dish, price], i) => (
        <g key={dish} transform={`translate(0 ${112 + i * 42})`} fontSize="16" fill="#120b2e">
          <text x="222" fontWeight="500">{dish}</text>
          <text x="414" textAnchor="end">{price}</text>
        </g>
      ))}
      <rect x="200" y="276" width="280" height="64" fill="#492ba5" />
      <text x="222" y="314" fontSize="16" fill="#fff">{t.table}</text>
      <text x="414" y="315" fontSize="20" fontWeight="600" textAnchor="end" fill="#fff">$12.50</text>
    </>
  );
}

function Shelf({ t }: { t: (typeof words)["en"] }) {
  return (
    <>
      <rect width="480" height="340" fill="#e9e6f3" />
      <rect width="480" height="50" fill="#492ba5" />
      {[74, 158, 242].map((x) => (
        <g key={x} transform={`translate(${x} 88)`} className={x === 242 ? s.sold : undefined}>
          <path d="M6 6Q38 -4 70 6L74 24Q78 78 72 128H4Q-2 78 2 24Z" fill="#ffffff" />
          <path d="M6 6Q38 -4 70 6L73 20Q38 11 3 20Z" fill="#d9d4e9" />
          <path d="M1 48H75V92H1Z" fill="#47d1c1" />
          <text x="38" y="69" textAnchor="middle" fontSize="15" fontWeight="700" fill="#120b2e">{t.rice}</text>
          <text x="38" y="85" textAnchor="middle" fontSize="12" fill="#120b2e">5 kg</text>
        </g>
      ))}
      {[340, 386, 432].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? 96 : 146})`}>
          {i === 1 ? (
            <>
              <path d="M13 0H25V18Q38 26 38 44V120H0V44Q0 26 13 18Z" fill="#dca638" />
              <rect x="12" y="-8" width="14" height="12" rx="2" fill="#120b2e" />
              <rect y="56" width="38" height="38" fill="#ffffff" />
            </>
          ) : (
            <>
              <rect width="40" height="70" rx="3" fill="#7a62cc" />
              <rect y="20" width="40" height="28" fill="#ffffff" />
            </>
          )}
        </g>
      ))}
      <rect y="216" width="480" height="124" fill="#492ba5" />
      <rect x="110" y="232" width="260" height="72" rx="4" fill="#fff" />
      <g transform="translate(126 246)" fill="#14171f">
        {BARS.map((w, i) => <rect key={i} x={BARS.slice(0, i).reduce((n, b) => n + b + 1.2, 0) * 1.7} width={w * 1.7} height="44" />)}
      </g>
      <rect className={s.laser} x="126" y="240" width="2.500" height="56" fill="#d5382a" />
      <text x="354" y="262" textAnchor="end" fontSize="20" fontWeight="600" fill="#14171f">$6.00</text>
      <text x="338" y="288" textAnchor="end" fontSize="13" fill="#5f6675">{t.stock}</text>
      <g fontSize="13" fontWeight="600" textAnchor="end" fill="#14171f">
        <text className={s.before} x="358" y="288">24</text>
        <text className={s.after} x="358" y="288">23</text>
      </g>
    </>
  );
}

function Rail() {
  return (
    <>
      <rect width="480" height="340" fill="#e9e6f3" />
      <rect y="308" width="480" height="32" fill="#492ba5" />
      <rect y="42" width="480" height="7" fill="#120b2e" />
      {SHIRTS.map(([size, left, colour], i) => (
        <g key={size} transform={`translate(${88 + i * 76} 46)`}>
          <g transform="scale(0.9)"><g className={left ? s.hang : undefined}>
            <path d="M0 14V6a5 5 0 1 1 5 5M0 14L-30 32H30Z" fill="none" stroke="#6f5bb5" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
            {left > 0 && (
              <>
                <path d="M-13 20L-35 34L-41 72L-26 76L-25 60V156H25V60L26 76L41 72L35 34L13 20Q0 34 -13 20Z" fill={colour} />
                <path d="M-13 20Q0 34 13 20M0 27V156M-25 60L-27 44M25 60L27 44" fill="none" stroke={colour === "#fbfaff" ? "#cfc8e4" : "#000"} strokeOpacity={colour === "#fbfaff" ? 1 : 0.22} strokeWidth="1.500" />
                {[48, 72, 96, 120, 144].map((y) => <circle key={y} cx="4.500" cy={y} r="1.600" fill={colour === "#fbfaff" ? "#b3aacd" : "#fff"} fillOpacity={colour === "#fbfaff" ? 1 : 0.7} />)}
              </>
            )}
          </g></g>
          <path d="M-25 184H25V238H-25Z" fill={left ? "#fff" : "none"} stroke={left ? "none" : "#a99fc8"} strokeDasharray="4 4" />
          <text textAnchor="middle" y="203" fontSize="13" fill="#5f6675">{size}</text>
          <text textAnchor="middle" y="228" fontSize="21" fontWeight="600" fill={left ? "#14171f" : "#5f6675"}>{left}</text>
        </g>
      ))}
    </>
  );
}

function Keys({ t }: { t: (typeof words)["en"] }) {
  return (
    <>
      <rect width="480" height="340" fill="#e9e6f3" />
      <rect x="58" y="22" width="364" height="296" rx="6" fill="#3a2187" />
      {ROOMS.map((r, i) => (
        <g key={i} transform={`translate(${108 + (i % 4) * 88} ${i < 4 ? 40 : 184})`}>
          <rect x="-29" width="58" height="25" rx="3" fill="#47d1c1" />
          <text textAnchor="middle" y="18" fontSize="16" fontWeight="600" fill="#120b2e">{(i < 4 ? 201 : 97) + i}</text>
          <circle cy="42" r="4" fill="#b9abe6" />
          {r === "guest" && <text textAnchor="middle" y="76" fontSize="14" fill="#dcd4f5">{t.guest}</text>}
          {r === "free" && (
            <g className={s.key} fill="none" stroke="#ffffff" strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round">
              <circle cy="54" r="11" />
              <path d="M0 65V106M0 94H10M0 104H13" />
            </g>
          )}
          {r === "clean" && (
            <>
              <path d="M0 42L-14 58M0 42L14 58" stroke="#b9abe6" strokeWidth="1.500" />
              <rect x="-38" y="57" width="76" height="34" rx="3" fill="#fff" />
              <text textAnchor="middle" y="79" fontSize="14" fontWeight="500" fill="#492ba5">{t.clean}</text>
            </>
          )}
        </g>
      ))}
    </>
  );
}

export function BusinessPicture({ name, locale }: { name: Pictured; locale: Locale }) {
  const t = words[locale];
  return (
    <div className={s.pic} aria-hidden="true">
      <svg viewBox="0 0 480 340" preserveAspectRatio="xMidYMid slice">
        {name === "restaurants" && <Menu t={t} />}
        {name === "shops" && <Shelf t={t} />}
        {name === "clothing" && <Rail />}
        {name === "hotels" && <Keys t={t} />}
      </svg>
    </div>
  );
}