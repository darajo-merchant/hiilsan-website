"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Copy, Locale } from "@/content/copy";
import { journey } from "@/content/journey";
import { StoryPath } from "./StoryPath";
import s from "./Journey.module.css";

// One order slip travels through five places while the visitor scrolls.
// Each scene holds a resting copy of the slip that marks where it stops; the
// moving slip flies between those marks, so the layout lives in the CSS alone.
// Without scripts, with reduced motion or in a very short window the scenes are stacked.

// Timeline units; scene n is settled at time n. The same lengths are --length in the CSS.
const LENGTH = 4.8;
const LENGTH_TOUCH = 4.5;
// --length on a touch screen, where the scroll only picks the place. The first place rests at the start and the
// last one at the very end; the others are LEAD further on. That leaves room at both ends for a hard swipe.
const SCROLL_TOUCH = 6.5;
const LEAD = 0.5; // --lead
const SWIPE = 0.04; // how far a finger must go to open the next place, in steps
const own = (food: { shawarma: string; fries: string }) => ({ no: "0778", lines: [[`1 × ${food.shawarma}`, "$2.00"], [`1 × ${food.fries}`, "$0.50"], ["VAT 5%", "$0.13"]], total: "$2.63" });
// Other tables' food. Drinks are not made in the kitchen, so none are listed here.
const others = (food: { rice: string; fish: string; pasta: string; meat: string }) => [
  { no: "0777", lines: [[`2 × ${food.rice}`, "$6.00"], [`1 × ${food.fish}`, "$4.00"], ["VAT 5%", "$0.50"]], total: "$10.50" },
  { no: "0776", lines: [[`1 × ${food.pasta}`, "$2.50"], [`1 × ${food.meat}`, "$3.50"], ["VAT 5%", "$0.30"]], total: "$6.30" },
];

// Under a finger the story goes one place at a time: every swipe, small or hard, brings the next place
// at once, and it always finishes.
const TOUCH = "(hover: none) and (pointer: coarse)";

type Order = { no: string; lines: string[][]; total: string };

function Slip({ data, table, status, step = 0, total, reading, checked, paid = true }: { data: Order; table: string; status: string; step?: number; total: string; reading?: number; checked?: boolean; paid?: boolean }) {
  return (
    <div className={s.slip}>
      <div className={s.slipHead}>
        <strong>{table}</strong>
        <span className={s.no}>
          #{data.no}
          <svg viewBox="0 0 24 24">
            <image href="/brand/hiilsan-mark.svg" width="24" height="24" />
          </svg>
        </span>
      </div>
      {data.lines.map(([name, price], i) => (
        <div className={s.line} key={name} data-on={reading === i || undefined}>
          <span>{name}</span>
          <span>{price}</span>
        </div>
      ))}
      <div className={s.slipTotal} data-on={reading === 9 || undefined}>
        <span>{total}</span>
        <strong>{data.total}</strong>
      </div>
      <div className={s.status} data-status data-paid={(step >= 3 && paid) || undefined} data-checked={(step === 2 && checked) || (step === 3 && !paid) || undefined}>
        <span key={status}>{status}</span>
      </div>
    </div>
  );
}

/** Table 5 seen from above. The code is a drawing, not a real QR code. */
function TableTop({ table, scan }: { table: string; scan: string }) {
  const dots = [0, 2, 3, 5, 7, 8, 10, 13, 14, 16, 17, 19, 22, 24];
  return (
    <>
      <svg className={s.top} viewBox="0 0 640 640" aria-hidden="true">
        {/* Two guests: two seats in brand colour, the free ones grey. */}
        {[45, 135, 225, 315].map((a) => (
          <g key={a} transform={`rotate(${a} 320 320)`}>
            <rect x="250" y="14" width="140" height="96" rx="34" fill={a % 180 === 45 ? "#e5def6" : "#eef0f4"} />
            <rect x="262" y="8" width="116" height="26" rx="13" fill={a % 180 === 45 ? "#492ba5" : "#d3d6de"} />
          </g>
        ))}
        <circle cx="320" cy="320" r="244" fill="#fff" stroke="#d3d6de" strokeWidth="2" />
      </svg>
      <div className={s.code}>
        <svg viewBox="0 0 70 70" aria-hidden="true" fill="currentColor">
          {[[0, 0], [48, 0], [0, 48]].map(([x, y]) => (
            <path key={`${x}-${y}`} fillRule="evenodd" d={`M${x} ${y}h22v22h-22zM${x + 4} ${y + 4}v14h14v-14zM${x + 8} ${y + 8}h6v6h-6z`} />
          ))}
          {dots.map((d) => (
            <rect key={d} x={26 + (d % 5) * 9} y={26 + Math.floor(d / 5) * 9} width="7" height="7" />
          ))}
          <rect x="24" y="24" width="22" height="22" rx="4" fill="#fff" />
          <path d="M27 2h7v7h-7zM36 12h7v7h-7zM2 27h7v7h-7zM12 36h7v7h-7z" />
        </svg>
        <strong>{table}</strong>
        <span>{scan}</span>
      </div>
    </>
  );
}

// The cook's left arm: on the plate, up at the order slip, holding it to read.
const ARM = {
  rest: "M268 206C250 226 240 246 240 266",
  up: "M268 206C248 206 234 172 230 128",
  read: "M268 206C252 232 230 222 228 194",
  serve: "M268 206C244 212 222 228 210 246",
};

