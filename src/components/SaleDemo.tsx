"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/content/copy";
import s from "./SaleClick.module.css";

const labels = {
  en: {
    portal: "Waiter Portal", available: "Available", occupied: "Occupied", seats: "seats", tables: "Tables", all: "All",
    menu: "Menu", bill: "Bill", view: "View order", estimate: "Order estimate", empty: "Empty", guests: "Guests",
    search: "Search the menu", options: "Options", customer: "Customer", note: "Order note", due: "Due", charge: "Charge table",
    guest: "Guest 1", choose: "Order for this guest or a new guest", toPay: "to pay", phone: "Customer phone (optional)",
    back: "Back", sendPhone: "Send to phone", receipt: "Table bill", counter: "Print the bill and send it to the counter.",
    pause: "Pause", play: "Play", drinks: "Drinks", main: "Mains", paidCount: "Orders paid", sales: "Sales today",
    table: "Table 5", order: "Order", subtotal: "Subtotal", total: "Total", send: "Send",
    payment: "Choose payment method", confirm: "Confirm", cash: "Cash", paid: "Paid",
    print: "Print receipt", thanks: "Thank you for your business!", today: "Branch performance today",
    recent: "Recent orders", orders: "orders", replay: "Replay", demo: "Demo", add: "Add",
  },
  so: {
    portal: "Bogga adeegaha", available: "Bannaan", occupied: "Mashquul", seats: "kursi", tables: "Miisaska", all: "Dhammaan",
    menu: "Cuntada", bill: "Biil", view: "Eeg dalabka", estimate: "Qiyaasta", empty: "Madhan", guests: "Martida",
    search: "Raadi cunto", options: "Doorashooyin", customer: "Macmiil", note: "Faallo", due: "Lagu leeyahay", charge: "Lacagta qaad",
    guest: "Marti 1", choose: "U dalab martidan ama marti cusub", toPay: "la bixinayo", phone: "Telefoonka macmiilka (ikhtiyaari)",
    back: "Noqo", sendPhone: "U dir telefoon", receipt: "Biilka miiska", counter: "Daabac biilka oo u dir khasnadda.",
    pause: "Haki", play: "Ciyaar", drinks: "Cabitaan", main: "Cunto", paidCount: "Dalabyo la bixiyay", sales: "Iibka maanta",
    table: "Miiska 5", order: "Dalab", subtotal: "Wadarta hore", total: "Wadarta", send: "Dir",
    payment: "Dooro habka lacag bixinta", confirm: "Xaqiiji", cash: "Kaash", paid: "La bixiyay",
    print: "Daabac rasiidka", thanks: "Waad ku mahadsan tahay!", today: "Waxqabadka laanta maanta",
    recent: "Dalabyadii u dambeeyay", orders: "dalab", replay: "Ku celi", demo: "Tusaale", add: "Ku dar",
  },
};
const items = [{ name: "Shuwaarmo", cents: 200 }, { name: "Canjeero", cents: 50 }];
const money = (cents: number) => "$" + (cents / 100).toFixed(2);
const branch = (cents: number) => "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2 });
const branchAfter = 282850;

