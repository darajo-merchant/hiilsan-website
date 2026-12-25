import type { Locale } from "@/content/copy";
import s from "./GuestPicture.module.css";

// The three pictures in "What your guests get": the guest's phone where they use it, in the
// brand colours and without shadows; only food keeps its own. Each plays in a loop, in CSS alone, and stands still for people
// who ask for less motion. Keep what matters between x 62 and 418: narrow cards cut the sides.

const words = {
  en: {
    cafe: "Your Cafe", play: "Play while you wait", prize: "You won a free tea", spin: "Spin the wheel",
    order: "Order 0781", steps: ["Sent", "In the kitchen", "Ready"], here: "I'm here",
    fee: "Delivery fee", way: "On the way",
  },
  so: {
    cafe: "Kafeegaaga", play: "Ciyaar inta aad sugayso", prize: "Shaah bilaash ah", spin: "Wareeji giraanta",
    order: "Dalab 0781", steps: ["La diray", "Jikada", "Diyaar"], here: "Waan imid",
    fee: "Qiimaha keenista", way: "Wuu soo socdaa",
  },
};
type Words = (typeof words)["en"];

const WHEEL = ["#47d1c1", "#ffffff", "#7a62cc", "#ffffff", "#492ba5", "#ffffff", "#7a62cc", "#ffffff"];
const slice = (i: number) => {
  const p = (a: number) => `${(56 * Math.sin(a)).toFixed(2)} ${(-56 * Math.cos(a)).toFixed(2)}`;
  return `M0 0L${p((i * Math.PI) / 4 - Math.PI / 8)}A56 56 0 0 1 ${p((i * Math.PI) / 4 + Math.PI / 8)}Z`;
};

function Button({ y, children, className }: { y: number; children: string; className?: string }) {
  return (
    <g className={className}>
      <rect x="164" y={y} width="152" height="34" rx="17" fill="#492ba5" />
      <text x="240" y={y + 22} textAnchor="middle" fontSize="14" fontWeight="500" fill="#fff">{children}</text>
    </g>
  );
}

function Table({ t }: { t: Words }) {
  return (
    <>
      <rect width="480" height="340" fill="#492ba5" />
      <circle cx="68" cy="196" r="52" fill="#ffffff" />
      <circle cx="68" cy="196" r="38" fill="none" stroke="#e1dcf0" strokeWidth="1.5" />
      <path d="M50 172L88 184L62 206Z" fill="#cf9440" />
      <path d="M58 212L92 196L94 226Z" fill="#bd8033" />
      <circle cx="404" cy="96" r="34" fill="#ffffff" />
      <circle cx="404" cy="96" r="22" fill="#fff" stroke="#d9d4e9" strokeWidth="2" />
      <circle cx="404" cy="96" r="18" fill="#a8571f" />
      <rect x="138" y="14" width="204" height="360" rx="30" fill="#17181c" />
      <rect x="145" y="21" width="190" height="346" rx="24" fill="#fff" />
      <text x="164" y="50" fontSize="12" fill="#5f6675">{t.cafe}</text>
      <text x="164" y="70" fontSize="13.5" fontWeight="600" fill="#14171f">{t.play}</text>
      <g transform="translate(240 146)">
        <g className={s.wheel}>
          {WHEEL.map((c, i) => <path key={i} d={slice(i)} fill={c} />)}
          <circle r="56" fill="none" stroke="#120b2e" strokeWidth="3" />
          <circle r="8" fill="#120b2e" />
        </g>
        <path d="M-8 -66H8L0 -50Z" fill="#17181c" />
      </g>
      <Button y={218}>{t.spin}</Button>
      <g className={s.prize}>
        <rect x="164" y="264" width="152" height="42" rx="4" fill="#dff7f4" />
        <path d="M176 264V306" stroke="#8fdcd2" strokeDasharray="3 4" strokeWidth="1.5" />
        <text x="246" y="290" textAnchor="middle" fontSize="13" fontWeight="600" fill="#120b2e">{t.prize}</text>
      </g>
    </>
  );
}

