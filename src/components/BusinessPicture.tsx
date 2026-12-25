import type { Locale } from "@/content/copy";
import s from "./BusinessPicture.module.css";

// One picture per main business type: a thing people there handle every day, in the brand
// colours; only food keeps its own. No shadows. CSS alone moves them; they stand still for reduced motion.
// Keep what matters between x 62 and 418: narrow screens cut the sides.

export const pictured = ["restaurants", "shops", "clothing", "hotels"] as const;
export type Pictured = (typeof pictured)[number];

const words = {
  en: { table: "Table 5", unpaid: "to pay", rice: "RICE", stock: "In stock", guest: "Guest", clean: "Cleaning" },
  so: { table: "Miiska 5", unpaid: "ma bixin", rice: "BARIIS", stock: "Kaydka", guest: "Marti", clean: "Nadiifin" },
};

const BARS = [3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2];
const SEATED: Record<number, [number, string][]> = {
  0: [[0, "#a8542f"], [180, "#dfbf7c"]],
  2: [[90, "#dfbf7c"], [270, "#6f8f4e"], [0, "#a8542f"]],
  4: [[0, "#dfbf7c"], [90, "#a8542f"], [180, "#6f8f4e"], [270, "#dfbf7c"]],
};
const SHIRTS: [string, number, string][] = [["S", 4, "#2b1b66"], ["M", 9, "#47d1c1"], ["L", 6, "#fbfaff"], ["XL", 0, ""], ["XXL", 2, "#7a62cc"]];
const ROOMS = ["guest", "free", "guest", "clean", "free", "guest", "free", "free"];

function Room({ t }: { t: (typeof words)["en"] }) {
  return (
    <>
      <rect width="480" height="340" fill="#e9e6f3" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${112 + (i % 3) * 128} ${i < 3 ? 84 : 212})`}>
          {[0, 90, 180, 270].map((a) => <rect key={a} transform={`rotate(${a})`} x="-17" y="-54" width="34" height="13" rx="5" fill="#9d8bd3" />)}
          <circle r="38" fill="#492ba5" />
          {SEATED[i]?.map(([a, food]) => (
            <g key={a} transform={`rotate(${a})`}>
              <circle cy="-24" r="10.5" fill="#fff" />
              <circle cy="-24" r="6" fill={food} />
              <circle cx="14" cy="-19" r="4" fill="#fff" />
              <circle cx="14" cy="-19" r="2.8" fill="#a3541f" />
            </g>
          ))}
          <text textAnchor="middle" y="6" fontSize="17" fontWeight="600" fill="#fff">{i + 1}</text>
        </g>
      ))}
      <g className={s.bill}>
        <path d="M124 274h232v44l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5-8 5l-8-5z" fill="#fff" />
        <text x="138" y="299" fontSize="15" fill="#2b2f38">{t.table}</text>
        <text x="342" y="299" fontSize="15" textAnchor="end" fill="#5f6675"><tspan fontWeight="600" fill="#14171f">$12.50</tspan> {t.unpaid}</text>
      </g>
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
        {name === "restaurants" && <Room t={t} />}
        {name === "shops" && <Shelf t={t} />}
        {name === "clothing" && <Rail />}
        {name === "hotels" && <Keys t={t} />}
      </svg>
    </div>
  );
}