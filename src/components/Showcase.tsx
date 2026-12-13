import type { CSSProperties, ReactNode } from "react";
import type { Locale } from "@/content/copy";
import { showcase, type ShowcaseCopy } from "@/content/showcase";
import { Arrow, Check } from "./Sections";

// Animated feature cards. Each little screen is drawn in HTML after the
// app's own invoice, quotation, receipt, till and pay screens, and plays once
// when it scrolls into view (Motion.tsx adds .sc-armed and .is-on). Without
// JavaScript, or with reduced motion, every screen shows its finished state.
// Positions live in globals.css (the "Showcase" block); keep them in step.

type M = ShowcaseCopy["m"];
const at = (d: number): CSSProperties => ({ "--d": `${d}s` }) as CSSProperties;
const win = (d: number, e: number): CSSProperties => ({ "--d": `${d}s`, "--e": `${e}s` }) as CSSProperties;

function Cursor({ name }: { name: string }) {
  return (
    <span className={`sc-cur sc-cur--${name}`}>
      <span className={`sc-ring sc-ring--${name}`} />
      <svg viewBox="0 0 16 22" width="16" height="22">
        <path d="M1.5 1.5v16.2l4.1-3.9 2.7 6.2 2.8-1.2-2.7-6.1h5.7z" fill="#0e1220" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Swap({ from, to, d }: { from: ReactNode; to: ReactNode; d: number }) {
  return (
    <span className="sc-swap">
      <span className="sc-out" style={at(d)}>
        {from}
      </span>
      <span className="sc-in" style={at(d)}>
        {to}
      </span>
    </span>
  );
}

const Tick = () => <Check />;

/* ---------- Counter to kitchen ---------- */
// The cashier picks the order type, the items, the customer, turns on VAT,
// picks the payment method and sends it. The kitchen screen gets it all.
function Order({ m }: { m: M }) {
  const flash: Record<number, number> = { 0: 1.4, 2: 2.0, 1: 2.6 };
  const lines: [string, string, number][] = [
    [m.menu12[0][0], "$0.50", 1.45],
    [m.menu12[2][0], "$2.00", 2.05],
    [m.menu12[1][0], "$0.30", 2.65],
  ];
  return (
    <div className="sc-stage sc-stage--pos sc-order">
      <div className="sc-pos">
        <div className="sc-pos__top">
          <span className="sc-seg sc-seg--type">
            <span className="sc-type-a">{m.dineIn}</span>
            <span className="sc-type-b">{m.takeAway}</span>
            <span>{m.delivery}</span>
          </span>
          <span className="sc-picker">
            <span className="sc-picker__av" />
            <Swap from={m.walkIn} to={m.picked} d={3.25} />
          </span>
        </div>
        <div className="sc-cats">
          {m.cats.map((c, i) => (
            <span key={c} className={i === 0 ? "is-on" : undefined}>
              {c}
            </span>
          ))}
        </div>
        <ul className="sc-tiles">
          {m.menu12.map(([name, price], i) => (
            <li key={name} className={flash[i] !== undefined ? "sc-tile sc-flash" : "sc-tile"} style={flash[i] !== undefined ? at(flash[i]) : undefined}>
              <b>{name}</b>
              <span>{price}</span>
              <i>+</i>
            </li>
          ))}
        </ul>
        <div className="sc-cartcol">
          <small className="sc-cartcol__label">
            {m.order} 0779 <span className="sc-count"><Swap from="2" to="3" d={2.65} /></span>
          </small>
          <ul className="sc-cart__lines">
            {lines.map(([name, price, d], i) => (
              <li key={name} className="sc-in" style={at(d)}>
                <span className="sc-cart__name">
                  <em>1</em>
                  {name}
                  {i === 2 && (
                    <span className="sc-chip sc-pop" style={at(2.85)}>
                      {m.noSugar}
                    </span>
                  )}
                </span>
                <span className="sc-num">{price}</span>
              </li>
            ))}
          </ul>
          <div className="sc-vatrow">
            <span className="sc-vatchip">{m.vat}</span>
            <span className="sc-toggle sc-toggle--vat" />
          </div>
          <div className="sc-sums">
            <div>
              <span>{m.subtotal}</span>
              <span className="sc-stack sc-num">
                <span className="sc-out" style={at(1.45)}>$0.00</span>
                <span className="sc-win" style={win(1.45, 2.05)}>$0.50</span>
                <span className="sc-win" style={win(2.05, 2.65)}>$2.50</span>
                <span className="sc-in" style={at(2.65)}>$2.80</span>
              </span>
            </div>
            <div className="sc-in" style={at(3.85)}>
              <span>{m.vat}</span>
              <span className="sc-num">$0.14</span>
            </div>
            <div className="sc-sums__total">
              <b>{m.total}</b>
              <span className="sc-stack sc-num">
                <b className="sc-out" style={at(1.45)}>$0.00</b>
                <b className="sc-win" style={win(1.45, 2.05)}>$0.50</b>
                <b className="sc-win" style={win(2.05, 2.65)}>$2.50</b>
                <b className="sc-win" style={win(2.65, 3.85)}>$2.80</b>
                <b className="sc-in" style={at(3.85)}>$2.94</b>
              </span>
            </div>
          </div>
          <small className="sc-cartcol__label sc-cartcol__label--pay">{m.payment}</small>
          <div className="sc-paychips">
            <span>{m.cash}</span>
            <span className="sc-paychip--evc">EVC Plus</span>
            <span>ZAAD</span>
          </div>
          <span className="sc-btn sc-btn--send">
            <Swap
              from={m.send}
              to={
                <>
                  <Tick /> {m.sentKitchen}
                </>
              }
              d={5.1}
            />
          </span>
        </div>
      </div>

      <span className="sc-fly">
        {m.order} {m.ticketNo}
      </span>

      <div className="sc-kitchen">
        <div className="sc-kitchen__head">
          <b>{m.kitchenTitle}</b>
          <span>
            <Swap from={`1 ${m.open}`} to={`2 ${m.open}`} d={5.85} />
          </span>
        </div>
        <div className="sc-kitchen__cols">
          <div className="sc-kt sc-kt--new sc-drop" style={at(5.85)}>
            <div className="sc-kt__head">
              <b>
                {m.ticketNo}, {m.takeAway}
              </b>
              <span className="sc-kds__new">{m.newTicket}</span>
            </div>
            <div className="sc-kt__who">{m.picked}</div>
            <ul>
              <li className="sc-in" style={at(6.05)}>
                <em>1</em> {m.menu12[0][0]}
              </li>
              <li className="sc-in" style={at(6.15)}>
                <em>1</em> {m.menu12[2][0]}
              </li>
              <li className="sc-in" style={at(6.25)}>
                <em>1</em> {m.menu12[1][0]}
                <span className="sc-kds__note">{m.noSugar}</span>
              </li>
            </ul>
            <div className="sc-kt__foot">
              <span className="sc-kt__paid">{m.paidEvc}</span>
              <span className="sc-num">0:00</span>
            </div>
          </div>
          <div className="sc-kt sc-kt--old">
            <div className="sc-kt__head">
              <b>{m.table2}</b>
              <span className="sc-kt__prep">{m.preparing}</span>
            </div>
            <ul>
              <li>
                <em>2</em> {m.menu12[6][0]}
              </li>
              <li>
                <em>2</em> {m.menu12[9][0]}
              </li>
            </ul>
            <div className="sc-kt__foot">
              <span />
              <span className="sc-num">4:12</span>
            </div>
          </div>
        </div>
      </div>
      <Cursor name="order" />
    </div>
  );
}

/* ---------- Pay at the table ---------- */
function Pay({ m }: { m: M }) {
  const methods: [string, string, string, string][] = [
    ["EVC Plus", "EVC", "#15803d", "sc-method--evc"],
    ["ZAAD", "Z", "#0369a1", ""],
    ["eDahab", "eD", "#d97706", ""],
  ];
  return (
    <div className="sc-stage sc-pay">
      <div className="sc-sheet">
        <div className="sc-sheet__bar">
          <span />
        </div>
        <div className="sc-sheet__head">
          <small>
            {m.business}, {m.table}
          </small>
          <b className="sc-num">$2.80</b>
        </div>
        <small className="sc-sheet__label">{m.payWith}</small>
        <ul className="sc-methods">
          {methods.map(([name, short, bg, cls]) => (
            <li key={name} className={`sc-method ${cls}`}>
              <i style={{ background: bg }}>{short}</i>
              {name}
              <span className="sc-radio" />
            </li>
          ))}
        </ul>
        <div className="sc-field">
          <span className="sc-field__cc">+252</span>
          <span className="sc-type sc-num" style={at(1.0)}>
            {m.phone}
          </span>
        </div>
        <span className="sc-btn sc-btn--pay">{m.payBtn}</span>

        <div className="sc-state sc-win" style={win(2.3, 3.7)}>
          <span className="sc-spin" />
          <span>{m.waiting}</span>
        </div>
        <div className="sc-state sc-state--paid sc-in" style={at(3.7)}>
          <span className="sc-okbig sc-pop" style={at(3.85)}>
            <Tick />
          </span>
          <b>{m.paid}</b>
          <dl className="sc-facts">
            <div>
              <dt>{m.method}</dt>
              <dd>EVC Plus</dd>
            </div>
            <div>
              <dt>{m.phoneLabel}</dt>
              <dd className="sc-num">{m.phone}</dd>
            </div>
            <div>
              <dt>{m.order}</dt>
              <dd className="sc-num">0778</dd>
            </div>
          </dl>
          <span className="sc-btn sc-btn--ghost">{m.done}</span>
        </div>
      </div>
      <Cursor name="pay" />
    </div>
  );
}

/* ---------- The invoice page, as the app prints it ---------- */
function InvoiceDoc({ m, quote, sign }: { m: M; quote?: boolean; sign?: boolean }) {
  const title = quote ? <Swap from={m.quotation} to={m.invoice} d={1.35} /> : m.invoice;
  const num = quote ? <Swap from="QT-0042" to="INV-0108" d={1.35} /> : "INV-0108";
  const pill = quote ? (
    <Swap from={<span className="sc-pill sc-pill--sent">{m.sent}</span>} to={<span className="sc-pill">{m.unpaid}</span>} d={1.45} />
  ) : (
    <span className="sc-pill">{m.unpaid}</span>
  );
  return (
    <div className="sc-inv">
      <div className="sc-inv__top">
        <div>
          <div className="sc-inv__title">{title}</div>
          <span className="sc-inv__rule" />
          <dl className="sc-inv__meta">
            <dt>{m.no}</dt>
            <dd>{num}</dd>
            {quote ? (
              <>
                <dt>
                  <Swap from={m.valid} to={m.due} d={1.45} />
                </dt>
                <dd>24 Dec 2026</dd>
              </>
            ) : (
              <>
                <dt>{m.issued}</dt>
                <dd>10 Dec 2026</dd>
              </>
            )}
          </dl>
          {pill}
        </div>
        <div className="sc-inv__from">
          {!quote && (
            <span className="sc-inv__logo sc-pop" style={at(2.05)}>
              {m.business.charAt(0)}
            </span>
          )}
          <b>{m.business}</b>
          <small>{m.phoneLine}</small>
        </div>
      </div>
      <div className="sc-inv__bill">
        <div>
          <small>{m.billTo}</small>
          <b>{m.customer}</b>
          <small>6 12345</small>
        </div>
        <div className="sc-inv__due">
          <small>{quote ? <Swap from={m.quoteTotal} to={m.amountDue} d={1.45} /> : m.amountDue}</small>
          <b className="sc-num">$600.00</b>
        </div>
      </div>
      <table className="sc-inv__table">
        <thead>
          <tr>
            <th>{m.desc}</th>
            <th>{m.qty}</th>
            <th>{m.amount}</th>
          </tr>
        </thead>
        <tbody>
          {m.items.map(([d, q, a]) => (
            <tr key={d}>
              <td>{d}</td>
              <td>{q}</td>
              <td>{a}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sc-inv__sum">
        <div>
          <span>{m.total}</span>
          <span className="sc-num">$600.00</span>
        </div>
        <div className="sc-inv__bal">
          <b>{m.balance}</b>
          <b className="sc-num">$600.00</b>
        </div>
      </div>
      <div className="sc-inv__pay">
        <small>{m.howToPay}</small>
        <div>
          <span>EVC Plus</span>
        </div>
        <div>
          <span>E-Dahab</span>
        </div>
      </div>
      {sign && (
        <div className="sc-inv__signs">
          <div>
            <svg className="sc-sign" viewBox="0 0 120 30" width="84" height="21">
              <path
                className="sc-draw"
                style={at(2.95)}
                pathLength={1}
                d="M4 22c6-12 10-17 13-15s-4 15-1 16 8-13 12-13-2 10 2 10 6-8 10-8 0 7 4 7 7-10 12-10-3 12 2 11 10-8 16-9 8 2 14 0 10-5 14-7"
              />
            </svg>
            <span>{m.authorised}</span>
          </div>
          <div>
            <span>{m.customerSign}</span>
          </div>
        </div>
      )}
      <p className="sc-inv__thanks">{m.thanks}</p>
      <p className="sc-inv__powered">
        {m.powered} <b>Hiilsan</b>
      </p>
    </div>
  );
}

function Docs({ m }: { m: M }) {
  return (
    <div className="sc-stage sc-docs">
      <div className="sc-paper sc-paper--docs">
        <InvoiceDoc m={m} sign />
      </div>
      <div className="sc-panel">
        <b className="sc-panel__title">{m.design}</b>
        <small className="sc-panel__label">{m.colour}</small>
        <div className="sc-swatches">
          <span className="sc-sw sc-sw--a" />
          <span className="sc-sw sc-sw--b" />
          <span className="sc-sw sc-sw--c" />
          <span className="sc-sw sc-sw--d" />
        </div>
        <div className="sc-panel__row sc-panel__row--logo">
          <span>{m.logo}</span>
          <span className="sc-toggle" />
        </div>
        <div className="sc-panel__row sc-panel__row--sign">
          <span>{m.signature}</span>
          <span className="sc-mini">{m.draw}</span>
        </div>
      </div>
      <Cursor name="docs" />
    </div>
  );
}

function Convert({ m }: { m: M }) {
  return (
    <div className="sc-stage sc-conv">
      <div className="sc-bar">
        <span className="sc-seg">
          <span className="sc-seg__a">{m.invoice}</span>
          <span className="sc-seg__b">{m.quotation}</span>
        </span>
        <span className="sc-btn sc-btn--conv">{m.convert}</span>
      </div>
      <div className="sc-paper sc-paper--conv">
        <InvoiceDoc m={m} quote />
      </div>
      <div className="sc-toast sc-in" style={at(1.8)}>
        <span className="sc-toast__ok">
          <Tick />
        </span>
        {m.created}
      </div>
      <Cursor name="conv" />
    </div>
  );
}

/* ---------- Receipt, ticket style ---------- */
function Receipt({ m }: { m: M }) {
  return (
    <div className="sc-stage sc-stage--wide sc-rcpt">
      <div className="sc-till">
        <div className="sc-till__ok">
          <span className="sc-toast__ok">
            <Tick />
          </span>
          {m.orderPaid}
        </div>
        <div className="sc-till__sum">
          <span>EVC Plus</span>
          <b className="sc-num">$3.60</b>
        </div>
        <span className="sc-btn sc-btn--print">{m.printReceipt}</span>
      </div>
      <div className="sc-printer">
        <span />
      </div>
      <div className="sc-roll">
        <div className="sc-ticket">
          <b className="sc-ticket__name">{m.business}</b>
          <span>{m.phoneLine}</span>
          <span>{m.branch}</span>
          <span>
            EVC Plus
          </span>
          <b className="sc-ticket__no">#1024</b>
          <span className="sc-ticket__paid sc-pop" style={at(3.7)}>
            {m.paid}
          </span>
          <span>{m.takeaway} · 10 Dec 2026, 9:53 AM</span>
          <span>{m.servedBy}</span>
          <ul className="sc-ticket__items">
            {m.rItems.map(([n, q, p, a]) => (
              <li key={n}>
                <div>
                  <b>{n}</b>
                  <span>
                    {q} × {p}
                  </span>
                </div>
                <span>{a}</span>
              </li>
            ))}
          </ul>
          <span className="sc-ticket__count">{m.itemsCount}</span>
          <div className="sc-ticket__total">
            <b>{m.total}</b>
            <b>$3.60</b>
          </div>
          <div className="sc-ticket__line">
            <span>EVC Plus</span>
            <span>$3.60</span>
          </div>
          <span className="sc-ticket__bye">{m.thanksShort}</span>
        </div>
      </div>
      <Cursor name="rcpt" />
    </div>
  );
}

/* ---------- QR ordering ---------- */
// A guest scans the table code, picks two items, leaves a name and phone and
// places the order. It lands in Live orders, staff accept it, and the kitchen
// gets the ticket on its own. The code is a drawing, not a working QR code.
const QR_CELLS = [
  "1111111010101111111", "1000001001001000001", "1011101011101011101", "1011101000001011101",
  "1011101010101011101", "1000001001101000001", "1111111010101111111", "0000000011000000000",
  "1101011100110101101", "0110100011011010010", "1011011101100110111", "0100100010011001010",
  "1110111001101101101", "0000000010110010010", "1111111001011011101", "1000001011100100110",
  "1011101010011011011", "1011101001101100101", "1111111010010111011",
];

function QrCode() {
  return (
    <svg className="sc-qr__code" viewBox="0 0 19 19" shapeRendering="crispEdges">
      {QR_CELLS.flatMap((row, y) => [...row].map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)))}
    </svg>
  );
}

function QrOrder({ m, q }: { m: M; q: ShowcaseCopy["qr"] }) {
  const menu: [string, string, number | null][] = [
    [m.menu12[0][0], "$0.50", null],
    [m.menu12[1][0], "$0.30", 2.45],
    [m.menu12[2][0], "$2.00", 1.9],
    [m.menu12[4][0], "$0.25", null],
  ];
  const picked: [string, string][] = [
    [m.menu12[2][0], "$2.00"],
    [m.menu12[1][0], "$0.30"],
  ];
  return (
    <div className="sc-stage sc-stage--pos sc-qr">
      <div className="sc-phone">
        <div className="sc-phone__screen">
          {/* 1. Camera */}
          <div className="sc-qr__cam sc-out" style={at(1.35)}>
            <div className="sc-qr__frame">
              <QrCode />
              <span className="sc-qr__line" />
            </div>
            <span className="sc-qr__hint">{q.scan}</span>
          </div>

          {/* 2. Menu */}
          <div className="sc-qr__layer sc-win" style={win(1.35, 3.15)}>
            <div className="sc-qr__head">
              <b>{m.business}</b>
              <span>{m.table}</span>
            </div>
            <small className="sc-qr__label">{q.menu}</small>
            <ul className="sc-qr__menu">
              {menu.map(([name, price, d]) => (
                <li key={name}>
                  <span className="sc-qr__dish" />
                  <span className="sc-qr__name">
                    <b>{name}</b>
                    <span className="sc-num">{price}</span>
                  </span>
                  <span className="sc-qr__add">{d === null ? "+" : <Swap from="+" to="1" d={d} />}</span>
                </li>
              ))}
            </ul>
            <span className="sc-qr__bar sc-in" style={at(1.95)}>
              <span className="sc-qr__barcount">
                <Swap from={`1 ${q.item}`} to={`2 ${q.items}`} d={2.45} />
              </span>
              <span>{q.view}</span>
              <span className="sc-num">
                <Swap from="$2.00" to="$2.30" d={2.45} />
              </span>
            </span>
          </div>

          {/* 3. Details */}
          <div className="sc-qr__layer sc-win" style={win(3.15, 4.95)}>
            <div className="sc-qr__head">
              <b>{q.details}</b>
              <span>{m.table}</span>
            </div>
            <ul className="sc-qr__sum">
              {picked.map(([name, price]) => (
                <li key={name}>
                  <span>
                    <em>1</em> {name}
                  </span>
                  <span className="sc-num">{price}</span>
                </li>
              ))}
              <li className="sc-qr__sumtotal">
                <b>{m.total}</b>
                <b className="sc-num">$2.30</b>
              </li>
            </ul>
            <small className="sc-qr__flabel">{q.name}</small>
            <div className="sc-qr__field">
              <span className="sc-type" style={at(3.5)}>
                {m.customer}
              </span>
            </div>
            <small className="sc-qr__flabel">{q.phone}</small>
            <div className="sc-qr__field">
              <span className="sc-qr__cc">+252</span>
              <span className="sc-type sc-num" style={at(4.05)}>
                {m.phone}
              </span>
            </div>
            <span className="sc-qr__bar sc-qr__bar--place">
              <span>{q.place}</span>
              <span className="sc-num">$2.30</span>
            </span>
          </div>

          {/* 4. Placed */}
          <div className="sc-qr__layer sc-qr__done sc-in" style={at(4.95)}>
            <span className="sc-okbig sc-pop" style={at(5.1)}>
              <Tick />
            </span>
            <b>{q.placed}</b>
            <span className="sc-qr__no sc-num">
              {m.order} {q.orderNo}
            </span>
            <p>{q.placedNote}</p>
          </div>
        </div>
      </div>

      <span className="sc-fly sc-fly--qr">
        {m.order} {q.orderNo}
      </span>

      <div className="sc-live">
        <div className="sc-kitchen__head">
          <b>{q.live}</b>
          <span>
            <Swap from={`1 ${m.open}`} to={`2 ${m.open}`} d={5.75} />
          </span>
        </div>
        <div className="sc-live__cols">
          <div className="sc-lo sc-drop" style={at(5.75)}>
            <div className="sc-kt__head">
              <b>
                {q.orderNo}, {m.table}
              </b>
              <span className="sc-lo__tags">
                <span className="sc-lo__qr">{q.fromQr}</span>
                <span className="sc-lo__state">
                  <Swap from={<span className="sc-kds__new">{m.newTicket}</span>} to={<span className="sc-lo__ok">{q.inKitchen}</span>} d={6.95} />
                </span>
              </span>
            </div>
            <div className="sc-kt__who">{m.picked}</div>
            <ul>
              {picked.map(([name, price]) => (
                <li key={name}>
                  <span>
                    <em>1</em> {name}
                  </span>
                  <span className="sc-num">{price}</span>
                </li>
              ))}
            </ul>
            <div className="sc-lo__foot">
              <b className="sc-num">$2.30</b>
              <span className="sc-btn sc-btn--accept">
                <Swap
                  from={q.accept}
                  to={
                    <>
                      <Tick /> {q.accepted}
                    </>
                  }
                  d={6.6}
                />
              </span>
            </div>
          </div>
          <div className="sc-lo sc-lo--old">
            <div className="sc-kt__head">
              <b>0778, {m.table2}</b>
              <span className="sc-lo__ok">{q.inKitchen}</span>
            </div>
            <div className="sc-kt__who">{m.walkIn}</div>
            <ul>
              <li>
                <span>
                  <em>2</em> {m.menu12[6][0]}
                </span>
                <span className="sc-num">$6.00</span>
              </li>
              <li>
                <span>
                  <em>1</em> {m.menu12[9][0]}
                </span>
                <span className="sc-num">$0.50</span>
              </li>
            </ul>
            <div className="sc-lo__foot">
              <b className="sc-num">$6.50</b>
              <span className="sc-lo__ok">{q.accepted}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="sc-kitchen sc-kitchen--qr">
        <div className="sc-kitchen__head">
          <b>{m.kitchenTitle}</b>
          <span>
            <Swap from={`1 ${m.open}`} to={`2 ${m.open}`} d={7.0} />
          </span>
        </div>
        <div className="sc-kitchen__cols">
          <div className="sc-kt sc-drop" style={at(7.0)}>
            <div className="sc-kt__head">
              <b>
                {q.orderNo}, {m.table}
              </b>
              <span className="sc-kds__new">{m.newTicket}</span>
            </div>
            <ul>
              <li>
                <em>1</em> {m.menu12[2][0]}
              </li>
              <li>
                <em>1</em> {m.menu12[1][0]}
              </li>
            </ul>
          </div>
          <div className="sc-kt sc-kt--old">
            <div className="sc-kt__head">
              <b>0778, {m.table2}</b>
              <span className="sc-kt__prep">{m.preparing}</span>
            </div>
            <ul>
              <li>
                <em>2</em> {m.menu12[6][0]}
              </li>
              <li>
                <em>1</em> {m.menu12[9][0]}
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Cursor name="qr" />
    </div>
  );
}

const Stars = ({ n, on }: { n: number; on?: number }) => (
  <span className="sc-stars">
    {[1, 2, 3, 4, 5].map((i) => (
      <i key={i} className={on && i <= 4 ? "sc-star sc-star--anim" : i <= n ? "sc-star is-on" : "sc-star"} style={on && i <= 4 ? at(on + i * 0.05) : undefined} />
    ))}
  </span>
);

/* ---------- Recruitment ---------- */
// An applicant finds the job on the business's own careers page, applies with a
// CV, and gets a reference. HR sees the new applicant, rates them, shortlists them
// and sends an interview invite. Three facts on the side say how it stays safe.
function Hire({ m, h }: { m: M; h: ShowcaseCopy["hire"] }) {
  const old: [string, string, number, string, string][] = [
    ["APP-00041", h.jobs[1][0], 3, h.st.reviewed, ""],
    ["APP-00040", h.jobs[0][0], 4, h.st.interview, "info"],
    ["APP-00039", h.jobs[0][0], 2, h.st.reviewed, ""],
  ];
  return (
    <div className="sc-stage sc-stage--pos sc-hire">
      <div className="sc-phone">
        <div className="sc-phone__screen">
          {/* 1. Careers page */}
          <div className="sc-qr__layer sc-out" style={at(1.5)}>
            <div className="sc-qr__head">
              <b>{m.business}</b>
              <span>{h.careers}</span>
            </div>
            <small className="sc-qr__label">{h.openJobs}</small>
            <ul className="sc-jobs">
              {h.jobs.map(([title, meta], i) => (
                <li key={title}>
                  <b>{title}</b>
                  <span>{meta}</span>
                  <span className={i === 0 ? "sc-job__apply sc-job__apply--go" : "sc-job__apply"}>{h.apply}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Application form */}
          <div className="sc-qr__layer sc-win" style={win(1.5, 3.8)}>
            <div className="sc-qr__head">
              <b>{h.applyFor}</b>
            </div>
            <small className="sc-qr__flabel">{h.name}</small>
            <div className="sc-qr__field">
              <span className="sc-type" style={at(1.95)}>
                {h.applicant}
              </span>
            </div>
            <small className="sc-qr__flabel">{h.phone}</small>
            <div className="sc-qr__field">
              <span className="sc-qr__cc">+252</span>
              <span className="sc-type sc-num" style={at(2.45)}>
                {m.phone}
              </span>
            </div>
            <small className="sc-qr__flabel">{h.cv}</small>
            <div className="sc-cv">
              <span className="sc-cv__drop sc-out" style={at(3.0)}>
                {h.upload}
              </span>
              <span className="sc-cv__file sc-in" style={at(3.0)}>
                <span className="sc-cv__doc">PDF</span>
                <span className="sc-cv__name">{h.file}</span>
                <span className="sc-cv__lock">
                  <Lock /> {h.private}
                </span>
              </span>
            </div>
            <span className="sc-qr__bar sc-qr__bar--place sc-hire__send">
              <span>{h.send}</span>
            </span>
          </div>

          {/* 3. Sent */}
          <div className="sc-qr__layer sc-qr__done sc-in" style={at(3.8)}>
            <span className="sc-okbig sc-pop" style={at(3.95)}>
              <Tick />
            </span>
            <b>{h.sent}</b>
            <span className="sc-qr__no sc-num">{h.ref}</span>
            <p>{h.refNote}</p>
          </div>
        </div>
      </div>

      <span className="sc-fly sc-fly--hire">{h.ref}</span>

      <div className="sc-board">
        <div className="sc-kitchen__head">
          <b>{h.applicants}</b>
          <span className="sc-count">
            <Swap from="3" to="4" d={4.6} />
          </span>
        </div>
        <div className="sc-apps">
          <div className="sc-apps__row sc-apps__row--head">
            {h.cols.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <div className="sc-apps__row sc-apps__row--new sc-drop" style={at(4.6)}>
            <span className="sc-apps__who">
              <b>{h.applicant}</b>
              <small>
                {h.ref}, {h.jobs[0][0]}
              </small>
            </span>
            <span>{h.today}</span>
            <Stars n={0} on={5.3} />
            <span className="sc-stack sc-apps__pillstack">
              <span className="sc-pill sc-pill--new sc-out" style={at(5.95)}>
                {h.st.new}
              </span>
              <span className="sc-pill sc-pill--info sc-win" style={win(5.95, 6.8)}>
                {h.st.short}
              </span>
              <span className="sc-pill sc-pill--info sc-in" style={at(6.8)}>
                {h.st.interview}
              </span>
            </span>
          </div>
          {old.map(([ref, job, n, st, tone]) => (
            <div key={ref} className="sc-apps__row sc-apps__row--old">
              <span className="sc-apps__who">
                <b>{ref}</b>
                <small>{job}</small>
              </span>
              <span className="sc-num">{h.earlier}</span>
              <Stars n={n} />
              <span className={`sc-pill ${tone ? "sc-pill--info" : ""}`}>{st}</span>
            </div>
          ))}
        </div>
        <div className="sc-board__foot">
          <span className="sc-btn sc-btn--invite">{h.invite}</span>
          <span className="sc-board__note sc-in" style={at(6.85)}>
            <Tick /> {h.invited}
          </span>
        </div>
      </div>

      <div className="sc-safe">
        <b className="sc-safe__title">{h.safe}</b>
        <ul>
          {h.facts.map((f, i) => (
            <li key={f} className="sc-fact" style={at([0.6, 3.05, 6.05][i])}>
              <span className="sc-fact__ok">
                <Tick />
              </span>
              {f}
            </li>
          ))}
        </ul>
      </div>
      <Cursor name="hire" />
    </div>
  );
}

/* Times (s) shared with scripts/showcase/ai-css.cjs */
const AI = { send: [1.55, 4.15, 7.6], leave: [4.2, 7.65], cap: [2.7, 5.1, 6.1, 9.5, 9.9] };

const Ask = ({ i, text }: { i: number; text: string }) => (
  <span className="sc-ai__me sc-in" style={at(AI.send[i] + 0.1)}>
    {text}
  </span>
);
const Dots = ({ i }: { i: number }) => (
  <span className="sc-ai__dots sc-win" style={win(AI.send[i] + 0.3, AI.send[i] + 0.9)}>
    <i />
    <i />
    <i />
  </span>
);
const Reply = ({ i, d, children }: { i: number; d: number; children: ReactNode }) => (
  <div className="sc-ai__slot">
    <Dots i={i} />
    <div className="sc-ai__msg sc-in" style={at(d)}>
      {children}
    </div>
  </div>
);

function Assistant({ a }: { a: ShowcaseCopy["ai"] & { totalLabel: string } }) {
  const qs = [a.q1, a.q2, a.q3];
  const typeAt = [0.3, 3.0, 6.4];
  const bars = [58, 44, 50, 55, 62, 72, 100];
  return (
    <div className="sc-stage sc-stage--pos sc-ai">
      <div className="sc-ai__chat">
        <div className="sc-ai__head">
          <span className="sc-ai__avatar">
            <ChatIcon />
          </span>
          <b>{a.title}</b>
          <span className="sc-ai__online">{a.online}</span>
        </div>
        <div className="sc-ai__thread">
          {/* 1. How is the business doing */}
          <div className="sc-ai__ex sc-ai__ex--leave" style={{ "--e": `${AI.leave[0]}s` } as CSSProperties}>
            <Ask i={0} text={qs[0]} />
            <Reply i={0} d={2.55}>
              <p>{a.r1}</p>
              <div className="sc-ai__stats">
                {a.stats.map(([k, v]) => (
                  <span key={k}>
                    <small>{k}</small>
                    <b className="sc-num">{v}</b>
                  </span>
                ))}
              </div>
              <div className="sc-ai__chart">
                {bars.map((h, i) => (
                  <span key={i}>
                    <i className="sc-ai__bar" style={{ ...at(2.7 + i * 0.05), height: `${h * 0.4}px` }} />
                    <small>{a.days[i]}</small>
                  </span>
                ))}
              </div>
              <p className="sc-ai__note">{a.best}</p>
            </Reply>
          </div>

          {/* 2. Who owes us */}
          <div className="sc-ai__ex sc-ai__ex--leave" style={{ "--e": `${AI.leave[1]}s` } as CSSProperties}>
            <Ask i={1} text={qs[1]} />
            <Reply i={1} d={5.0}>
              <p>{a.r2}</p>
              <ul className="sc-ai__owed">
                {a.owed.map(([who, age, amt]) => (
                  <li key={who}>
                    <b>{who}</b>
                    <span>{age}</span>
                    <b className="sc-num">{amt}</b>
                  </li>
                ))}
              </ul>
              <span className="sc-stack sc-ai__remind">
                <span className="sc-btn sc-btn--ghost sc-ai__btn sc-out" style={at(6.05)}>
                  {a.remind}
                </span>
                <span className="sc-ai__done sc-in" style={at(6.05)}>
                  <Tick /> {a.reminded}
                </span>
              </span>
            </Reply>
          </div>

          {/* 3. Make an order */}
          <div className="sc-ai__ex">
            <Ask i={2} text={qs[2]} />
            <Reply i={2} d={8.45}>
              <p>{a.r3}</p>
              <div className="sc-ai__order">
                <b>{a.table}</b>
                {a.lines.map(([l, v]) => (
                  <span key={l}>
                    {l}
                    <span className="sc-num">{v}</span>
                  </span>
                ))}
                <span className="sc-ai__total">
                  <b>{a.totalLabel}</b>
                  <b className="sc-num">{a.total}</b>
                </span>
              </div>
              <span className="sc-stack sc-ai__act">
                <span className="sc-ai__btns sc-out" style={at(9.5)}>
                  <span className="sc-btn sc-ai__btn sc-ai__confirm">{a.confirm}</span>
                  <span className="sc-btn sc-btn--ghost sc-ai__btn">{a.change}</span>
                </span>
                <span className="sc-ai__done sc-in" style={at(9.5)}>
                  <Tick /> {a.sent}. {a.sentNote}
                </span>
              </span>
            </Reply>
          </div>
        </div>
        <div className="sc-ai__input">
          <span className="sc-ai__ph">{a.placeholder}</span>
          {qs.map((q, i) => (
            <span key={i} className="sc-ai__typed sc-win" style={win(typeAt[i], AI.send[i] + 0.05)}>
              <span className="sc-type sc-type--long" style={at(typeAt[i] + 0.1)}>
                {q}
              </span>
            </span>
          ))}
          <span className="sc-ai__send">
            <SendIcon />
          </span>
        </div>
      </div>

      <div className="sc-ai__caps">
        <b className="sc-safe__title">{a.capsTitle}</b>
        <ul>
          {a.caps.map((c, i) => (
            <li key={c} className="sc-fact" style={at(AI.cap[i])}>
              <span className="sc-fact__ok">
                <Tick />
              </span>
              {c}
            </li>
          ))}
        </ul>
        <p className="sc-ai__guard">
          <Lock /> {a.note}
        </p>
      </div>
      <Cursor name="ai" />
    </div>
  );
}

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 18l-1.5 3 4-1.5H18a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 18 4.5H6A2.5 2.5 0 0 0 3.5 7v8.5" />
    <path d="M8 10h8M8 13.5h5" />
  </svg>
);
const SendIcon = () => (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);

const Lock = () => (
  <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true">
    <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" />
    <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export function Showcase({ locale, link }: { locale: Locale; link?: string }) {
  const s = showcase[locale];
  const cards: [keyof ShowcaseCopy["cards"], ReactNode][] = [
    ["order", <Order key="o" m={s.m} />],
    ["pay", <Pay key="p" m={s.m} />],
    ["docs", <Docs key="d" m={s.m} />],
    ["convert", <Convert key="c" m={s.m} />],
    ["receipt", <Receipt key="r" m={s.m} />],
    ["qr", <QrOrder key="q" m={s.m} q={s.qr} />],
    ["hire", <Hire key="h" m={s.m} h={s.hire} />],
    ["ai", <Assistant key="a" a={{ ...s.ai, totalLabel: s.m.total }} />],
  ];
  return (
    <section className="section sc" aria-labelledby="sc-title">
      <div className="container">
        <div className="section__head" data-reveal>
          <h2 id="sc-title" className="h2">
            {link ? s.title : s.fullTitle}
          </h2>
          {link && <p className="section__lead">{s.lead}</p>}
        </div>
        <div className="sc-grid">
          {cards.filter(([key]) => !link || ["order", "pay", "receipt", "qr"].includes(key)).map(([key, stage]) => {
            const c = s.cards[key];
            const wide = false;
            const full = key === "order" || key === "qr" || key === "hire" || key === "ai";
            const inner = (
              <>
                <div className="sc-card__head">
                  <div>
                    <h3 className="sc-card__title">
                      {c.strong} <span>{c.soft}</span>
                    </h3>
                    {wide && (
                      <ul className="sc-card__points">
                        {s.receiptPoints.map((p) => (
                          <li key={p}>
                            <Check />
                            {p}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {link && (
                    <span className="sc-card__go" aria-hidden="true">
                      <Arrow />
                    </span>
                  )}
                </div>
                <div className="sc-card__body" aria-hidden="true">
                  <div className="sc-chrome">
                    <i />
                    <i />
                    <i />
                    <span>{s.windows[key]}</span>
                  </div>
                  <div className="sc-card__stage">{stage}</div>
                </div>
              </>
            );
            const cls = full ? "sc-card sc-card--full" : "sc-card";
            return link ? (
              <a key={key} className={cls} href={link + "#demo-" + key}>
                {inner}
              </a>
            ) : (
              <div key={key} id={"demo-" + key} className={cls}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