/** The kitchen: a cook at the stove, and Table 5's shawarma and fries on the counter. */
function Kitchen() {
  const skin = "#8a5a3c";
  const line = { stroke: "#d3d6de", strokeWidth: 2 };
  return (
    <svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path d="M250 304V222C250 188 276 172 304 168H356C384 172 410 188 410 222V304Z" fill="#fff" {...line} />
      <rect x="316" y="146" width="28" height="30" fill="#734930" />
      <g data-head>
      <rect x="296" y="82" width="68" height="78" rx="32" fill={skin} />
      <path d="M292 76C262 66 266 26 300 30C308 6 352 6 360 30C394 26 398 66 368 76V98H292Z" fill="#fff" {...line} />
      <path d="M292 78H368" fill="none" {...line} />
      <g data-eyes>
        <circle cx="317" cy="119" r="3.5" fill="#0e1220" />
        <circle cx="343" cy="119" r="3.5" fill="#0e1220" />
      </g>
      <path d="M320 137C326 143 334 143 340 137" fill="none" stroke="#0e1220" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <path d="M300 166H360L330 192Z" fill="#492ba5" />
      {[214, 240, 266].map((y) => (
        <circle key={y} cx="330" cy={y} r="4" fill="#492ba5" />
      ))}
      <rect x="0" y="300" width="640" height="120" fill="#e4e6ec" />
      <path d="M150 316V420M300 316V420" {...line} />
      <rect x="0" y="300" width="640" height="14" fill="#0e1220" />
      <rect x="450" y="314" width="174" height="106" fill="#3d4454" />
      {[484, 518, 556, 590].map((x) => (
        <circle key={x} cx={x} cy="334" r="7" fill="#eef0f4" />
      ))}
      <rect x="474" y="354" width="126" height="50" rx="8" fill="#0e1220" />
      <rect x="474" y="292" width="126" height="8" rx="2" fill="#5f6675" />
      <g data-pan>
        <rect x="430" y="272" width="66" height="9" rx="4.5" fill="#0e1220" />
        <path d="M486 264H590L582 286C581 290 578 292 574 292H502C498 292 495 290 494 286Z" fill="#0e1220" />
        <ellipse cx="538" cy="264" rx="52" ry="8" fill="#5f6675" />
      </g>
      {/* pieces of meat */}
      {[504, 524, 546, 566].map((x, i) => (
        <rect key={x} data-toss x={x - 11} y={i % 2 ? 259 : 256} width="24" height="9" rx="4.5" fill={i % 2 ? "#9a5a34" : "#b06b3f"} />
      ))}
      <ellipse cx="160" cy="290" rx="66" ry="10" fill="#fff" {...line} />
      <g data-dish>
        <path d="M178 285L172 262M185 285L183 255M192 285L194 259M199 285L206 264" fill="none" stroke="#e9b44c" strokeWidth="6" strokeLinecap="round" />
        <rect x="102" y="260" width="74" height="26" rx="13" fill="#d9a566" />
        <path d="M115 260H144V286H115C98 286 98 260 115 260Z" fill="#492ba5" />
      </g>
      {/* arms last: one hand on the plate, one on the pan */}
      {[ARM.rest, "M392 206C410 226 422 244 430 264"].map((d, i) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path data-reach={i ? undefined : ""} data-cook={i ? "" : undefined} d={d} stroke="#d3d6de" strokeWidth="38" />
          <path data-reach={i ? undefined : ""} data-cook={i ? "" : undefined} d={d} stroke="#fff" strokeWidth="34" />
        </g>
      ))}
      <circle data-grip cx="237" cy="284" r="14" fill={skin} />
      <circle data-pan cx="437" cy="277" r="14" fill={skin} />
    </svg>
  );
}

// The cashier's arm: a shoulder, an elbow and a straight forearm. `reach` is the length from
// the elbow to the fingertip, and forearm and hand lie on one line at `angle`.
const SHOULDER = [159, 281];
const pose = (reach: number, x: number, y: number, angle: number) => {
  const [c, n] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
  // The middle of the wrist is 3 below the line of the finger.
  const at = (back: number) => [x - back * c - 3 * n, y - back * n + 3 * c];
  const [[sx, sy], elbow, wrist] = [SHOULDER, at(reach), at(50)];
  const near = (p: number[]) => elbow.map((v, i) => v + (p[i] - v) * 0.22);
  const f = (...p: number[][]) => p.flat().map((v) => v.toFixed(1)).join(" ");
  return [`M${sx} ${sy}L${f(near([sx, sy]))}Q${f(elbow, near(wrist))}L${f(wrist)}`, `translate(${x} ${y}) rotate(${angle})`] as const;
};
const POINT = {
  rest: pose(88, 236, 417, 18), // a loose hand on the counter
  first: pose(166, 243, 154, -76),
  second: pose(154, 243, 179, -71),
  sum: pose(122, 243, 250, -52),
  button: pose(120, 292, 304, -19),
  press: pose(121, 297.7, 302, -19),
};
// The forefinger: folded in while the hand rests, stretched out to point.
const FOLD = { in: "translate(-14 0) scale(0.5 1)", out: "translate(0 0) scale(1 1)" };

/** Drawn twice: with the cashier, and on top of the slip while the bill is checked. */
function Arm() {
  const skin = "#8a5a3c";
  const edge = { fill: skin, stroke: "#734930", strokeWidth: 1.2 };
  return (
    <>
      <path data-arm d={POINT.rest[0]} fill="none" stroke="#3a2187" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" />
      <path data-arm d={POINT.rest[0]} fill="none" stroke="#492ba5" strokeWidth="31" strokeLinecap="round" strokeLinejoin="round" />
      {/* the shoulder runs into the uniform, without an outline of its own */}
      <circle cx={SHOULDER[0]} cy={SHOULDER[1]} r="17.300" fill="#492ba5" />
      <g data-palm transform={POINT.rest[1]}>
        <rect x="-50" y="-10" width="34" height="26" rx="11" {...edge} />
        <g data-index transform={FOLD.in}>
          <rect x="-30" y="-5" width="30" height="10" rx="5" {...edge} />
          <path d="M-6 -3.200h3c2 0 2.500 2 2 3.700h-5z" fill="#c99a7c" />
        </g>
        <rect x="-32" y="4" width="17" height="8" rx="4" {...edge} />
        <rect x="-33" y="10" width="15" height="7.5" rx="3.7" {...edge} />
        <rect x="-38" y="-13" width="20" height="8.500" rx="4.2" transform="rotate(12 -38 -13)" {...edge} />
        <rect x="-56" y="-14" width="11" height="34" rx="4" fill="#fff" stroke="#d3d6de" />
      </g>
    </>
  );
}

