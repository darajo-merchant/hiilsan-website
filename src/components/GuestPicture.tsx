import type { Locale } from "@/content/copy";
import s from "./GuestPicture.module.css";

// The three small pictures in "What your guests get". Each plays in a loop, in CSS
// alone, and stands still for people who ask for less motion.

const words = {
  en: {
    cafe: "Your Cafe", play: "Play while you wait", prize: "Free tea", spin: "Spin the wheel",
    order: "Order 0781", steps: ["Sent", "In the kitchen", "Ready"], here: "I'm here",
    fee: "Delivery fee", way: "On the way",
  },
  so: {
    cafe: "Kafeegaaga", play: "Ciyaar inta aad sugayso", prize: "Shaah bilaash", spin: "Wareeji giraanta",
    order: "Dalab 0781", steps: ["La diray", "Jikada", "Diyaar"], here: "Waan imid",
    fee: "Qiimaha keenista", way: "Wuu soo socdaa",
  },
};

const ROUTE = "M64 300 V214 H176 V136 H292 V92";
const slice = (i: number) => {
  const p = (a: number) => `${(100 * Math.sin(a)).toFixed(2)} ${(-100 * Math.cos(a)).toFixed(2)}`;
  return `M0 0 L${p((i * Math.PI) / 4 - Math.PI / 8)} A100 100 0 0 1 ${p((i * Math.PI) / 4 + Math.PI / 8)} Z`;
};

export function GuestPicture({ name, locale }: { name: "table" | "ahead" | "delivery"; locale: Locale }) {
  const t = words[locale];
  if (name === "delivery") {
    return (
      <div className={s.pic} aria-hidden="true">
        <svg className={s.map} viewBox="0 0 400 340" preserveAspectRatio="xMidYMid slice">
          <path className={s.park} d="M196 156h76v72h-76zM-20 20h64v92h-64z" />
          <path className={s.street} d="M64 -10V350M176 -10V350M292 -10V350M-10 136H410M-10 214H410M-10 292H410M-10 56H410" />
          <path className={s.road} d={ROUTE} />
          <path className={s.done} d={ROUTE} pathLength={1} />
          <g className={s.home}>
            <circle cx="292" cy="84" r="22" />
            <path d="M283 84l9-8 9 8v9h-18z" />
          </g>
          <g className={s.driver}>
            <circle r="17" />
            <path d="M-6 5a3 3 0 1 0 .1 0M7 5a3 3 0 1 0 .1 0M-5 5l4-6h5l3 6M4-1l-1-5h-3" />
          </g>
        </svg>
        <p className={s.fee}>{t.fee}<b>$1.00</b></p>
        <p className={s.way}>{t.way}</p>
      </div>
    );
  }
  return (
    <div className={s.pic} aria-hidden="true">
      <div className={s.phone}>
        <p className={s.cafe}>{t.cafe}</p>
        {name === "table" ? (
          <>
            <p className={s.title}>{t.play}</p>
            <div className={s.game}>
              <svg className={s.wheel} viewBox="-104 -104 208 208">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <path key={i} d={slice(i)} data-tone={i === 0 ? "prize" : i % 2 ? "dark" : "light"} />
                ))}
                <circle r="17" />
              </svg>
              <i />
            </div>
            <p className={s.button}>{t.spin}</p>
          </>
        ) : (
          <>
            <p className={s.title}>{t.order}</p>
            <ol className={s.steps}>
              {t.steps.map((x) => (
                <li key={x}>
                  <svg viewBox="0 0 24 24"><path d="M7 12.5l3.5 3.5L17 9" /></svg>
                  {x}
                </li>
              ))}
            </ol>
            <p className={`${s.button} ${s.here}`}>{t.here}</p>
          </>
        )}
      </div>
      {name === "table" && <p className={s.prize}>{t.prize}</p>}
    </div>
  );
}