function TableShape({ seats }: { seats: number }) {
  return (
    <svg viewBox="0 0 84 64" width="76" height="54" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x={seats === 6 ? 18 : 26} y="16" width={seats === 6 ? 48 : 32} height="32" rx="6" fill="currentColor" fillOpacity=".09" />
      {[0, 90, 180, 270].map(angle => (
        <g key={angle} transform={`rotate(${angle} 42 32)`}>
          {(seats === 6 && angle % 180 === 0 ? [-11, 11] : [0]).map(x => (
            <g key={x} transform={`translate(${x} ${seats === 6 && angle % 180 ? -8 : 0})`}>
              <rect x="37" y="3" width="10" height="6" rx="2" /><path d="M35 8v3h14V8M38 11v3m8-3v3" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

function Pointer() {
  return (
    <span className={s.cursor} aria-hidden="true">
      <svg viewBox="0 0 24 28" fill="currentColor" stroke="white" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M2 2 21 15.5 12.6 16.3 9 24 Z" />
      </svg>
    </span>
  );
}

export function SaleDemo({ step, locale, order, status }: {
  step: number; locale: Locale; order: string; status: readonly string[];
}) {
  const l = labels[locale];
  const root = useRef<HTMLDivElement>(null);
  const last = [6, 5, 2][step];
  const [phase, setPhase] = useState(last);
  const [playing, setPlaying] = useState(false);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const pane = el.closest("[data-pane]");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let active = false;
    const sync = () => {
      const ready = inView && (!pane || pane.hasAttribute("data-ready"));
      setMoving(!reduced.matches);
      if (reduced.matches || !ready) {
        setPlaying(false);
        setPhase(last);
      } else if (!active) {
        setPhase(0);
        setPlaying(true);
      }
      active = ready && !reduced.matches;
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .48;
      sync();
    }, { threshold: [0, .48] });
    observer.observe(el);
    const mutation = new MutationObserver(sync);
    if (pane) mutation.observe(pane, { attributes: true, attributeFilter: ["data-ready"] });
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      mutation.disconnect();
      observer.disconnect();
    };
  }, [last]);

  useEffect(() => {
    if (!playing || phase >= last) return;
    const timer = window.setTimeout(() => setPhase(phase + 1), step === 2 && phase === 0 ? 850 : phase === 0 ? 1850 : 1450);
    return () => window.clearTimeout(timer);
  }, [phase, playing, last, step]);

  const done = phase === last;
  const count = step === 0 ? Math.min(Math.max(phase - 1, 0), 2) : 2;
  const subtotal = items.slice(0, count).reduce((sum, item) => sum + item.cents, 0);
  const tax = step === 0 && phase < 5 ? 0 : Math.round(subtotal * .05);
  const total = subtotal + tax;
  const stage = step === 0 ? Number(done) : step === 1 ? (phase >= 4 ? 2 : 1) : (phase ? 3 : 2);
  const pointer = (at: number) => playing && phase === at ? <Pointer key={at} /> : null;
  const advance = () => { setPlaying(false); setPhase(n => Math.min(n + 1, last)); };
  const bill = (
    <div className={s.bill}>
      <div>{l.subtotal}<span>{money(subtotal)}</span></div>
      <div>VAT 5%<span>{money(tax)}</span></div>
      <div>{l.total}<strong key={total}>{money(total)}</strong></div>
    </div>
  );
  const lines = items.map(item => (
    <div className={s.line} key={item.name}><span>1 × {item.name}</span>{money(item.cents)}</div>
  ));

  const header = (occupied: boolean) => (
    <>
      <div className={s.tableHead}>
        <span>‹</span><b>5</b>
        <div><strong>{l.table}</strong> <small>{occupied ? l.occupied : l.available}</small>
          <div>{occupied ? "2 " + l.guests : "4 " + l.seats}</div>
        </div>
        <span>QR</span>
      </div>
      <div className={s.tabs}><span data-current={occupied}>{l.bill} {occupied && "1"}</span><span data-current={!occupied}>{l.menu} {!occupied && count || ""}</span></div>
    </>
  );
  const tableBill = (
    <div className={s.portal}>
      {header(true)}
      <div className={s.guest}>
        <div className={s.line}><b>{l.guest}</b><span>{money(total)}</span></div>
        <div className={s.line}><b>{l.order} #0778</b><em>{status[1]}</em></div>
        <small>1× Shuwaarmo, 1× Canjeero</small>
      </div>
      <div className={s.summary}>
        <b>{l.receipt}</b>
        <div className={s.line}>{l.subtotal}<span>{money(subtotal)}</span></div>
        <div className={s.line}>VAT<span>+{money(tax)}</span></div>
        <div className={s.line}>{l.due}<strong>{money(total)}</strong></div>
        {step === 0 ? <small>{l.counter}</small> :
          <button type="button" className={s.action} onClick={advance}>{l.charge} · {money(total)}{pointer(1)}</button>}
      </div>
    </div>
  );
  const floor = (
    <div className={s.portal}>
      <strong>{l.portal}</strong><small>Main Branch</small>
      <div className={s.stats}>
        <span>{l.tables}<b>26</b></span><span>{l.occupied}<b>01</b></span><span>{l.available}<b>25</b></span>
      </div>
      <div className={s.floor}>
        {[3, 4, 5, 6].map(n => (
          <button type="button" key={n} disabled={n !== 5} onClick={advance} data-busy={n === 4}>
            <span><b>{n}</b><small>{n === 4 ? l.occupied : l.available}</small></span>
            <TableShape seats={n === 6 ? 6 : 4} />
            <small>{n === 6 ? 6 : 4} {l.seats}</small>
            {n === 5 && pointer(0)}
          </button>
        ))}
      </div>
    </div>
  );
  const menu = (
    <div className={s.portal}>
      {header(false)}
      <div className={s.search}>⌕　{l.search}</div>
      <div className={s.filters}><span>{l.all}</span><span>{l.menu}</span><span>{l.drinks}</span><span>{l.main}</span></div>
      <div className={s.products}>
        {items.map((item, i) => (
          <button key={item.name} type="button" data-selected={i < count} disabled={phase !== i + 1} onClick={advance}>
            <b>{item.name[0]}</b>{item.name}
            <span>{money(item.cents)}<i>{i < count ? "−  1  +" : "+"}{pointer(i + 1)}</i></span>
          </button>
        ))}
      </div>
      <div className={s.dock}>
        <div><b>{money(subtotal)}</b><small>{count ? l.estimate : l.empty}</small></div>
        {count > 0 && <button type="button" disabled={phase !== 3} onClick={advance}>{l.view}　{money(subtotal)}{pointer(3)}</button>}
      </div>
      {phase >= 4 && <div className={s.review}>
        <b>{l.order}</b>
        {items.map(item => <div className={s.reviewItem} key={item.name}>
          <div className={s.line}>{item.name}<b>{money(item.cents)}</b></div>
          <div className={s.line}><small>{l.options}</small><span>−　1　+</span></div>
        </div>)}
        <button type="button" className={s.tax} aria-pressed={!!tax} disabled={!!tax} onClick={advance}>{tax ? "✓ " : ""}VAT 5%{pointer(4)}</button>
        {tax > 0 && bill}
        <div className={s.line}>{l.guests}<span>−　2　+</span></div>
        <small>{l.customer}</small><small>{l.note}</small>
        <div className={s.dock}><strong>{money(total)}</strong><button type="button" onClick={advance} disabled={!tax}>{l.send}{pointer(5)}</button></div>
      </div>}
    </div>
  );
  const ownerChoice = (
    <div className={s.portal}>
      {header(true)}
      <div className={s.choice}>
        <div><b>{l.menu}</b><small>{l.choose}</small></div>
        <button type="button" onClick={advance}>{l.bill}<small>{l.guest} · {money(total)} {l.toPay}</small>{pointer(0)}</button>
      </div>
    </div>
  );
  return (
    <div ref={root} className={s.demo}>
      <header className={s.summaryHead}>
        <strong>{l.table}</strong>
        <strong key={`amount-${total}`} className={s.amount}>{money(total)}</strong>
        <span>{order}</span>
        <span key={`status-${stage}`} className={s.state} data-stage={stage}>{status[stage]}</span>
      </header>
      <div className={s.sheet} data-portal={step === 0 || (step === 1 && phase < 2)}>
        {step === 0 && (phase === 0 ? floor : done ? tableBill : menu)}
        {step === 1 && (phase === 0 ? ownerChoice : phase === 1 ? tableBill : done ? (
          <div className={s.receipt}>
            <div className={s.heading}><strong>#0778</strong><span>{l.table}</span></div>
            {lines}
            {bill}
            <div className={s.line}><b>EVC Plus</b><em>✓ {l.paid}</em></div>
            <small>{l.thanks}</small>
          </div>
        ) : phase === 4 ? (
          <div className={s.confirmed}>
            <b>✓</b><strong>{money(total)}</strong>
            <span>{l.table} · EVC Plus · #0778</span>
            <button type="button" className={s.action} onClick={advance}>{l.print}{pointer(4)}</button><div className={s.search}>{l.sendPhone} · WhatsApp / SMS</div>
          </div>
        ) : <>
          <div className={s.heading}><strong>{money(total)}</strong><span>{l.table} · #0778</span></div>
          <p>{l.payment}</p>
          <div className={s.methods}>
            <span>{l.cash}</span>
            <button type="button" onClick={advance} disabled={phase !== 2} aria-pressed={phase === 3}>EVC Plus{pointer(2)}</button>
            <span>eDahab</span>
          </div>
          <div className={s.search}>{l.phone}</div>
          <button type="button" className={s.action} disabled={phase !== 3} onClick={advance}>
            {l.confirm} · {money(total)}{pointer(3)}
          </button>
        </>)}
        {step === 2 && <>
          <b>{l.today}</b>
          <div className={s.branch}>
            <div className={s.line}>Main Branch<span>{phase ? 6 : 5} {l.orders}</span></div>
            <div className={s.line}>
              <strong key={Number(!!phase)}>{branch(phase ? branchAfter : branchAfter - total)}</strong>
              {!!phase && <em>+{money(total)}</em>}
            </div>
            <svg viewBox="0 0 120 28" preserveAspectRatio="none" aria-hidden="true">
              <path vectorEffect="non-scaling-stroke" d={phase ? "M0 24 20 22 40 24 65 21 83 23 100 24 119 2" : "M0 24 20 22 40 24 65 21 83 23 100 24"} />
            </svg>
          </div>
          <div className={s.kpis}><span>{l.sales}<b>{branch(phase ? branchAfter : branchAfter - total)}</b></span><span>{l.paidCount}<b>{phase ? 6 : 5}</b></span></div>
          <b>{l.recent}</b>
          {!!phase && <button className={s.recent} type="button" onClick={advance} disabled={done}>
            <span>{l.table}<small>#0778 · EVC Plus</small></span><em>{l.paid}</em><b>{money(total)}</b>{pointer(1)}
          </button>}
          {done ? <div className={s.details}>{lines}<div className={s.line}>VAT 5%<span>{money(tax)}</span></div></div>
            : <div className={s.line}><span>#0777</span><span>$12.34</span></div>}
        </>}
      </div>
      <div className={s.controls}>
        <span>{l.demo}</span>
        {!done && moving && <button type="button" onClick={() => setPlaying(!playing)}>{playing ? l.pause : l.play}</button>}
        <button type="button" onClick={() => { setPhase(!moving && step === 2 ? 1 : 0); setPlaying(moving); }}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 9a7 7 0 1 1 1.4 5M3 3v6h6" /></svg>{l.replay}
        </button>
      </div>
    </div>
  );
}