/** The till: a cashier, a cash drawer, and a screen where the order slip lands as the bill. */
function Till({ branch }: { branch: string }) {
  const skin = "#8a5a3c";
  return (
    <svg viewBox="0 0 480 520" aria-hidden="true">
      {/* the cashier in uniform */}
      <path d="M8 432V318C8 276 36 254 70 246L100 240L130 246C164 254 192 276 192 318V432Z" fill="#492ba5" />
      <path d="M60 246L100 300L140 246L128 236H72Z" fill="#fff" />
      <path d="M100 300V432" stroke="#3a2187" strokeWidth="2" />
      <rect x="38" y="310" width="30" height="10" rx="2.500" fill="#fff" />
      <path d="M54 150C54 84 146 84 146 150C146 190 152 214 146 236C130 262 70 262 54 236C48 214 54 190 54 150Z" fill="#21134f" />
      <g data-face>
        <ellipse cx="100" cy="154" rx="30" ry="37" fill={skin} />
        <g data-look>
          <circle cx="89" cy="150" r="3.2" fill="#0e1220" />
          <circle cx="111" cy="150" r="3.2" fill="#0e1220" />
        </g>
        <path d="M83 140C86 137 92 137 95 139M105 139C108 137 114 137 117 140" fill="none" stroke="#3b2417" strokeWidth="2" strokeLinecap="round" />
        <path d="M91 169C96 174 104 174 109 169" fill="none" stroke="#3b2417" strokeWidth="2.200" strokeLinecap="round" />
      </g>
      {/* counter, cash drawer, terminal */}
      <rect x="0" y="430" width="480" height="90" fill="#eef0f4" />
      <rect x="0" y="430" width="480" height="8" fill="#d3d6de" />
      <rect x="230" y="386" width="226" height="44" rx="5" fill="#3d4454" />
      <rect x="238" y="394" width="210" height="28" rx="3" fill="none" stroke="#5f6675" strokeWidth="1.500" />
      <rect x="320" y="405" width="46" height="5" rx="2.500" fill="#b7b0cf" />
      <path d="M326 346H360L366 380H320Z" fill="#b9bdc8" />
      <rect x="296" y="378" width="94" height="8" rx="4" fill="#8a90a0" />
      <rect x="216" y="26" width="254" height="326" rx="14" fill="#0e1220" />
      <rect x="222" y="32" width="242" height="314" rx="9" fill="#f6f7f9" />
      <path d="M222 66V41C222 36 226 32 231 32H455C460 32 464 36 464 41V66Z" fill="#492ba5" />
      <image href="/brand/hiilsan-logo-light.svg" x="231" y="40" width="64" height="18" preserveAspectRatio="xMinYMid meet" />
      <g className={s.menu}>
        <text x="455" y="53" textAnchor="end" fill="#fff" fontSize="10.500" fontWeight="500">
          {branch}
        </text>
      </g>
      <g data-home>
        <Arm />
      </g>
    </svg>
  );
}

/** The guest's pointing hand. The fingertip is at 0, 0. */
function Finger() {
  const fold = "#734930";
  const edge = { fill: "#8a5a3c", stroke: fold, strokeWidth: 1.5 };
  return (
      <g transform="rotate(-38)">
        <path d="M-12 132H42L72 560H-42Z" fill="#492ba5" />
        <path d="M-9 9C-9-3 9-3 9 9V66C22 60 42 66 44 82L42 138H-12C-20 116-14 92-9 78Z" {...edge} />
        <path d="M10 68V92M22 66V90M33 70V90" fill="none" stroke={fold} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M-5 8c0-7 10-7 10 0v5c-3 2-7 2-10 0z" fill="#c99a7c" />
        <rect x="-16" y="128" width="62" height="14" rx="7" fill="#47d1c1" />
      </g>
  );
}

/**
 * A guest's hand with a phone. It rests at the table with the order sent. The scan, the menu
 * and the finger that chooses from it play once by themselves (see the scan timeline below).
 */
function Hand({ cafe, table, food, send }: { cafe: string; table: string; food: { shawarma: string; fries: string; rice: string }; send: string }) {
  const skin = "#8a5a3c";
  const fold = "#734930";
  const edge = { fill: skin, stroke: fold, strokeWidth: 1.5 };
  const menu = [
    [food.shawarma, "$2.00"],
    [food.fries, "$0.50"],
    [food.rice, "$3.00"],
  ];
  return (
    <svg className={s.hand} data-hand viewBox="0 0 200 360" aria-hidden="true">
      <g data-sway>
        <path d="M58 150C44 178 44 214 58 246L70 300H140L148 240C162 214 162 178 150 150Z" fill={skin} />
        <path d="M62 286H148L158 360H50Z" fill="#492ba5" />
        <rect x="58" y="280" width="94" height="16" rx="8" fill="#47d1c1" />
        <rect x="50" y="8" width="104" height="206" rx="18" fill="#0e1220" />
        <rect x="56" y="14" width="92" height="194" rx="13" fill="#120b2e" />
        <g className={s.menu}>
          <text x="102" y="36" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="600">
            {cafe}
          </text>
        </g>
        <g data-cam style={{ opacity: 0 }}>
          <g fill="#fff">
            {[[74, 78], [110, 78], [74, 114]].map(([x, y]) => (
              <path key={`${x}-${y}`} fillRule="evenodd" d={`M${x} ${y}h20v20h-20zM${x + 4} ${y + 4}v12h12v-12zM${x + 7} ${y + 7}h6v6h-6z`} />
            ))}
            <path d="M99 80h6v6h-6zM99 92h6v6h-6zM76 103h6v6h-6zM90 103h6v6h-6zM100 104h8v8h-8zM114 103h6v6h-6zM124 110h6v6h-6zM108 118h8v8h-8zM120 124h10v10h-10zM99 126h6v8h-6z" />
          </g>
          <path d="M66 84V70h14M124 70h14v14M138 128v14h-14M80 142H66v-14" fill="none" stroke="#47d1c1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect data-beam x="64" y="70" width="76" height="3" rx="1.5" fill="#47d1c1" />
        </g>
        <g data-menu style={{ opacity: 0 }} className={s.menu}>
          <text x="102" y="53" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="600">
            {table}
          </text>
          {menu.map(([name, price], i) => (
            <g key={name} transform={`translate(0 ${62 + i * 30})`}>
              <rect data-pick={i} width="80" height="26" x="62" rx="7" fill="#492ba5" style={{ opacity: 0 }} />
              <text x="68" y="11.5" fill="#fff" fontSize="8.5" fontWeight="500">
                {name}
              </text>
              <text x="68" y="21" fill="#b7b0cf" fontSize="7">
                {price}
              </text>
              <circle cx="131" cy="13" r="7" fill="none" stroke="#b7b0cf" strokeWidth="1.2" />
              <path d="M127.500 13h7M131 9.500v7" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
              <g data-pick={i} style={{ opacity: 0 }}>
                <circle cx="131" cy="13" r="7.500" fill="#47d1c1" />
                <path d="M127.800 13.200l2.300 2.300 4-4.400" fill="none" stroke="#120b2e" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          ))}
          <g data-button>
            <rect x="70" y="160" width="64" height="22" rx="11" fill="#47d1c1" />
            <text x="102" y="174" textAnchor="middle" fill="#120b2e" fontSize="8" fontWeight="600">
              {send}
            </text>
          </g>
        </g>
        <g data-sent>
          <circle cx="102" cy="100" r="27" fill="#47d1c1" />
          <path d="M90 101l8.500 8.500L115 92" fill="none" stroke="#120b2e" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="76" y="142" width="52" height="6" rx="3" fill="#fff" />
          <rect x="84" y="155" width="36" height="5" rx="2.5" fill="#b7b0cf" />
        </g>
        {[106, 130, 154, 177].map((y, i) => (
          <rect key={y} x={38 + (i === 3 ? 3 : 0)} y={y} width={i === 3 ? 22 : 24} height="20" rx="10" {...edge} />
        ))}
        <path d="M150 238C166 214 170 176 160 146C156 134 143 138 145 151C147 174 142 192 128 210Z" {...edge} />
        <path d="M148 146c2-5 7-5 9 0l2 8c-3 3-7 3-10 1z" fill="#c99a7c" />
      </g>
      <g data-finger style={{ opacity: 0 }}>
        <Finger />
      </g>
    </svg>
  );
}