function Ahead({ t }: { t: Words }) {
  return (
    <>
      <rect width="480" height="340" fill="#e9e6f3" />
      <rect y="292" width="480" height="48" fill="#492ba5" />
      <path d="M326 150L334 142L342 150L350 142L358 150L366 142L374 150L382 142L390 150L398 142L406 150L414 142L420 148V292H326Z" fill="#47d1c1" />
      <path d="M404 148V292H420V148L414 142Z" fill="#35b5a6" />
      <rect x="342" y="186" width="50" height="46" fill="#fff" />
      <text x="367" y="206" textAnchor="middle" fontSize="13" fontWeight="600" fill="#14171f">0781</text>
      <path d="M350 215H384M350 223H374" stroke="#b9bdc8" strokeWidth="2.500" />
      <path d="M62 214H112L106 292H68Z" fill="#ffffff" />
      <path d="M64.500 236H109.500L107 270H67Z" fill="#7a62cc" />
      <rect x="58" y="205" width="58" height="11" rx="3" fill="#120b2e" />
      <rect x="130" y="20" width="184" height="272" rx="28" fill="#17181c" />
      <rect x="137" y="27" width="170" height="258" rx="22" fill="#fff" />
      <g transform="translate(-10 0)">
        <text x="166" y="60" fontSize="12" fill="#5f6675">{t.cafe}</text>
        <text x="166" y="82" fontSize="17" fontWeight="600" fill="#14171f">{t.order}</text>
        <path d="M177 118V186" stroke="#d8dbe1" strokeWidth="2" />
        {t.steps.map((x, i) => (
          <g key={x} className={s["step" + i]} transform={`translate(177 ${114 + i * 38})`}>
            <circle r="11" fill={i === 2 ? "#492ba5" : "#2b2f38"} />
            <path d="M-4.500 0.500L-1.500 3.500L4.500 -3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="21" y="5" fontSize="14" fontWeight={i === 2 ? 600 : 400} fill="#14171f">{x}</text>
          </g>
        ))}
        <g transform="translate(-8 0)"><Button y={224} className={s.here}>{t.here}</Button></g>
      </g>
    </>
  );
}

const ROUTE = "M116 300V222H224V140H344V96";

function Delivery({ t }: { t: Words }) {
  return (
    <>
      <rect width="480" height="340" fill="#f1eff8" />
      <path d="M0 0H72V46Q40 66 34 104Q30 150 0 160Z" fill="#cdeeea" />
      <path d="M236 152H332V210H236Z" fill="#bfece6" />
      {[[252, 172], [276, 190], [300, 168], [318, 194]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill="#47d1c1" />)}
      <path d="M130 70H210V128H130ZM130 152H164V210H130ZM176 152H212V182H176ZM236 70H282V100H236ZM296 70H330V128H296ZM358 70H410V128H358ZM358 152H400V186H358ZM424 152H480V210H424ZM40 180H104V210H40ZM40 234H102V280H40ZM130 234H180V274H130ZM194 234H212V290H194ZM236 234H290V262H236ZM304 234H332V290H304ZM358 234H470V270H358ZM130 0H210V44H130ZM236 0H330V44H236ZM358 0H470V44H358Z" fill="#dcd7ec" />
      <path d="M116 0V340M224 0V340M344 0V340M0 222H480M60 140H480M80 57H480M0 304H480" stroke="#fff" strokeWidth="13" />
      <path d={ROUTE} fill="none" stroke="#b9aee0" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      <path className={s.done} d={ROUTE} pathLength={1} fill="none" stroke="#492ba5" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M344 98Q324 74 324 60A20 20 0 1 1 364 60Q364 74 344 98Z" fill="#47d1c1" />
      <path d="M335 60L344 52L353 60V69H335Z" fill="#120b2e" />
      <g className={s.driver}>
        <circle r="17" fill="#17181c" stroke="#fff" strokeWidth="3" />
        <path d="M-6 5a3 3 0 1 0 .1 0M7 5a3 3 0 1 0 .1 0M-5 5l4-6h5l3 6M4-1l-1-5h-3" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x="64" y="18" width="188" height="36" rx="6" fill="#fff" />
      <text x="78" y="41" fontSize="14" fill="#2b2f38">{t.fee}</text>
      <text x="238" y="41" fontSize="14" fontWeight="600" textAnchor="end" fill="#14171f">$1.00</text>
      <rect x="272" y="286" width="144" height="36" rx="6" fill="#fff" />
      <text x="344" y="309" textAnchor="middle" fontSize="14" fontWeight="500" fill="#14171f">{t.way}</text>
    </>
  );
}

export function GuestPicture({ name, locale }: { name: "table" | "ahead" | "delivery"; locale: Locale }) {
  const t = words[locale];
  return (
    <div className={s.pic} aria-hidden="true">
      <svg viewBox="0 0 480 340" preserveAspectRatio="xMidYMid slice">
        {name === "table" && <Table t={t} />}
        {name === "ahead" && <Ahead t={t} />}
        {name === "delivery" && <Delivery t={t} />}
      </svg>
    </div>
  );
}