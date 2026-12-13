import type { Copy } from "@/content/copy";

// Product screens drawn in HTML with fictional data (Riverside Cafe).
// They are decorative copies of real app screens, so they are hidden from
// screen readers and described by a visually hidden caption instead.

type UI = Copy["ui"];

const menu = [
  { name: "Shaah", price: "0.50", qty: 2 },
  { name: "Coffee", price: "1.00" },
  { name: "Spiced tea", price: "0.75" },
  { name: "Cappuccino", price: "1.75" },
  { name: "Sambuusa", price: "0.50" },
  { name: "Canjeero", price: "1.50" },
];

const lines = [
  { qty: 2, name: "Shaah", price: "1.00", note: true },
  { qty: 1, name: "Sambuusa", price: "0.50" },
  { qty: 1, name: "Canjeero", price: "1.50" },
  { qty: 1, name: "Fresh juice", price: "1.25" },
];

export function Mark({ size = 20 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/hiilsan-mark.svg" alt="" width={size} height={size} />;
}

export function TillMock({ ui, pending = false }: { ui: UI; pending?: boolean }) {
  return (
    <div className="till" aria-hidden="true">
      <div className="till__bar">
        <span className="till__brand">
          <Mark size={18} /> Hiilsan
        </span>
        <span className="till__ctx">{ui.tableDineIn}</span>
        <span className="till__user">
          <span className="till__avatar">A</span>
          <span className="till__username">{ui.cashier}</span>
        </span>
      </div>
      <div className="till__body">
        <div className="till__menu">
          <div className="till__chips">
            {ui.categories.map((c, i) => (
              <span key={c} className={i === 1 ? "chip chip--on" : "chip"}>
                {c}
              </span>
            ))}
          </div>
          <div className="till__grid">
            {menu.map((m) => (
              <div key={m.name} className={m.qty ? "tile tile--on" : "tile"} data-tile={m.name}>
                <span className="tile__name">{m.name}</span>
                <span className="tile__price">$ {m.price}</span>
                {m.qty ? <span className="tile__qty">{m.qty}</span> : null}
              </div>
            ))}
          </div>
        </div>
        <div className="till__order">
          <div className="till__ordhead">
            <strong>{ui.order} 0042</strong>
            <span>{ui.tableDineIn}</span>
          </div>
          <ul className="till__lines">
            {lines.map((l, i) => (
              <li key={l.name} className={pending && i >= 2 ? "line hs-pending" : "line"} data-line={i}>
                <span className="line__qty">{l.qty} x</span>
                <span className="line__name">
                  {l.name}
                  {l.note ? <em className="line__note">{ui.noSugar}</em> : null}
                </span>
                <span className="line__price">{l.price}</span>
              </li>
            ))}
          </ul>
          <div className="till__total">
            <span>{ui.total}</span>
            <strong>$ 4.25</strong>
          </div>
          <span className="till__charge">
            {ui.charge} $ 4.25
          </span>
          <span className="till__send" data-send>
            {ui.sendKitchen}
          </span>
        </div>
      </div>
    </div>
  );
}

export function KitchenTicket({ ui }: { ui: UI }) {
  return (
    <div className="ticket" aria-hidden="true">
      <div className="ticket__head">
        <span className="dot dot--teal" /> {ui.kitchen}
        <span className="ticket__badge">{ui.newTicket}</span>
      </div>
      <div className="ticket__no">#0042</div>
      <div className="ticket__table">{ui.tableDineIn}</div>
      <ul>
        <li>
          2 x Shaah <em>{ui.noSugar}</em>
        </li>
        <li>1 x Sambuusa</li>
        <li>1 x Canjeero</li>
        <li>1 x Fresh juice</li>
      </ul>
    </div>
  );
}

export function PaySheet({ ui }: { ui: UI }) {
  return (
    <div className="pay" aria-hidden="true">
      <div className="pay__head">
        <span>{ui.payWith}</span>
        <strong>$ 4.25</strong>
      </div>
      <div className="pay__opts">
        <span className="pay__opt">{ui.cash}</span>
        <span className="pay__opt pay__opt--on">EVC Plus</span>
        <span className="pay__opt">eDahab</span>
      </div>
      <div className="pay__ok">
        <span className="pay__check">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        {ui.paid}, EVC Plus
      </div>
    </div>
  );
}

export function ReceiptMock({ ui }: { ui: UI }) {
  return (
    <div className="receipt" aria-hidden="true">
      <div className="receipt__logo">
        <Mark size={16} /> Hiilsan
      </div>
      <div className="receipt__shop">Riverside Cafe</div>
      <div className="receipt__addr">Hodan, Mogadishu</div>
      <div className="receipt__rule" />
      <div className="receipt__row">
        <span>{ui.receipt} 0042</span>
        <span>12:40</span>
      </div>
      <div className="receipt__rule" />
      {lines.map((l) => (
        <div className="receipt__row" key={l.name}>
          <span>
            {l.qty} {l.name}
          </span>
          <span>{l.price}</span>
        </div>
      ))}
      <div className="receipt__rule" />
      <div className="receipt__row receipt__row--total">
        <span>{ui.total}</span>
        <span>$ 4.25</span>
      </div>
      <div className="receipt__row">
        <span>{ui.paid}</span>
        <span>EVC Plus</span>
      </div>
      <Qr />
      <div className="receipt__scan">{ui.scan}</div>
      <div className="receipt__thanks">{ui.thanks}</div>
    </div>
  );
}

function Qr() {
  // A fixed decorative pattern, not a real code.
  const cells = "1111111010111111100000101010000011011101001010111011011101011010111011011101000010111011000001011010000011111111010101111111000000001100000000110101111011010110011001010001101010100111010110110010111000101010111100110001101001011000000001010110110011111111001110101010100000101101100110111011101001011010011011101110101110101101110100101101010011000001011011100101111111110010110110";
  const n = 21;
  return (
    <svg className="receipt__qr" viewBox={`0 0 ${n} ${n}`} width="64" height="64" shapeRendering="crispEdges">
      {Array.from({ length: n * n }, (_, i) =>
        cells[i % cells.length] === "1" ? <rect key={i} x={i % n} y={Math.floor(i / n)} width="1" height="1" /> : null,
      )}
    </svg>
  );
}

export function StockMock({ ui }: { ui: UI }) {
  const rows = [
    { name: "Sugar 1 kg", qty: 42, pct: 70 },
    { name: "Milk powder 400 g", qty: 6, pct: 12, low: true },
    { name: "Coffee beans 1 kg", qty: 18, pct: 45 },
    { name: "Fresh juice 330 ml", qty: 24, pct: 55, exp: true },
  ];
  return (
    <div className="panel" aria-hidden="true">
      <div className="panel__head">
        <strong>{ui.stock}</strong>
        <span className="panel__sub">Riverside Cafe, Hodan</span>
      </div>
      <ul className="stock">
        {rows.map((r) => (
          <li key={r.name} className="stock__row">
            <div className="stock__top">
              <span className="stock__name">{r.name}</span>
              <span className="stock__qty">
                {r.qty} {ui.inStock}
              </span>
            </div>
            <div className="stock__bar">
              <span className={r.low ? "stock__fill stock__fill--low" : "stock__fill"} style={{ width: `${r.pct}%` }} data-fill />
            </div>
            {r.low ? <span className="tag tag--warn">{ui.low}</span> : null}
            {r.exp ? <span className="tag">{ui.expires}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MoneyMock({ ui }: { ui: UI }) {
  const rows = [
    { label: ui.cash, value: "312.50", pct: 48 },
    { label: "EVC Plus", value: "268.00", pct: 41 },
    { label: "eDahab", value: "71.25", pct: 11 },
  ];
  return (
    <div className="panel" aria-hidden="true">
      <div className="panel__head">
        <strong>{ui.today}</strong>
        <span className="panel__sub">$ 651.75</span>
      </div>
      <div className="money__bar">
        {rows.map((r, i) => (
          <span key={r.label} className={`money__seg money__seg--${i}`} style={{ width: `${r.pct}%` }} data-seg />
        ))}
      </div>
      <ul className="money">
        {rows.map((r, i) => (
          <li key={r.label}>
            <span className={`dot money__dot--${i}`} />
            <span>{r.label}</span>
            <strong>$ {r.value}</strong>
          </li>
        ))}
        <li className="money__sep">
          <span className="dot dot--line" />
          <span>{ui.owed}</span>
          <strong>$ 94.00</strong>
        </li>
        <li>
          <span className="dot dot--line" />
          <span>{ui.expenses}</span>
          <strong>$ 58.40</strong>
        </li>
      </ul>
      <div className="money__ok">
        <span className="pay__check">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        {ui.countOk}
      </div>
    </div>
  );
}