export function Journey({ t, locale }: { t: Copy; locale: Locale }) {
  const j = journey[locale];
  const root = useRef<HTMLElement>(null);
  const sum = useRef<HTMLElement>(null);
  const bar = useRef<HTMLElement>(null);
  const now = useRef<HTMLSpanElement>(null);
  const over = useRef<HTMLSpanElement>(null);
  const [live, setLive] = useState<boolean | null>(null); // null until the page has started
  const [active, setActive] = useState(0);
  const [landed, setLanded] = useState(true);
  const [reading, setReading] = useState(-1);
  const [checked, setChecked] = useState(false);
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    const sync = () => {
      const on = !calm.matches && innerHeight >= 560;
      setLive(on);
      setLanded(!on);
    };
    // A phone's address bar changes the height while scrolling, so only a new width counts.
    const resize = () => {
      if (innerWidth === width) return;
      width = innerWidth;
      sync();
    };
    resize();
    addEventListener("resize", resize);
    calm.addEventListener("change", sync);
    return () => {
      removeEventListener("resize", resize);
      calm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!live) return;
    gsap.registerPlugin(ScrollTrigger);
    const section = root.current!;
    const touch = matchMedia(TOUCH).matches;
    const wide = touch ? 1.27 : 1; // how much of the way to the next place is spent moving
    const ease = (name: string, kind: string) => (touch ? `sine.${kind}` : `${name}.${kind}`);
    const q = gsap.utils.selector(section);
    const stage = q<HTMLElement>("[data-stage]")[0];
    const slip = q<HTMLElement>("[data-slip]")[0];
    const marks = q<HTMLElement>("[data-mark]");
    const lift = q<HTMLElement>("[data-lift]")[0];
    const row = q<HTMLElement>("[data-row]")[0];
    // Position inside the stage, read from the layout so running transforms don't count.
    const centre = (el: HTMLElement) => {
      let x = el.offsetWidth / 2;
      let y = el.offsetHeight / 2;
      for (let n: HTMLElement | null = el; n && n !== stage; n = n.offsetParent as HTMLElement | null) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      return { x, y };
    };
    const at = (el: HTMLElement, scale?: number) => ({
      x: () => centre(el).x - slip.offsetWidth / 2,
      y: () => centre(el).y - slip.offsetHeight / 2,
      scale: scale ?? (() => el.offsetWidth / slip.offsetWidth),
      rotation: Number(el.dataset.turn ?? 0),
    });

    // A refresh, or a link from another page, can open the page in the middle of the story.
    // Until the visitor does something, everything is then shown in its place at once.
    let fresh = true;
    const begun = () => void (fresh = false);
    const acts = ["wheel", "touchstart", "keydown", "pointerdown"];
    acts.forEach((e) => addEventListener(e, begun, { passive: true }));
    let timer = 0;
    const opened = () => void (timer = window.setTimeout(begun, 500));
    if (document.readyState === "complete") opened();
    else addEventListener("load", opened);

    const ctx = gsap.context(() => {
      // The scan plays by itself when the table comes into view. Scrolling on finishes it early.
      const print = q<HTMLElement>("[data-print]")[0];
      const table = q<HTMLElement>("[data-table]")[0];
      const hand = q("[data-hand]");
      gsap.set(q("[data-cam]"), { opacity: 1 });
      gsap.set(q("[data-sent]"), { opacity: 0 });
      gsap.set(hand, { transformOrigin: "50% 31%" });
      gsap.set(q("[data-sway]"), { svgOrigin: "102 340" });
      gsap.set(print, { autoAlpha: 0 });
      let hurried = false;
      const finger = q("[data-finger]");
      const scan = gsap
        .timeline({ scrollTrigger: { trigger: section, start: "top 40%", once: true } })
        .fromTo(hand, { yPercent: 130, xPercent: 4, rotation: 2 }, { yPercent: -56, xPercent: 8, rotation: -2, scale: 1.12, duration: 1.3, ease: "expo.out" })
        // The hand steadies itself over the code.
        .fromTo(q("[data-beam]"), { y: 0 }, { y: 70, duration: 0.45, ease: "sine.inOut", repeat: 2, yoyo: true }, "-=0.5")
        .to(q("[data-sway]"), { keyframes: { rotation: [0, 1.2, -0.9, 0.4, 0], y: [0, -4, 2, -1, 0], easeEach: "sine.inOut" }, duration: 1.5, ease: "none" }, "<")
        // The menu opens and the phone comes closer, a little quicker from here on.
        .call(() => void scan.timeScale(1.45))
        .to(hand, { xPercent: 86, yPercent: -62, rotation: 0, scale: 1.95, duration: 1.05, ease: "power4.inOut" }, ">-0.1")
        .to(q("[data-cam]"), { opacity: 0, duration: 0.25 }, "<0.15")
        .to(q("[data-menu]"), { opacity: 1, duration: 0.35 }, "<0.15");
      scan.timeScale(1.15);
      gsap.set(finger, { x: 420, y: 560, opacity: 1 });
      // A finger chooses shawarma and fries and sends the order.
      const tap = (x: number, y: number, hit: () => void) => {
        scan.to(finger, { x, y, duration: 0.6, ease: "power3.inOut" }, ">0.08");
        scan.to(finger, { scale: 0.96, transformOrigin: "0% 0%", duration: 0.12, ease: "sine.inOut", repeat: 1, yoyo: true });
        hit();
      };
      [0, 1].forEach((i) => tap(131, 78 + i * 30, () => scan.to(q(`[data-pick="${i}"]`), { opacity: 1, duration: 0.2 }, "<0.08")));
      tap(118, 174, () => scan.to(q("[data-button]"), { scale: 0.95, transformOrigin: "50% 50%", duration: 0.12, ease: "sine.inOut", repeat: 1, yoyo: true }, "<0.05"));
      scan
        .to(finger, { x: 420, y: 560, duration: 0.7, ease: "power3.in" })
        .set(finger, { opacity: 0 })
        .to(q("[data-menu]"), { opacity: 0, duration: 0.25 }, "<-0.45")
        .fromTo(q("[data-sent]"), { opacity: 0, scale: 0.86, transformOrigin: "50% 40%" }, { opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" }, "<0.1")
        .to(hand, { yPercent: 0, xPercent: 0, rotation: 0, scale: 1, duration: 1.1, ease: "power4.inOut" }, "+=0.15")
        .fromTo(
          print,
          { x: () => centre(table).x - centre(marks[0]).x, y: () => centre(table).y - centre(marks[0]).y, scale: 0.16, rotation: 0 },
          { x: 0, y: 0, scale: 1, rotation: 0, duration: 1.2, ease: "expo.out" },
          "<0.35",
        )
        .to(print, { autoAlpha: 1, duration: 0.15 }, "<");
      // The cook takes the slip down, reads it, hangs it back and makes the order. Plays by itself.
      const paper = q("[data-read]");
      const box = q<HTMLElement>("[data-kitchen]")[0];
      const hung = marks[1];
      const held = () => {
        const k = Math.min(box.offsetWidth / 640, box.offsetHeight / 420); // the drawing is fitted to the bottom centre
        const own = hung.offsetWidth / slip.offsetWidth;
        const mid = centre(box);
        const from = centre(hung);
        return {
          x: (mid.x + (105 - 320) * k - from.x) / own,
          y: (mid.y + box.offsetHeight / 2 + (128 - 420) * k - from.y) / own,
          scale: (230 * k) / hung.offsetWidth,
        };
      };
      const dish = q("[data-dish]");
      gsap.set(dish, { opacity: 0 });
      const reach = q("[data-reach]");
      const grip = q("[data-grip]");
      const eyes = q("[data-eyes]");
      const head = q("[data-head]");
      gsap.set(head, { svgOrigin: "330 160" });
      const smooth = "power3.inOut";
      // Which line is being read, so the slip can light it up. 9 is the total.
      const follow = (x: gsap.core.Timeline) => {
        const name = x.time() > 0 && !x.reversed() ? x.currentLabel() : "";
        setReading(name?.startsWith("line") ? Number(name.slice(4)) : -1);
        if (x === check) setChecked(name === "done");
      };
      const read: gsap.core.Timeline = gsap
        .timeline({ paused: true, delay: 0.2, onUpdate: () => follow(read) })
        .to(reach, { attr: { d: ARM.up }, duration: 0.6, ease: smooth })
        .to(grip, { attr: { cx: 229, cy: 114 }, duration: 0.6, ease: smooth }, "<")
        .to(head, { rotation: -4, duration: 0.6, ease: smooth }, "<")
        .to(eyes, { x: -7, y: -4, duration: 0.4, ease: smooth }, "<")
        .to(paper, { x: () => held().x, y: () => held().y, scale: () => held().scale, duration: 0.9, ease: smooth }, "<0.52")
        .to(reach, { attr: { d: ARM.read }, duration: 0.9, ease: smooth }, "<")
        .to(grip, { attr: { cx: 226, cy: 180 }, duration: 0.9, ease: smooth }, "<")
        .to(eyes, { x: -10, y: 1, duration: 0.4, ease: smooth }, "<")
        // three lines, left to right
        .addLabel("line0")
        .addLabel("line1", ">0.5")
        .addLabel("line9", ">1")
        .addLabel("off", ">1.5")
        .to(eyes, { keyframes: { x: [-10, -4, -10, -4, -10, -4], y: [1, 1, 3, 3, 5, 5] }, duration: 1.5, ease: "none" })
        // a nod, and the slip goes back up
        .to(head, { keyframes: { rotation: [-4, -4], y: [0, 5, 0] }, duration: 0.5, ease: "sine.inOut" })
        .to(paper, { x: 0, y: 0, scale: 1, duration: 0.9, ease: smooth }, ">0.05")
        .to(reach, { attr: { d: ARM.up }, duration: 0.9, ease: smooth }, "<")
        .to(grip, { attr: { cx: 229, cy: 114 }, duration: 0.9, ease: smooth }, "<")
        .to(reach, { attr: { d: ARM.rest }, duration: 0.7, ease: smooth }, ">0.05")
        .to(grip, { attr: { cx: 237, cy: 284 }, duration: 0.7, ease: smooth }, "<")
        .to(head, { rotation: 0, duration: 0.7, ease: smooth }, "<")
        .to(eyes, { x: 5, y: 3, duration: 0.5, ease: smooth }, "<")
        // the meat is tossed in the pan
        .to(q("[data-pan]"), { y: -12, duration: 0.3, ease: "power2.out" }, "-=0.25")
        .to(q("[data-cook]"), { attr: { d: "M392 206C410 222 422 234 430 252" }, duration: 0.3, ease: "power2.out" }, "<")
        .to(q("[data-toss]"), { keyframes: { y: [0, -58, 0], rotation: [0, 90, 180], easeEach: "sine.inOut" }, transformOrigin: "50% 50%", duration: 0.85, ease: "none", stagger: 0.05 }, "<0.12")
        .to(q("[data-pan]"), { y: 0, duration: 0.35, ease: "power2.inOut" }, "<0.5")
        .to(q("[data-cook]"), { attr: { d: "M392 206C410 226 422 244 430 264" }, duration: 0.35, ease: "power2.inOut" }, "<")
        // and the plate is served
        .to(eyes, { x: -7, y: 4, duration: 0.4, ease: smooth })
        .to(reach, { attr: { d: ARM.serve }, duration: 0.6, ease: smooth }, "<")
        .to(grip, { attr: { cx: 204, cy: 262 }, duration: 0.6, ease: smooth }, "<")
        .fromTo(dish, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }, ">-0.1")
        .to(reach, { attr: { d: ARM.rest }, duration: 0.6, ease: smooth }, "<0.2")
        .to(grip, { attr: { cx: 237, cy: 284 }, duration: 0.6, ease: smooth }, "<")
        .to(eyes, { x: 0, y: 0, duration: 0.5, ease: smooth }, "<");

      // At the till the cashier checks the bill line by line, then the total, and confirms it.
      const look = q("[data-look]");
      const face = q("[data-face]");
      const arm = q("[data-over] [data-arm]");
      const palm = q("[data-over] [data-palm]");
      const index = q("[data-over] [data-index]");
      // While the bill is checked the arm lies on top of the slip; before and after it is with the cashier.
      // Scrolling back rewinds it out of sight, or the arm would travel with the slip.
      const swap = () => {
        const on = !check.reversed() && check.progress() > 0 && check.progress() < 1;
        gsap.set(q("[data-over]"), { autoAlpha: on ? 1 : 0 });
        gsap.set(q("[data-home]"), { autoAlpha: on ? 0 : 1 });
        follow(check);
      };
      // A press is felt: the button gives way and the slip is pushed a little.
      const button = q("[data-slip] [data-status]");
      const press = (x: gsap.core.Timeline, at: string) => {
        const back = { duration: 0.13, ease: "sine.inOut", repeat: 1, yoyo: true };
        x.to(button, { scale: 0.955, ...back }, at).to(paper, { y: 3, scale: 0.994, ...back }, "<");
      };
      const check: gsap.core.Timeline = gsap.timeline({ paused: true, delay: 0.15, onUpdate: swap, onReverseComplete: swap });
      check.to(face, { x: 7, duration: 0.45, ease: smooth });
      const point = (to: keyof typeof POINT, label: string, eye: number, wait: number) => {
        const [d, transform] = POINT[to];
        check
          .to(arm, { attr: { d }, duration: 0.42, ease: smooth }, wait ? `>${wait}` : "<")
          .to(palm, { attr: { transform }, duration: 0.42, ease: smooth }, "<")
          .to(look, { x: 5, y: eye, duration: 0.42, ease: smooth }, "<")
          .addLabel(label, ">-0.12");
      };
      point("first", "line0", -3, 0);
      check.to(index, { attr: { transform: FOLD.out }, duration: 0.3, ease: smooth }, 0.12);
      point("second", "line1", -1, 0.35);
      point("sum", "line9", 2, 0.35);
      point("button", "off", 4, 0.45);
      check
        .to(arm, { attr: { d: POINT.press[0] }, duration: 0.12, ease: "sine.inOut", repeat: 1, yoyo: true })
        .to(palm, { attr: { transform: POINT.press[1] }, duration: 0.12, ease: "sine.inOut", repeat: 1, yoyo: true }, "<")
        .addLabel("done", ">-0.12");
      press(check, "done-=0.12");
      check
        .to(face, { x: 0, duration: 0.5, ease: smooth }, ">0.25")
        .to(look, { x: 0, y: 0, duration: 0.5, ease: smooth }, "<")
        .to(arm, { attr: { d: POINT.rest[0] }, duration: 0.5, ease: smooth }, "<")
        .to(palm, { attr: { transform: POINT.rest[1] }, duration: 0.5, ease: smooth }, "<")
        .to(index, { attr: { transform: FOLD.in }, duration: 0.35, ease: smooth }, "<0.05");

      // The guest taps to pay, and the bill is paid.
      const guest = q("[data-guest]");
      const settle = () => {
        gsap.set(q("[data-tap]"), { autoAlpha: !pay.reversed() && pay.progress() > 0 && pay.progress() < 1 ? 1 : 0 });
        setPaid(pay.time() > 0 && pay.currentLabel() === "paid");
      };
      const pay: gsap.core.Timeline = gsap
        .timeline({ paused: true, delay: 0.15, onUpdate: settle, onReverseComplete: settle })
        .fromTo(guest, { x: 210, y: 270, rotation: 9, svgOrigin: "0 0" }, { x: 0, y: 0, rotation: 0, duration: 0.95, ease: "power3.out" })
        .to(guest, { scale: 0.93, svgOrigin: "0 0", duration: 0.13, ease: "sine.inOut", repeat: 1, yoyo: true }, ">0.35")
        .addLabel("paid", ">-0.12")
        .to(guest, { x: 5, y: 7, duration: 0.3, ease: "sine.out" }, ">")
        .to(guest, { x: 210, y: 270, rotation: 7, duration: 0.75, ease: "power3.in" }, ">0.3");
      press(pay, "paid-=0.13");

      // The cook, the cashier and the guest move along with the scroll, and carry on by themselves when it stops.
      const drive = (action: gsap.core.Timeline, scene: number, now: number, speed: number) => {
        const p = (now - scene - 0.04) / (touch ? 0.14 : 0.32);
        if (now < scene - 0.03) {
          if (action.progress() > 0) action.timeScale(4).reverse();
          return;
        }
        const least = fresh ? 1 : Math.min(1, p);
        // Forwards again first: a refresh or a quick turn can leave it rewinding.
        if (action.reversed() || least < 1) action.timeScale(speed).play();
        if (action.progress() < least) action.progress(least);
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        paused: touch,
        scrollTrigger: touch
          ? undefined
          : {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
              invalidateOnRefresh: true,
              onUpdate: (self) => void (fresh && self.getTween()?.progress(1)),
            },
      });
      // Follows the drawn position, not the raw scroll, so the label never lags behind the slip.
      const show = () => {
        const now = tl.time();
        setActive(Math.min(4, Math.max(0, Math.floor(now + (touch ? 0.42 : 0.25)))));
        setLanded(now > 4.32);
        drive(read, 1, now, 1.45);
        drive(check, 2, now, 1.1);
        drive(pay, 3, now, 1);
        if (now > (touch ? 0.16 : 0.36) && !hurried && scan.progress() < 1) {
          hurried = true;
          scan.scrollTrigger?.kill();
          if (fresh) scan.progress(1);
          else gsap.to(scan, { progress: 1, duration: 0.25, ease: "none", overwrite: true });
        }
      };
      tl.eventCallback("onUpdate", show);
      tl.fromTo(slip, at(marks[0]), { ...at(marks[0]), duration: 0.4 }, 0);
      const scenes = q<HTMLElement>("[data-scene]");
      const views = scenes.map((x) => x.querySelector("[data-view]"));
      const words = scenes.map((x) => x.querySelectorAll("[data-text] > h3, [data-text] > p, [data-text] li"));
      const late = { immediateRender: false };
      words.slice(1).forEach((x) => gsap.set(x, { opacity: 0 })); // hidden until their turn, also after a refresh
      for (let i = 1; i < 5; i++) {
        const go = i - (touch ? 0.8 : 0.62);
        if (i < 3) {
          // An invisible cut: one place fades, the next is there in the same spot, and only the slip is seen moving.
          tl.fromTo(views[i - 1], { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.985, duration: 0.24 * wide, ease: "sine.inOut", ...late }, go);
          tl.fromTo(scenes[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16 * wide, ease: "sine.inOut" }, go + 0.06 * wide);
          tl.fromTo(views[i], { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1, duration: 0.3 * wide, ease: "sine.inOut" }, go + 0.15 * wide);
        } else {
          // The payment and the owner rise over the last place, which drifts away more slowly behind them.
          // On a touch screen the place moves whole, like a card: far lighter to draw than uncovering it.
          if (touch) tl.fromTo(scenes[i], { yPercent: 108 }, { yPercent: 0, duration: 0.56 * wide, ease: "sine.inOut" }, go);
          else tl.fromTo(scenes[i], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.56, ease: "power3.inOut" }, go);
          tl.fromTo(views[i - 1], { y: 0, scale: 1, opacity: 1 }, { y: touch ? -56 : -110, scale: touch ? 0.94 : 0.92, opacity: touch ? 0.3 : 1, duration: 0.56 * wide, ease: ease("power2", "in"), ...late }, go);
          tl.fromTo(views[i], { y: touch ? 40 : 160, scale: touch ? 1 : 1.06 }, { y: 0, scale: 1, duration: 0.5 * wide, ease: ease("power3", "out") }, go + 0.12 * wide);
        }
        tl.fromTo(words[i - 1], { y: 0, opacity: 1 }, { y: -36, opacity: 0, duration: 0.22 * wide, ease: ease("power2", "in"), stagger: 0.015, ...late }, go);
        // The heading rises from behind a clean edge, like every large heading on the site.
        const [title, ...rest] = words[i];
        const soon = i < 3 ? 0.1 : 0; // no slide to wait for
        if (touch) tl.fromTo(title, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "sine.out" }, go + 0.2 - soon);
        else tl.fromTo(title, { y: 0, yPercent: 100, opacity: 1, clipPath: "inset(-10% -5% 100% -5%)" }, { yPercent: 0, clipPath: "inset(-10% -5% -10% -5%)", duration: 0.3 * wide, ease: ease("power3", "out") }, go + (0.28 - soon) * wide);
        tl.fromTo(rest, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: ease("power3", "out"), stagger: 0.025 }, go + (0.36 - soon) * wide);
        // The slip is picked up, carried in a soft curve and put down.
        tl.fromTo(slip, at(marks[i - 1]), { ...at(marks[i]), duration: 0.6 * wide, ease: ease(i < 3 ? "power2" : "power3", "inOut"), ...late }, go);
        const up = i === 1 ? -100 : -48; // it jumps into the kitchen
        const lean = [0, 4, 4, -4, 3][i];
        tl.fromTo(lift, { y: 0, scale: 1, rotation: 0 }, { y: up, scale: 1.06, rotation: lean, duration: 0.28 * wide, ease: "sine.out", ...late }, go);
        tl.fromTo(lift, { y: up, scale: 1.06, rotation: lean }, { y: 0, scale: 1, rotation: 0, duration: 0.32 * wide, ease: "sine.inOut", ...late }, go + 0.28 * wide);
        // The rail in the kitchen takes the slip's weight.
        if (i === 1) tl.to(q("[data-rail]"), { y: 6, duration: 0.03, ease: "sine.out" }, go + 0.55 * wide).to(q("[data-rail]"), { y: 0, duration: 0.04, ease: "sine.inOut" }, go + 0.58 * wide);
      }
      // The slip lands in the owner's phone and becomes a line in today's sales.
      tl.fromTo(slip, at(marks[4]), { ...at(row, 0.42), duration: 0.32, ease: "power3.in", ...late }, 4.08);
      tl.fromTo(slip, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.08, ...late }, 4.32);
      // The phone feels the sale arrive.
      tl.to(views[4], { y: 7, duration: 0.04, ease: "sine.out" }, 4.36).to(views[4], { y: 0, duration: 0.08, ease: "sine.inOut" }, 4.4);
      tl.to({}, { duration: (touch ? LENGTH_TOUCH : LENGTH) - tl.duration() });
      gsap.set(slip, { visibility: "visible" });
      if (!touch) return undefined;

      const loose = q<HTMLElement>("[data-text], [data-view], [data-slip]");
      const give = { y: 0 };
      const lean = gsap.quickTo(give, "y", { duration: 0.45, ease: "power3.out", onUpdate: () => loose.forEach((el) => el.style.setProperty("translate", `0 ${give.y.toFixed(1)}px`, "important")) });
      let place = 0;
      const go = (to: number) => {
        const from = place;
        place = to;
        const end = to === 4 ? LENGTH_TOUCH : to;
        if (fresh) {
          gsap.killTweensOf(tl);
          tl.time(end);
          return;
        }
        // Nothing moves right after a place has opened, so a step starts where its movement starts.
        // When the last step is still playing it simply carries on from there.
        if (to > from && Math.abs(tl.time() - from) < 0.02) tl.time(from + 0.18);
        gsap.to(tl, { time: end, duration: (to === 4 ? 1.25 : 0.85) + 0.15 * (Math.abs(to - from) - 1), ease: "power3.out", overwrite: true });
      };
      // Every swipe opens one place, counted from where the finger started, however short or hard it is.
      // Once the page rests, the scroll is lined up with the open place. The stage is pinned, so nobody sees that.
      let down = false;
      let swiping = false; // from the first move of a finger until the page rests
      let start: number | null = null; // where this swipe began; null when it opens nothing (more)
      let rest = 0;
      const pinned = () => {
        const box = section.getBoundingClientRect();
        return box.top <= 1 && box.bottom >= innerHeight - 1;
      };
      // The last place rests at the very end, so that one more swipe leaves the story.
      const home = (slack: number) => {
        if (!pinned()) return;
        const y = place === 4 ? scrollY + section.getBoundingClientRect().bottom - innerHeight - 1 : track.start + 1 + ((place && place + LEAD) / SCROLL_TOUCH) * (track.end - track.start);
        if (Math.abs(scrollY - y) > slack) scrollTo({ top: y, behavior: "instant" });
      };
      const lineUp = () => {
        if (down) return;
        swiping = false;
        start = null;
        lean(0);
        home(2);
      };
      const wait = () => {
        clearTimeout(rest);
        rest = window.setTimeout(lineUp, 140);
      };
      const swipe = (self: ScrollTrigger) => {
        const raw = self.progress * SCROLL_TOUCH;
        wait();
        if (!swiping) {
          // A link, a refresh or the lining up above: the place is where the page is.
          const to = Math.min(4, Math.max(0, Math.round(raw - LEAD)));
          if (to !== place) go(to);
          return;
        }
        if (self.progress === 1 && place < 4) return go(4);
        if (self.progress === 0 && place > 0) return go(0);
        if (start === null) return;
        const moved = raw - start;
        if (Math.abs(moved) < SWIPE) return lean(-moved * 220);
        start = null;
        lean(0);
        const to = Math.min(4, Math.max(0, place + Math.sign(moved)));
        if (to !== place) go(to);
      };
      const track = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: swipe,
        onRefresh: (self) => {
          const time = tl.time();
          tl.time(0, true).invalidate().time(time, true);
          swipe(self);
          show();
        },
      });
      const touched = () => {
        down = true;
        swiping = false;
        clearTimeout(rest);
        home(innerHeight / 4); // a new swipe while the last one still rolls
      };
      const moving = () => {
        if (swiping) return;
        swiping = true;
        start = pinned() ? track.progress * SCROLL_TOUCH : null;
      };
      const lifted = (e: TouchEvent) => {
        down = e.touches.length > 0;
        wait();
      };
      const on = { passive: true } as const;
      addEventListener("touchstart", touched, on);
      addEventListener("touchmove", moving, on);
      addEventListener("touchend", lifted, on);
      addEventListener("touchcancel", lifted, on);
      return () => {
        clearTimeout(rest);
        removeEventListener("touchstart", touched);
        removeEventListener("touchmove", moving);
        removeEventListener("touchend", lifted);
        removeEventListener("touchcancel", lifted);
      };
    }, section);
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    return () => {
      clearTimeout(timer);
      removeEventListener("load", opened);
      acts.forEach((e) => removeEventListener(e, begun));
      ctx.revert();
    };
  }, [live]);

  // The owner's total counts up when the slip lands. React always renders the final figure.
  useEffect(() => {
    if (!live) return;
    const el = sum.current!;
    const n = { v: landed ? 503.77 : 506.4 };
    const show = () => (el.textContent = `$${n.v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    const tween = gsap.to(n, { v: landed ? 506.4 : 503.77, duration: landed ? 0.9 : 0, ease: "power2.out", onUpdate: show, onComplete: show });
    return () => {
      tween.kill();
      el.textContent = "$506.40";
    };
  }, [live, landed]);

  // Two highlights glide along the step bar: one for the current place, one for the place pointed at.
  const place = (box: HTMLElement | null, link: HTMLElement | null) => {
    if (!box || !link) return;
    box.style.width = `${link.offsetWidth}px`;
    box.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  useEffect(() => {
    if (!live) return;
    const fit = () => place(now.current, bar.current?.querySelectorAll("a")[active] ?? null);
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [live, active]);

  const mark = (i: number, turn: number, className: string) => (
    <div className={`${s.mark} ${className}`} data-mark data-turn={turn} aria-hidden="true">
      <Slip data={own(j.food)} table={j.table} status={j.status[i]} step={i} total={j.total} />
    </div>
  );
  const text = (i: number, extra?: React.ReactNode) => (
    <div className={s.text} data-text>
      <h3>{j.scenes[i].title}</h3>
      <p>{j.scenes[i].body}</p>
      {extra}
    </div>
  );

  return (
    <>
    <div className={`container ${s.intro}`}>
      <div className="section__head" data-reveal>
        <h2 id="story-title" className="h2">
          <span className={s.wide}>{j.title}</span>
          <span className={s.narrow}>{j.short.title}</span>
        </h2>
        <p className="section__lead">
          <span className={s.wide}>{j.intro}</span>
          <span className={s.narrow}>{j.short.intro}</span>
        </p>
      </div>
      <StoryPath places={j.scenes.map((x) => x.place)} />
    </div>
    <section id="story" ref={root} className={live ? `${s.journey} ${s.live}` : s.journey} data-wait={live === null || undefined} aria-labelledby="story-title">
      {/* 156px: the space the smooth scroll and the page keep free above a link's target */}
      {live && j.scenes.map((_, i) => <span key={i} id={`story-${i + 1}`} className={s.stop} style={{ top: `calc(${i === 4 ? "var(--last)" : i ? `(${i} + var(--lead))` : 0} * var(--step) + 156px)` }} />)}
      <div className={s.stage} data-stage>
        <div className={`${s.scene} ${s.s1}`} data-scene>
          {text(0)}
          <div className={s.view} data-view>
            <div className={s.table} data-table>
              <TableTop table={j.table} scan={j.scan} />
              <Hand cafe={j.phone.branch} table={j.table} food={j.food} send={j.send} />
            </div>
            {mark(0, -4, s.m1)}
          </div>
        </div>

        <div className={`${s.scene} ${s.s2}`} data-scene>
          {text(1)}
          <div className={s.view} data-view>
            <div className={s.rail} data-rail aria-hidden="true" />
            <div className={s.hung} data-rail aria-hidden="true">
              {others(j.food).map((o, i) => (
                <div key={o.no}>
                  <Slip data={o} table={j.table.replace("5", i ? "8" : "2")} status={j.status[1]} total={j.total} />
                </div>
              ))}
            </div>
            <div className={s.kitchen} data-kitchen>
              <Kitchen />
            </div>
            {mark(1, 0, s.m2)}
          </div>
        </div>

        <div className={`${s.scene} ${s.s3}`} data-scene>
          {text(2)}
          <div className={s.view} data-view>
            <div className={s.till}>
              <Till branch={j.phone.branch} />
              {mark(2, 0, s.m3)}
            </div>
          </div>
        </div>

        <div className={`${s.scene} ${s.s4}`} data-scene>
          {text(
            3,
            <ul className={s.names}>
              {t.hero.methods.map((m) => (
                <li key={m} data-on={((!live || paid) && m.startsWith("EVC")) || undefined}>
                  {m}
                </li>
              ))}
              <li className={s.more}>{t.hero.more}</li>
            </ul>,
          )}
          <div className={s.view} data-view>{mark(3, 0, s.m4)}</div>
        </div>

        <div className={`${s.scene} ${s.s5}`} data-scene>
          {text(4)}
          <div className={s.view} data-view>
            <div className={s.phone} data-landed={landed || undefined}>
              <strong className={s.branch}>{j.phone.branch}</strong>
              <span className={s.small}>{j.phone.today}</span>
              <b className={s.sum} ref={sum}>
                $506.40
              </b>
              <svg viewBox="0 0 240 70" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 58 34 52 68 55 102 40 136 44 170 26 204 30 238 8" fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className={s.pair}>
                <span>{j.phone.paid}</span>
                <b>{landed ? 92 : 91}</b>
              </div>
              <span className={s.small}>{j.phone.recent}</span>
              <div className={s.rows}>
                <div className={s.new} data-row>
                  <span>
                    {j.table}
                    <small>{j.phone.row}</small>
                  </span>
                  <b>$2.63</b>
                </div>
                <div>
                  <span>
                    {j.table.replace("5", "2")}
                    <small>#0777</small>
                  </span>
                  <b>$10.50</b>
                </div>
              </div>
            </div>
            {mark(4, 0, s.m5)}
          </div>
        </div>

        {live && (
          <>
            <div className={s.mover} data-slip aria-hidden="true">
              <div data-print>
                <div data-read>
                  <div data-lift>
                    <Slip data={own(j.food)} table={j.table} status={active === 3 && !paid ? j.pay : j.status[active]} step={active} total={j.total} reading={reading} checked={checked} paid={paid || active > 3} />
                  </div>
                </div>
              </div>
              <svg className={s.over5} data-over viewBox="0 0 480 520">
                <Arm />
              </svg>
              <svg className={s.tap} data-tap viewBox="0 0 21 21">
                <g data-guest>
                  <Finger />
                </g>
              </svg>
            </div>
            <nav className={s.steps} aria-label={j.nav} ref={bar}>
              <span className={s.over} ref={over} aria-hidden="true" />
              <span className={s.now} ref={now} aria-hidden="true" />
              {j.scenes.map((x, i) => (
                <a key={x.place} onPointerEnter={(e) => place(over.current, e.currentTarget)} href={`#story-${i + 1}`} aria-current={i === active ? "step" : undefined} data-done={i < active || undefined}>
                  {x.place}
                </a>
              ))}
            </nav>
          </>
        )}
      </div>
    </section>
    </>
  );
}