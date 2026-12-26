// The website's question helper ("Ask Hiilsan"). It answers only from what
// the website already says: no AI, no server, nothing is sent anywhere.
// Matching rules live in src/lib/ask-engine.ts; tests in scripts/assistant/.
// When it cannot answer, it hands over to a person on WhatsApp or email.
// Somali is a first draft for a native speaker to check.

import type { Locale } from "./copy";
import type { Plan, PlanData } from "./plans";

// Prices come from src/content/plans.json (synced from the app), passed in by the
// component, so this file stays free of runtime imports and the tests can run it.
const money = (c: number) => `$${c % 100 ? (c / 100).toFixed(2) : c / 100}`;
const bySeats = (d: PlanData) => [...d.plans].sort((a, b) => a.seats - b.seats);
/** The smallest plan that fits n people, the next one up, and the largest. */
const fitFor = (n: number, d: PlanData) => {
  const all = bySeats(d);
  const i = all.findIndex((p) => p.seats >= n);
  return { fit: i >= 0 ? all[i] : undefined, up: i >= 0 ? all[i + 1] : undefined, top: all[all.length - 1] };
};

export type TopicId =
  | "price"
  | "fit"
  | "payments"
  | "start"
  | "offline"
  | "devices"
  | "language"
  | "data"
  | "qr"
  | "guest"
  | "delivery"
  | "deyn"
  | "ai"
  | "stock"
  | "invoices"
  | "receipts"
  | "branches"
  | "staff"
  | "reports"
  | "customers"
  | "support"
  | "about"
  | "biz_restaurant"
  | "biz_shop"
  | "biz_clothing"
  | "biz_hotel"
  | "biz_laundry"
  | "biz_repair"
  | "biz_travel"
  | "cancel"
  | "latepay"
  | "changeplan"
  | "paysub"
  | "refund"
  | "setupfee"
  | "export"
  | "login"
  | "lostphone"
  | "app"
  | "area"
  | "why"
  | "clients"
  | "currency"
  | "discount"
  | "control"
  | "person";

/** Where an answer can send the visitor. Resolved to real links in the component. */
export type Action = "demo" | "pricing" | "businesses" | "features" | "faq" | "about" | "trust" | "whatsapp" | "email";

export type Topic = {
  q: string; // the question as the visitor would ask it, shown on the chip
  a: string[]; // answer, one paragraph per item
  list?: string[]; // optional short list under the answer
  actions?: Action[];
  ask?: boolean; // the website has no full answer: WhatsApp opens with the question filled in
  next: TopicId[]; // suggested follow-up questions
  keys: string[]; // words or phrases that point to this topic (any case, either language)
};

export type SmallTalk = "hi" | "thanks" | "bye" | "who" | "help" | "pick" | "more";

export type AssistantCopy = {
  open: string;
  openShort: string;
  title: string;
  subtitle: string;
  close: string;
  hello: string;
  start: TopicId[];
  help: TopicId[];
  placeholder: string;
  send: string;
  restart: string;
  notFound: string;
  hint: string;
  hintClose: string;
  you: string;
  actions: Record<Action, string>;
  waText: string;
  small: Record<SmallTalk, string>;
  /** Plan advice for a team of n people who sign in. */
  plan: (n: number, d: PlanData) => string[];
  /** The price answer: paragraphs before and after one line per plan. */
  prices: (d: PlanData) => { a: string[]; list: string[]; after: string[] };
  /** Whether a named payment method is one Hiilsan lists. */
  method: (name: string, listed: boolean) => string[];
  topics: Record<TopicId, Topic>;
};

/** Payment methods the website names, with the ways people write them. */
export const METHODS: { name: string; listed: boolean; keys: string[] }[] = [
  { name: "EVC Plus", listed: true, keys: ["evc", "evc plus", "evcplus", "hormuud"] },
  { name: "ZAAD", listed: true, keys: ["zaad", "telesom"] },
  { name: "eDahab", listed: true, keys: ["edahab", "e dahab", "e-dahab", "dahab"] },
  { name: "SAHAL", listed: true, keys: ["sahal", "golis"] },
  { name: "WAAFI", listed: true, keys: ["waafi", "waafipay"] },
  { name: "JEEB", listed: true, keys: ["jeeb"] },
  { name: "MyCash", listed: true, keys: ["mycash", "my cash"] },
  { name: "Premier Wallet", listed: true, keys: ["premier wallet", "premier"] },
  { name: "card", listed: true, keys: ["card", "visa", "mastercard", "kaar"] },
  { name: "bank transfer", listed: true, keys: ["bank", "bank transfer", "bangi"] },
  { name: "cash", listed: true, keys: ["cash", "caddaan", "lacag caddaan"] },
  { name: "PayPal", listed: false, keys: ["paypal"] },
  { name: "M-Pesa", listed: false, keys: ["mpesa", "m-pesa", "m pesa"] },
  { name: "Stripe", listed: false, keys: ["stripe"] },
  { name: "Apple Pay", listed: false, keys: ["apple pay"] },
  { name: "Google Pay", listed: false, keys: ["google pay", "gpay"] },
  { name: "crypto", listed: false, keys: ["crypto", "bitcoin", "usdt"] },
];

// Words both languages share, so a Somali visitor on the English page (or the
// other way round) still finds an answer.
const shared: Partial<Record<TopicId, string[]>> = {
  price: ["$", "usd", "dollar", "price", "pricing", "cost", "plan", "plans", "basic", "premium", "pro", "yearly", "annual", "qiimo", "qiimaha", "imisa", "lacagta"],
  payments: ["evc", "zaad", "edahab", "sahal", "waafi", "jeeb", "mycash", "premier wallet", "lacag-bixin"],
  qr: ["qr", "qr code"],
  deyn: ["deyn", "credit", "dayn"],
  ai: ["ai", "assistant", "kaaliye", "kaaliyaha"],
  person: ["whatsapp", "phone number", "email"],
  biz_restaurant: ["restaurant", "cafe", "maqaayad", "makhaayad", "kafee"],
  biz_shop: ["supermarket", "dukaan", "suuq"],
  biz_hotel: ["hotel", "hoteel", "huteel"],
  biz_laundry: ["laundry", "dhaqid", "doobi"],
  biz_repair: ["repair", "dayactir"],
  biz_travel: ["travel", "safar", "tikit", "ticket"],
};

const en: AssistantCopy = {
  open: "Questions? Ask here",
  openShort: "Ask",
  title: "Ask about Hiilsan",
  subtitle: "Answers from our website. A person is a message away.",
  close: "Close",
  hello: "Hello. Pick a question below or type your own. I answer from what our website says, and I can put you in touch with our team.",
  start: ["price", "fit", "payments", "start", "person"],
  help: ["price", "fit", "payments", "stock", "reports", "start"],
  placeholder: "Type a question",
  send: "Send",
  restart: "Start again",
  notFound: "I don't have an answer to that on our website. Our team can help: send it to us on WhatsApp and a person will reply.",
  hint: "Questions about the plans? Ask here.",
  hintClose: "Dismiss",
  you: "You",
  actions: {
    demo: "Book a demo",
    pricing: "See pricing",
    businesses: "Business types",
    features: "All features",
    faq: "More questions",
    trust: "How we look after your records",
    about: "About us",
    whatsapp: "WhatsApp us",
    email: "Email us",
  },
  waText: "Hello Hiilsan, I have a question:",
  small: {
    hi: "Hello. What would you like to know about Hiilsan?",
    thanks: "You're welcome. Is there anything else you'd like to know?",
    bye: "Thank you for visiting. If more questions come up, our team is on WhatsApp.",
    who: "I'm the question helper on this website. I answer from what our website says. For anything else, a person from our team answers on WhatsApp or by email.",
    help: "Here are some things you can ask about:",
    pick: "I'm not sure which one you mean. Is it one of these?",
    more: "Here is where you can go from there:",
  },
  plan: (n, d) => {
    const { fit, up, top } = fitFor(n, d);
    if (!fit) return [`Our largest plan, ${top.name}, covers up to ${top.seats} team members. For a team of ${n}, talk to us and we will work out the right setup with you.`];
    const line = (p: Plan) => `${money(p.monthly)} a month, or ${money(p.yearly)} a month paid yearly`;
    return [
      `For ${n} ${n === 1 ? "person" : "people"}, ${fit.name} fits: up to ${fit.seats} team members for ${line(fit)}.`,
      ...(up ? [`If you expect to grow past ${fit.seats}, ${up.name} covers up to ${up.seats} team members for ${line(up)}.`] : []),
      "Basic covers up to 2 branches, Premium up to 10, and Pro has no limit. Premium adds the AI assistant, the meeting room and SMS and WhatsApp messages; Pro adds recruitment.",
    ];
  },
  prices: (d) => ({
    a: [`The demo is free and needs no payment. After that there are ${d.plans.length} plans, paid monthly or yearly:`],
    list: bySeats(d).map((p) => `${p.name}: ${money(p.monthly)} a month, or ${money(p.yearly)} a month paid yearly. Up to ${p.seats} team members.`),
    after: [
      ...(d.yearly_saving > 0 ? [`Paying yearly saves up to ${d.yearly_saving}%.`] : []),
      "Basic has QR table ordering, order ahead, custom quotations and the loyalty card, for up to 2 branches. Premium adds the AI assistant, the meeting room and SMS and WhatsApp messages, for up to 10 branches. Pro adds recruitment and unlimited branches. Tell me how many people will sign in and I'll say which plan fits.",
    ],
  }),
  method: (name, listed) =>
    listed
      ? [`Yes. ${name} is one of the payment methods you can record in Hiilsan, and every payment lands in your branch total.`]
      : [
          `${name} is not on our list of built-in payment methods.`,
          "You can add your own payment methods in Hiilsan. Ask our team whether it works for the way you take payments.",
        ],
  topics: {
    price: {
      q: "How much does it cost?",
      a: [], // built from the synced prices, see prices()
      actions: ["pricing", "demo"],
      next: ["start", "fit", "ai"],
      keys: ["per user", "price per", "try it", "try before", "test it first", "yearly discount", "how much", "expensive", "cheap", "per month", "monthly", "pay for", "subscription", "fee", "fees", "free", "trial", "demo", "difference between", "which plan", "package"],
    },
    fit: {
      q: "Does it work for my business?",
      a: [
        "Hiilsan is set up for cafes and restaurants, shops and supermarkets, clothing stores, hotels, laundries, repair shops and travel agencies.",
        "When you sign up you choose your type of business, and Hiilsan shows the screens and tools that type needs. If your business is not on the list, ask us.",
      ],
      actions: ["businesses", "demo"],
      next: ["biz_restaurant", "biz_shop", "start"],
      keys: ["school", "schools", "clinic", "gym", "barber", "spa", "my business", "business type", "type of business", "work for", "suitable", "industry", "pharmacy", "salon", "bakery", "butcher", "wholesale", "kind of business"],
    },
    payments: {
      q: "Which payments can I take?",
      a: [
        "Cash, EVC Plus, eDahab, ZAAD, SAHAL, WAAFI, JEEB, MyCash, Premier Wallet, bank transfer and card, as well as methods you add yourself.",
        "You can also take part-payments, split a payment, or put it on Deyn for customers you trust. Every payment lands in your branch total.",
      ],
      actions: ["features"],
      next: ["deyn", "guest", "price"],
      keys: ["split the bill", "split a bill", "split bill", "payment", "payments", "pay with", "mobile money", "split", "part payment", "method", "methods", "accept money", "take money"],
    },
    start: {
      q: "How do I get started?",
      a: [
        "Book a demo and we call you to arrange a time. We show you Hiilsan with your own menu or products.",
        "Then we set up your account, branches, staff and receipts with you, and train your team on the till.",
      ],
      actions: ["demo", "whatsapp"],
      next: ["devices", "price", "support"],
      keys: ["see a demo", "book a demo", "want a demo", "a demo", "start", "begin", "sign up", "signup", "register", "set up", "install", "onboard", "get started", "book", "join", "open an account", "create account", "how long"],
    },
    offline: {
      q: "What if the internet goes down?",
      a: ["The till keeps taking sales. They are saved on the device and sent to your account as soon as the connection is back."],
      next: ["devices", "data"],
      keys: ["power goes", "power is off", "no power", "electricity", "no wifi", "no internet", "internet", "offline", "connection", "network", "wifi", "no signal", "power cut", "goes down", "without internet"],
    },
    devices: {
      q: "What do I need to use it?",
      a: [
        "A phone, tablet or computer with a browser and an internet connection.",
        "A receipt printer and a barcode scanner are optional. The phone camera can scan barcodes too.",
      ],
      next: ["offline", "receipts", "start"],
      keys: ["barcode scanner", "use my phone", "on my phone", "old printer", "buy hardware", "need", "device", "computer", "tablet", "laptop", "scanner", "hardware", "equipment", "android", "iphone", "windows", "browser", "machine"],
    },
    language: {
      q: "Can my staff use it in Somali?",
      a: ["Yes. Every person can choose English or Somali, and switch at any time."],
      next: ["staff", "start"],
      keys: ["somali", "english", "language", "translate", "arabic", "in somali", "use somali", "use it in somali", "speak somali"],
    },
    data: {
      q: "Who can see my business data?",
      a: ["Each business's data is kept separate from every other business, and your staff see only what their role allows."],
      actions: ["trust"],
      next: ["staff", "offline"],
      keys: ["data", "secure", "security", "safe", "privacy", "private", "who can see", "hack", "backup", "my records"],
    },
    qr: {
      q: "Can customers order from the table?",
      a: [
        "Yes. Every table has its own QR code. Customers scan it, choose from your menu and send the order. It arrives in your live orders, and goes to the kitchen when you accept it.",
      ],
      actions: ["features"],
      next: ["guest", "delivery", "biz_restaurant"],
      keys: ["table", "menu", "scan", "order from the table", "self order", "self-order", "digital menu"],
    },
    guest: {
      q: "What do guests see on their phone?",
      a: [
        "Guests don't need to install anything. They scan the QR code, order from your menu in Somali or English, and can pay at the table with EVC Plus, ZAAD, SAHAL, WAAFI or eDahab.",
        "While they wait they can play a short quiz or spin a lucky wheel for a prize you set. They can call the waiter with one tap and rate the visit, and a low rating reaches you while they are still there.",
      ],
      actions: ["features"],
      next: ["qr", "delivery", "customers"],
      keys: ["guest", "guests", "download", "install an app", "game", "games", "quiz", "lucky wheel", "spin", "prize", "pay at the table", "call the waiter", "rating", "rate", "review"],
    },
    delivery: {
      q: "Can I do delivery and order ahead?",
      a: [
        "Yes. Put your branch link on the door, on Instagram or in WhatsApp. Customers order on the way and tap \"I'm here\" when they arrive.",
        "For delivery, customers see the fee before they order and can watch the driver come to them on a map. You see every driver on one map.",
      ],
      actions: ["features"],
      next: ["qr", "guest", "payments"],
      keys: ["delivery", "deliver", "driver", "drivers", "takeaway", "take away", "pickup", "pick up", "order ahead", "online order", "online", "instagram", "map", "shop page"],
    },
    deyn: {
      q: "Can I keep track of Deyn?",
      a: [
        "Yes. Every customer's Deyn has a limit, a due date and the full history of what they took and paid back, with a trust score before you lend again.",
        "You can print or send statements and switch on Deyn reminders.",
      ],
      actions: ["features"],
      next: ["customers", "payments", "ai"],
      keys: ["give credit", "on credit", "owe", "owes", "owed", "debt", "debts", "loan", "on account", "pay later", "reminder", "balance", "statement", "limit", "trust score"],
    },
    ai: {
      q: "What does the AI assistant do?",
      a: [
        "Inside the app you can ask it how the business is doing this week or this month, who owes you, or to take an order. It also runs daily automations, like low-stock alerts and Deyn reminders.",
        "It sees only your business, and it asks before it changes anything. It comes with the Premium and Pro plans.",
      ],
      next: ["reports", "deyn", "price"],
      keys: ["chat", "automation", "automations", "artificial intelligence", "how is my business", "bot", "smart"],
    },
    stock: {
      q: "Can I track stock?",
      a: [
        "Yes. Stock goes down with every sale, and low items and close expiry dates show up early.",
        "You can record purchases from suppliers, track batches and expiry dates, and print barcode labels for your own products.",
      ],
      actions: ["features"],
      next: ["biz_shop", "invoices", "reports"],
      keys: ["stock", "inventory", "items", "products", "product", "expiry", "expire", "expired", "supplier", "suppliers", "purchase", "purchases", "barcode", "label", "labels", "warehouse", "store room", "out of stock", "low stock"],
    },
    invoices: {
      q: "Can I make invoices and quotations?",
      a: [
        "Yes. You can make quotations and invoices for larger customers, and turn a quotation into an invoice in one tap with the same items and prices.",
        "You can take returns, and keep an unpaid balance on Deyn.",
      ],
      actions: ["features"],
      next: ["receipts", "deyn", "stock"],
      keys: ["invoice", "invoices", "quotation", "quotations", "quote", "quotes", "proforma", "estimate", "return", "returns", "refund", "refunds", "wholesale customer"],
    },
    receipts: {
      q: "Can I print receipts?",
      a: [
        "Yes. Hiilsan prints on 80 mm and 58 mm receipt printers, and every receipt has a QR code for a digital copy.",
        "Bills are itemised and show VAT, and you can send a receipt to the customer's phone instead of printing it.",
      ],
      next: ["devices", "invoices", "reports"],
      keys: ["send receipt", "receipts on whatsapp", "receipt", "receipts", "print", "printer", "printing", "thermal", "80mm", "58mm", "bill", "bills"],
    },
    branches: {
      q: "Can I run more than one branch?",
      a: [
        "Yes. Each branch has its own staff, stock and sales, and you can see one branch or all of them together.",
        "You switch between branches from one account. Basic covers up to 2 branches, Premium up to 10, and Pro as many as you need.",
      ],
      next: ["reports", "staff", "price"],
      keys: ["two shops", "three shops", "2 shops", "3 shops", "many shops", "more shops", "branch", "branches", "location", "locations", "outlet", "outlets", "several shops", "more than one", "second shop", "multiple"],
    },
    staff: {
      q: "How does it work for my staff?",
      a: [
        "Each person signs in with their own account, chooses English or Somali, and sees only what their role allows.",
        "Cashiers check the drawer against the last shift's count when they start, and Hiilsan also covers payroll and attendance for your team.",
      ],
      next: ["branches", "data", "price"],
      keys: ["same time", "how many people can", "two people", "staff see", "can staff", "how many users", "staff", "employee", "employees", "worker", "workers", "cashier", "cashiers", "waiter", "waiters", "role", "roles", "permission", "permissions", "shift", "shifts", "drawer", "payroll", "salary", "salaries", "attendance", "team members", "user accounts", "users"],
    },
    reports: {
      q: "What reports do I get?",
      a: [
        "The owner dashboard shows each branch's sales, orders, average bill and profit for today, and you can check it from anywhere.",
        "You also see sales over 30 days or 12 months, how many customers come back, and dine-in, delivery and takeaway compared, with a short note on what the numbers mean. Accounts and VAT are included.",
      ],
      actions: ["features"],
      next: ["ai", "branches", "customers"],
      keys: ["see sales", "see my sales", "check my sales", "report", "reports", "dashboard", "profit", "profits", "analytics", "numbers", "accounts", "accounting", "vat", "tax", "taxes", "insights", "sales today", "from home", "expenses", "finance", "trend"],
    },
    customers: {
      q: "Can I manage customers and loyalty?",
      a: [
        "Yes. You can see who is active, what they spend and which regulars have stopped coming, and send SMS or WhatsApp messages to customers who agreed to receive them.",
        "The loyalty card gives points on every paid visit, with Bronze, Silver, Gold and Platinum levels and a reward you choose. It stays on the customer's phone.",
      ],
      actions: ["features"],
      next: ["deyn", "guest", "reports"],
      keys: ["customer", "customers", "crm", "loyalty", "points", "reward", "rewards", "sms", "message", "messages", "marketing", "birthday", "birthdays", "regulars", "follow up", "promotion"],
    },
    support: {
      q: "Will you help me set up?",
      a: [
        "Yes. We set up every new business with the owner, train your team on the till, and stay a phone call or a WhatsApp message away after you go live.",
        "On Pro we also help you set up and move your existing data.",
      ],
      actions: ["demo", "whatsapp"],
      next: ["start", "price", "person"],
      keys: ["user manual", "old system", "move from", "learn", "hard to", "easy to use", "difficult", "manual", "another system", "other system", "switch from", "training", "train", "teach", "train my staff", "train our staff", "train the team", "train my team", "support", "setup help", "migrate", "migration", "move my data", "import", "excel", "spreadsheet", "existing data", "after sales"],
    },
    about: {
      q: "Who is behind Hiilsan?",
      a: [
        "Hiilsan is built by a small team led by its founder, Shuceyb Ali Abdinor. Hiil means support in Somali.",
        "It started at the counter of cafes and restaurants, where sales, payments and Deyn were kept in notebooks, phones and memory.",
      ],
      actions: ["about"],
      next: ["start", "person"],
      keys: ["who made", "who built", "who are you guys", "company", "founder", "behind hiilsan", "about hiilsan", "meaning", "what does hiilsan mean", "hiil"],
    },
    biz_restaurant: {
      q: "What do I get for a cafe or restaurant?",
      a: ["The waiter takes the order and the kitchen marks it ready. When a guest asks for the bill, the cashier finds their table in Live Orders and checks what is still unpaid."],
      list: [
        "Tables and rooms, with seats and who is sitting where",
        "A waiter app that sends orders straight to the counter",
        "A kitchen screen: accept a ticket, start cooking, mark it ready",
        "QR code ordering from the table, and order ahead",
        "Meal times, including suhoor and iftar in Ramadan",
      ],
      actions: ["businesses", "demo"],
      next: ["qr", "guest", "price"],
      keys: ["kitchen order", "kitchen orders", "kitchen ticket", "restaurants", "cafes", "coffee", "coffee shop", "kitchen", "waiter app", "food", "hotel restaurant", "fast food"],
    },
    biz_shop: {
      q: "What do I get for a shop or supermarket?",
      a: ["A till built for scanning, so a long queue moves quickly and stock stays right."],
      list: [
        "A scan-first till with a barcode scanner or the phone camera",
        "Barcode labels you can print for your own products",
        "Batches and expiry dates, with early warnings",
        "Purchases from suppliers",
        "Quotations and invoices for larger customers",
      ],
      actions: ["businesses", "demo"],
      next: ["stock", "invoices", "price"],
      keys: ["shop", "shops", "supermarkets", "grocery", "minimarket", "mini market", "retail", "store", "stores", "electronics shop", "hardware shop"],
    },
    biz_clothing: {
      q: "What do I get for a clothing store?",
      a: ["Every item can come in sizes and colours, and you know how many of each you have."],
      list: ["Sizes and colours on every item", "Stock for each size and colour", "A till that filters by size and colour", "Returns, refunds and store credit"],
      actions: ["businesses", "demo"],
      next: ["stock", "customers", "price"],
      keys: ["clothing", "clothes", "boutique", "fashion", "shoes", "sizes", "size", "colours", "colors", "dress", "dresses", "dhar"],
    },
    biz_hotel: {
      q: "What do I get for a hotel?",
      a: ["Rooms, guests and their bills in the same system as your restaurant and shop."],
      list: ["Reservations and rooms", "Guest folios that collect every charge", "Housekeeping status for each room"],
      actions: ["businesses", "demo"],
      next: ["biz_restaurant", "branches", "price"],
      keys: ["book rooms", "book a room", "hotels", "rooms", "room", "reservation", "reservations", "booking", "bookings", "housekeeping", "guest house", "lodge", "folio"],
    },
    biz_laundry: {
      q: "What do I get for a laundry?",
      a: ["Every bag gets a ticket at the counter and a place on the board until it is collected."],
      list: ["Intake with a ticket for each order", "A board from received to ready to collected", "Payment when the customer collects"],
      actions: ["businesses", "demo"],
      next: ["customers", "price"],
      keys: ["laundries", "dry cleaning", "dry cleaner", "washing", "ironing", "bag", "bags"],
    },
    biz_repair: {
      q: "What do I get for a repair shop?",
      a: ["Each repair is a job with the customer's device, the fault and the price."],
      list: ["Repair jobs with the device and the fault", "A board from received to ready", "Warranty on finished repairs"],
      actions: ["businesses", "demo"],
      next: ["customers", "price"],
      keys: ["repairs", "phone repair", "fix phones", "electronics repair", "technician", "warranty", "fault", "device repair"],
    },
    biz_travel: {
      q: "What do I get for a travel agency?",
      a: ["Ticket sales, airline partners and cargo, with the money each partner is owed."],
      list: ["Seat sales with airline partners", "A cargo and baggage desk", "Agency documents and deposits"],
      actions: ["businesses", "demo"],
      next: ["reports", "price"],
      keys: ["travel agency", "agency", "airline", "airlines", "flights", "flight", "tickets", "cargo", "baggage", "visa agency"],
    },
    cancel: {
      q: "Can I cancel anytime?",
      a: [
        "Yes. You can stop using Hiilsan and close your account at any time.",
        "After an account closes we keep the records for up to 90 days, so you can still ask for a copy.",
      ],
      actions: ["demo"],
      next: ["export", "refund", "latepay"],
      keys: ["stop after", "dont like it", "do not like it", "after one month", "cancel", "cancellation", "contract", "stop using", "close my account", "commitment", "locked in", "quit"],
    },
    latepay: {
      q: "What if I pay late?",
      a: [
        "We remind you first. If the plan stays unpaid, we may pause your account until it is paid.",
      ],
      actions: ["whatsapp"],
      next: ["paysub", "cancel", "price"],
      keys: ["stop paying", "pay late", "late payment", "dont pay", "do not pay", "cant pay", "miss a payment", "forget to pay", "unpaid plan", "account paused"],
    },
    changeplan: {
      q: "Can I change my plan later?",
      a: [
        "Yes. Tell our team which plan you want and we change it for you. You can start small and move up as your team grows.",
      ],
      actions: ["pricing", "whatsapp"],
      next: ["price", "paysub", "cancel"],
      keys: ["change my plan", "change plan", "change the plan", "switch plan", "upgrade", "downgrade", "move to pro", "move to premium"],
    },
    paysub: {
      q: "How do I pay for Hiilsan?",
      a: [
        "You pay for your plan monthly or yearly. Our team will tell you the ways to pay when we set up your account.",
      ],
      actions: ["whatsapp", "pricing"],
      ask: true,
      next: ["price", "latepay", "refund"],
      keys: ["pay for hiilsan", "for hiilsan", "for the subscription", "pay the subscription", "pay my subscription", "pay for the plan", "pay the plan", "pay for my plan", "pay you"],
    },
    refund: {
      q: "Can I get a refund on my plan?",
      a: [
        "Our website doesn't cover refunds for plan payments, so please ask our team before you pay.",
        "If you meant your own customers, you can record returns and refunds in Hiilsan.",
      ],
      actions: ["whatsapp"],
      ask: true,
      next: ["cancel", "invoices", "price"],
      keys: ["give refund", "get a refund", "a refund", "refund policy", "money back", "refund on my plan", "refund my"],
    },
    setupfee: {
      q: "Is there a setup fee?",
      a: [
        "Our website lists only the plan prices. Ask our team and they will confirm the full cost for your business before you start.",
      ],
      actions: ["whatsapp", "pricing"],
      ask: true,
      next: ["price", "support", "paysub"],
      keys: ["setup fee", "set up fee", "setup cost", "installation fee", "hidden fee", "hidden cost", "extra cost", "extra fee", "one time fee"],
    },
    export: {
      q: "Can I take my data with me?",
      a: [
        "Yes. You can export your records while your account is open.",
        "If you close it, you can ask us for an export. We keep the records for up to 90 days after closing.",
      ],
      actions: ["whatsapp"],
      next: ["data", "cancel", "support"],
      keys: ["export", "export my", "take my data", "my data if", "if i leave", "download my data", "copy of my data", "customer list", "take my records", "own my data", "who owns"],
    },
    login: {
      q: "I forgot my password",
      a: [
        "Open www.hiilsans.com/forgot-password and enter the email on your account. We send you a link to set a new password.",
        "Cashiers and other staff can ask the owner or manager to help. If you still can't get in, message our team.",
      ],
      actions: ["whatsapp"],
      next: ["person", "lostphone"],
      keys: ["forgot the pin", "forgot my pin", "the pin", "password", "forgot", "forgotten", "login", "log in", "cant sign in", "cannot sign in", "locked out", "reset my password", "pin code"],
    },
    lostphone: {
      q: "What if my phone is lost?",
      a: [
        "Your sales and records are in your account, so sign in on another device and carry on. Sales made offline and not sent yet stay on the lost phone.",
        "The owner can sign the lost device out in the security settings, or ask our team to do it.",
      ],
      actions: ["whatsapp"],
      next: ["login", "data", "offline"],
      keys: ["lost", "stolen", "lost phone", "phone breaks", "phone broke", "broken phone", "new phone", "lose my phone"],
    },
    app: {
      q: "Is there an app to download?",
      a: [
        "You don't need an app store. Hiilsan opens in the browser on a phone, tablet or computer, and you can add it to your home screen so it opens like an app.",
      ],
      actions: ["demo"],
      next: ["devices", "offline", "start"],
      keys: ["download it", "where can i download", "play store", "app store", "an app", "mobile app", "download the app", "download hiilsan", "home screen", "apk", "install hiilsan"],
    },
    area: {
      q: "Where do you work?",
      a: [
        "Hiilsan runs in the browser, so you can use it wherever you have internet.",
        "Our website doesn't list an office address. Tell our team your city and they will explain how setup works there.",
      ],
      actions: ["whatsapp"],
      ask: true,
      next: ["start", "support", "about"],
      keys: ["can you come", "come to my", "office", "address", "located", "location of your", "where are you", "outside somalia", "country", "countries", "city", "mogadishu", "hargeisa", "garowe", "bosaso", "kismayo", "kismaayo", "baidoa", "galkayo", "berbera", "burao", "borama", "djibouti", "ethiopia", "nairobi", "kenya", "somaliland", "puntland", "visit you"],
    },
    why: {
      q: "Why should I choose Hiilsan?",
      a: [
        "It is made for the way businesses here work: Deyn, EVC Plus, ZAAD, eDahab and SAHAL are built in, and every person can use it in Somali or English.",
        "The till keeps selling when the internet goes down, sales and stock and Deyn stay in one place instead of notebooks and Excel, and we set it up with you.",
      ],
      actions: ["demo", "features"],
      next: ["price", "fit", "start"],
      keys: ["why should", "why hiilsan", "why choose", "different from", "better than", "compared to", "instead of", "what makes", "why do i need", "notebook", "benefit", "benefits", "advantage", "worth it"],
    },
    clients: {
      q: "Who uses Hiilsan?",
      a: [
        "We don't list our clients on the website.",
        "The best way to judge it is a free demo, where we show you Hiilsan with your own menu or products.",
      ],
      actions: ["demo", "whatsapp"],
      next: ["why", "about", "start"],
      keys: ["who uses", "who is using", "your clients", "your customers", "how many businesses", "how many clients", "references", "testimonial", "testimonials", "businesses use"],
    },
    currency: {
      q: "Which currency does it use?",
      a: [
        "Your account runs in US dollars or Somali shillings. You choose one when we set it up.",
        "If you take both at the same till, ask our team how to set it up for your shop.",
      ],
      actions: ["whatsapp"],
      next: ["payments", "price", "start"],
      keys: ["currency", "currencies", "shilling", "shillings", "dollars", "sos", "exchange rate", "birr"],
    },
    discount: {
      q: "Can I give discounts?",
      a: [
        "Yes. You can take money off one item or the whole sale at the till.",
        "Owners and managers can give any discount. Other staff have a limit that you set.",
      ],
      actions: ["demo"],
      next: ["staff", "customers", "control"],
      keys: ["off", "10 off", "discount", "discounts", "price off", "percent off", "special price", "special offer"],
    },
    control: {
      q: "How do I stop theft at the till?",
      a: [
        "Every person signs in with their own account and does only what their role allows, so you can see who made each sale.",
        "The drawer is counted at each shift, staff discounts have a limit, and changes are recorded with the name and time.",
      ],
      actions: ["demo"],
      next: ["staff", "reports", "discount"],
      keys: ["is honest", "honest cashier", "honest", "cancel an order", "cancel a sale", "void a sale", "steal", "stealing", "theft", "thief", "cheat", "cheating", "fraud", "stop staff", "delete a sale", "delete sales", "missing money", "money missing", "trust my staff", "audit"],
    },
    person: {
      q: "Talk to a person",
      a: ["Our team is on WhatsApp and email. Send us your question or a voice note and a person will reply."],
      actions: ["whatsapp", "email"],
      next: ["start", "price"],
      keys: ["person", "human", "someone", "real person", "contact", "talk to", "speak to", "call you", "call me", "your number", "agent", "sales team", "phone call"],
    },
  },
};

const so: AssistantCopy = {
  open: "Su'aal ma qabtaa? Halkan weydii",
  openShort: "Weydii",
  title: "Wax ka weydii Hiilsan",
  subtitle: "Jawaabaha waxay ka yimaadaan boggayaga. Qof ayaa diyaar kuu ah.",
  close: "Xir",
  hello: "Salaan. Hoos ka dooro su'aal ama adigu qor. Waxaan kaga jawaabaa waxa boggayagu sheegayo, waxaanan kugu xiri karaa kooxdayada.",
  start: ["price", "fit", "payments", "start", "person"],
  help: ["price", "fit", "payments", "stock", "reports", "start"],
  placeholder: "Qor su'aal",
  send: "Dir",
  restart: "Dib u bilow",
  notFound: "Jawaabtaas kuma hayo boggayaga. Kooxdayada ayaa ku caawin karta: WhatsApp nagu soo dir, qof ayaa kuu jawaabi doona.",
  hint: "Su'aal ma ka qabtaa qorshayaasha? Halkan weydii.",
  hintClose: "Iska dhaaf",
  you: "Adiga",
  actions: {
    demo: "Ballanso tijaabo",
    pricing: "Eeg qiimaha",
    businesses: "Noocyada ganacsiga",
    features: "Dhammaan adeegyada",
    faq: "Su'aalo kale",
    trust: "Sida aan u ilaalino diiwaannadaada",
    about: "Nagu saabsan",
    whatsapp: "WhatsApp noogu soo qor",
    email: "Email noo soo dir",
  },
  waText: "Salaan Hiilsan, su'aal ayaan qabaa:",
  small: {
    hi: "Salaan. Maxaad jeclaan lahayd inaad ka ogaato Hiilsan?",
    thanks: "Adaa mudan. Ma jiraa wax kale oo aad rabto inaad ogaato?",
    bye: "Waad ku mahadsan tahay booqashada. Haddii su'aalo kale kuu yimaadaan, kooxdayadu waxay joogaan WhatsApp.",
    who: "Waxaan ahay kaaliyaha su'aalaha ee boggan. Waxaan kaga jawaabaa waxa boggayagu sheegayo. Wixii kale, qof kooxdayada ka mid ah ayaa kaaga jawaabaya WhatsApp ama email.",
    help: "Waa kuwan waxyaabo aad weydiin karto:",
    pick: "Ma hubo midka aad u jeeddo. Ma mid kuwan ka mid ah baa?",
    more: "Waa kuwan meelaha aad halkaas uga gudbi karto:",
  },
  plan: (n, d) => {
    const { fit, up, top } = fitFor(n, d);
    if (!fit) return [`Qorshahayaga ugu weyn, ${top.name}, wuxuu qaadaa ilaa ${top.seats} xubnood. Koox ${n} qof ah, nala soo xiriir si aan kuula dejinno habka ku habboon.`];
    const line = (p: Plan) => `${money(p.monthly)} bishii, ama ${money(p.yearly)} bishii haddii sanadkii la bixiyo`;
    return [
      `${n} qof, ${fit.name} ayaa ku habboon: ilaa ${fit.seats} xubnood, ${line(fit)}.`,
      ...(up ? [`Haddii aad filayso inaad ka badato ${fit.seats}, ${up.name} wuxuu qaadaa ilaa ${up.seats} xubnood, ${line(up)}.`] : []),
      "Basic wuxuu qaadaa ilaa 2 laamood, Premium ilaa 10, Pro-na xad ma leh. Premium wuxuu ku daraa kaaliyaha AI, qolka shirarka iyo fariimaha SMS iyo WhatsApp; Pro wuxuu ku daraa shaqaalaysiinta.",
    ];
  },
  prices: (d) => ({
    a: [`Bandhiggu waa bilaash, lacagna looma baahna. Kadib waxaa jira ${d.plans.length} qorshe, oo bil kasta ama sanadkii la bixin karo:`],
    list: bySeats(d).map((p) => `${p.name}: ${money(p.monthly)} bishii, ama ${money(p.yearly)} bishii haddii sanadkii la bixiyo. Ilaa ${p.seats} xubnood.`),
    after: [
      ...(d.yearly_saving > 0 ? [`Sanadkii oo la bixiyo wuxuu badbaadiyaa ilaa ${d.yearly_saving}%.`] : []),
      "Basic wuxuu leeyahay dalbashada miiska QR, hore u dalbo, qiimeyn gaar ah iyo kaarka daacadnimada, ilaa 2 laamood. Premium wuxuu ku daraa kaaliyaha AI, qolka shirarka iyo fariimaha SMS iyo WhatsApp, ilaa 10 laamood. Pro wuxuu ku daraa shaqaalaysiinta iyo laamo aan xad lahayn. Ii sheeg inta qof ee galaysa, waxaan kuu sheegayaa qorshaha ku habboon.",
    ],
  }),
  method: (name, listed) =>
    listed
      ? [`Haa. ${name} waa mid ka mid ah hababka lacag-bixinta ee aad ku diiwaangelin karto Hiilsan, lacag kastana waxay gashaa wadarta laantaada.`]
      : [`${name} kuma jiro liiskayaga hababka lacag-bixinta ee diyaarsan.`, "Hiilsan waxaad ku dari kartaa habab lacag-bixin oo adiga kuu gaar ah. Kooxdayada weydii inuu u shaqaynayo sida aad lacagta u qaadato."],
  topics: {
    price: {
      q: "Imisa ayuu ku kacayaa?",
      a: [], // built from the synced prices, see prices()
      actions: ["pricing", "demo"],
      next: ["start", "fit", "ai"],
      keys: ["tijaabin", "tijaabin karaa", "imisa", "qaali", "jaban", "bishii", "bil", "bilaash", "tijaabo", "bixin", "qorshe", "qorshaha", "farqiga"],
    },
    fit: {
      q: "Ma ku habboon yahay ganacsigayga?",
      a: [
        "Hiilsan waxaa loo diyaariyay maqaayadaha iyo kafeeyada, dukaamada iyo suuqyada waaweyn, dharka, hoteelada, dhar-dhaqidda, dayactirka iyo safarka.",
        "Markaad is diiwaangeliso waxaad doorataa nooca ganacsigaaga, Hiilsan-na wuxuu ku tusaa shaashadaha iyo qalabka uu u baahan yahay. Haddii ganacsigaagu liiska ku jirin, na weydii.",
      ],
      actions: ["businesses", "demo"],
      next: ["biz_restaurant", "biz_shop", "start"],
      keys: ["ganacsigayga", "nooca", "habboon", "farmashiye", "farmasi", "timo jare", "rooti", "hilib"],
    },
    payments: {
      q: "Lacag-bixinnadee ayaan qaadan karaa?",
      a: [
        "Caddaan, EVC Plus, eDahab, ZAAD, SAHAL, WAAFI, JEEB, MyCash, Premier Wallet, xawilaad bangi iyo kaar, iyo habab aad adigu ku darto.",
        "Waxaad sidoo kale qaadan kartaa qayb lacag ah, kala qaybin kartaa lacagta, ama deyn ku qori kartaa macaamiisha aad aaminto. Lacag kasta waxay gashaa wadarta laantaada.",
      ],
      actions: ["features"],
      next: ["deyn", "guest", "price"],
      keys: ["lacag bixin", "bixin", "kala qaybin", "hab", "habab", "lacag qaadasho"],
    },
    start: {
      q: "Sideen ku bilaabaa?",
      a: [
        "Ballanso tijaabo, waanan ku soo wacaynaa si aan waqti u qabanno. Waxaan ku tusinaa Hiilsan oo leh liiskaaga cuntada ama alaabtaada.",
        "Kadib waxaan kula dejinaynaa akoonkaaga, laamaha, shaqaalaha iyo rasiidyada, waxaanan tababarnaa kooxdaada.",
      ],
      actions: ["demo", "whatsapp"],
      next: ["devices", "price", "support"],
      keys: ["bilaab", "bilow", "is diiwaangeli", "diiwaangelin", "dejin", "ballanso", "sideen", "akoon fur", "ku biir"],
    },
    offline: {
      q: "Maxaa dhaca marka internetku go'o?",
      a: ["Khasnaddu iibka way sii qaadataa. Waxaa lagu kaydiyaa qalabka, waxaana loo diraa akoonkaaga isla marka xiriirku soo laabto."],
      next: ["devices", "data"],
      keys: ["internet", "go'o", "goo", "xiriir", "shabakad", "wifi", "koronto", "internet la'aan"],
    },
    devices: {
      q: "Maxaan u baahanahay?",
      a: [
        "Telefoon, tablet ama kombiyuutar leh browser iyo internet.",
        "Daabacaha rasiidka iyo sawiraha barkoodhku waa ikhtiyaari. Kamarada telefoonka ayaa barkoodh sawiri karta.",
      ],
      next: ["offline", "receipts", "start"],
      keys: ["taleefankayga", "telefoonkayga", "taleefan", "telefoon", "u baahan", "qalab", "kombiyuutar", "tablet", "sawire", "mashiin"],
    },
    language: {
      q: "Shaqaalahaygu ma ku isticmaali karaan af Soomaali?",
      a: ["Haa. Qof walba wuxuu dooran karaa af Ingiriis ama af Soomaali, wuxuuna beddeli karaa waqti kasta."],
      next: ["staff", "start"],
      keys: ["soomaali", "ingiriis", "luqad", "af soomaali", "carabi"],
    },
    data: {
      q: "Yaa arki kara xogta ganacsigayga?",
      a: ["Xogta ganacsi kasta waa ka gooni ganacsiyada kale, shaqaalahuna waxay arkaan kaliya waxa doorkoodu u oggol yahay."],
      actions: ["trust"],
      next: ["staff", "offline"],
      keys: ["xog", "xogta", "ammaan", "sir", "arki kara", "badbaado"],
    },
    qr: {
      q: "Macaamiishu ma ka dalban karaan miiska?",
      a: [
        "Haa. Miis kasta wuxuu leeyahay koodh QR ah. Macmiilku wuu sawiraa, wuxuu ka doortaa liiska cuntada, dalabkuna wuxuu gaaraa dalabyada tooska ah, jikadana wuu u gudbaa markaad aqbasho.",
      ],
      actions: ["features"],
      next: ["guest", "delivery", "biz_restaurant"],
      keys: ["miis", "miiska", "menu", "liiska cuntada", "sawir", "koodh"],
    },
    guest: {
      q: "Maxay martidu ku arkaan telefoonkooda?",
      a: [
        "Martidu waxba ma rakibaan. Waxay sawiraan koodhka QR, waxay ka dalbadaan liiskaaga af Soomaali ama Ingiriis, waxayna miiska ka bixin karaan EVC Plus, ZAAD, SAHAL, WAAFI ama eDahab.",
        "Inta ay sugayaan waxay ciyaari karaan su'aalo gaaban ama giraangiraha nasiibka si ay u helaan abaalmarin aad adigu dejiso. Hal taabasho ayay ugu yeeri karaan kabaqaadaha, waxayna qiimeyn karaan booqashada.",
      ],
      actions: ["features"],
      next: ["qr", "delivery", "customers"],
      keys: ["marti", "martida", "rakib", "ciyaar", "giraangir", "abaalmarin", "qiimeyn", "kabaqaade"],
    },
    delivery: {
      q: "Ma sameyn karaa gaarsiin iyo dalab hore?",
      a: [
        "Haa. Link-ga laantaada dhig albaabka, Instagram ama WhatsApp. Macaamiishu way dalbadaan intay soo socdaan, waxayna taabtaan \"Waan imid\" markay yimaadaan.",
        "Gaarsiinta, macmiilku wuxuu arkaa qiimaha gaarsiinta intuusan dalban, wuxuuna khariidad ku daawan karaa darawalka. Adiguna dhammaan darawallada hal khariidad ayaad ku aragtaa.",
      ],
      actions: ["features"],
      next: ["qr", "guest", "payments"],
      keys: ["gaarsiin", "keenis", "darawal", "darawalka", "qaadasho", "dalab hore", "khariidad", "online"],
    },
    deyn: {
      q: "Deynta ma la socon karaa?",
      a: [
        "Haa. Deynta macmiil kasta waxay leedahay xad, taariikh lagu bixinayo iyo taariikhda buuxda ee wixii uu qaatay iyo wixii uu bixiyay, iyo dhibcaha kalsoonida intaadan mar kale amaahin.",
        "Waxaad daabici kartaa ama diri kartaa warbixinta xisaabta, waxaadna shidi kartaa xusuusinta Deynta.",
      ],
      actions: ["features"],
      next: ["customers", "payments", "ai"],
      keys: ["kugu leh", "amaah", "xusuusin", "haraag", "xad", "kalsooni"],
    },
    ai: {
      q: "Kaaliyaha AI muxuu qabtaa?",
      a: [
        "Gudaha app-ka waxaad weydiin kartaa sida ganacsigu u socdo toddobaadkan ama bishan, cidda deynta kugu leh, ama inuu dalab qaado. Wuxuu kaloo socodsiiyaa hawlo maalinle ah, sida digniinta alaab yaraatay iyo xusuusinta Deynta.",
        "Wuxuu arkaa ganacsigaaga oo keliya, wax uu beddelo kahor wuu ku weydiiyaa. Wuxuu la socdaa qorshayaasha Premium iyo Pro.",
      ],
      next: ["reports", "deyn", "price"],
      keys: ["weydii", "hawlo", "otomaatig"],
    },
    stock: {
      q: "Alaabta ma la socon karaa?",
      a: [
        "Haa. Alaabtu way yaraataa iib kasta, alaabta yaraatay iyo kuwa dhicitaankoodu dhow yahayna goor hore ayay muuqdaan.",
        "Waxaad diiwaangelin kartaa iibsiga alaab-qeybiyeyaasha, la socon kartaa dufcadaha iyo taariikhaha dhicitaanka, waxaadna daabici kartaa calaamadaha barkoodhka.",
      ],
      actions: ["features"],
      next: ["biz_shop", "invoices", "reports"],
      keys: ["alaab", "alaabta", "kayd", "bakhaar", "dhicid", "dhicitaan", "alaab qeybiye", "iibsi", "barkoodh"],
    },
    invoices: {
      q: "Ma sameyn karaa qaansheegyo iyo qiimo-sheegyo?",
      a: [
        "Haa. Waxaad u sameyn kartaa qiimo-sheegyo iyo qaansheegyo macaamiisha waaweyn, hal taabasho ayaadna qiimo-sheeg ugu beddeli kartaa qaansheeg.",
        "Waxaad qaadan kartaa alaab celin, haraagana deyn ayaad ku hayn kartaa.",
      ],
      actions: ["features"],
      next: ["receipts", "deyn", "stock"],
      keys: ["qaansheeg", "qaansheegyo", "qiimo sheeg", "celin", "alaab celin", "alaabta ma celin", "alaabta celin"],
    },
    receipts: {
      q: "Rasiidh ma daabici karaa?",
      a: [
        "Haa. Hiilsan wuxuu ku daabacaa daabacayaasha rasiidka 80 mm iyo 58 mm, rasiid kastana wuxuu leeyahay koodh QR ah oo nuqul dijitaal ah.",
        "Biilasha waa la faahfaahiyaa waxayna muujiyaan VAT, rasiidkana waxaad u diri kartaa telefoonka macmiilka.",
      ],
      next: ["devices", "invoices", "reports"],
      keys: ["rasiid", "rasiidh", "rasiidka", "daabac", "daabace", "daabacaha", "biil", "biilka"],
    },
    branches: {
      q: "Ma maamuli karaa laamo badan?",
      a: ["Haa. Laan kasta waxay leedahay shaqaale, alaab iyo iib u gaar ah, waxaadna arki kartaa hal laan ama dhammaantood.", "Hal akoon ayaad uga dhex beddeshaa laamaha. Basic wuxuu qaadaa ilaa 2 laamood, Premium ilaa 10, Pro-na inta aad u baahato."],
      next: ["reports", "staff", "price"],
      keys: ["laan", "laamo", "laamaha", "laan kale", "goobo", "dukaan labaad"],
    },
    staff: {
      q: "Sidee ugu shaqeeyaa shaqaalahayga?",
      a: [
        "Qof kasta wuxuu ku galaa akoonkiisa, wuxuu doortaa af Ingiriis ama af Soomaali, wuxuuna arkaa kaliya waxa doorkiisu u oggol yahay.",
        "Khasnajiyadu marka ay bilaabaan waxay khasnadda la barbar dhigaan tirinta shiftigii hore, Hiilsan-na wuxuu kaloo maareeyaa mushaharka iyo xaadiritaanka kooxdaada.",
      ],
      next: ["branches", "data", "price"],
      keys: ["imisa qof", "shaqaale", "shaqaalaha", "khasnaji", "kabaqaade", "door", "shift", "mushahar", "mushaharka", "xaadiri", "xaadiritaan", "xubnood"],
    },
    reports: {
      q: "Warbixinnadee ayaan helaa?",
      a: [
        "Shaxda milkiilaha waxay muujisaa iibka, dalabyada, celceliska biilka iyo faa'iidada laan kasta maanta, meel kasta waxaad ka eegi kartaa.",
        "Waxaad kaloo arkaysaa iibka 30 maalmood ama 12 bilood, inta macmiil ee soo noqota, iyo fadhiga, gaarsiinta iyo qaadashada oo la isu barbar dhigay, iyo qoraal gaaban oo sharxaya. Xisaabaadka iyo VAT way ku jiraan.",
      ],
      actions: ["features"],
      next: ["ai", "branches", "customers"],
      keys: ["warbixin", "warbixinta", "faa'iido", "faaiido", "xisaab", "xisaabaad", "cashuur", "kharash", "shaxda"],
    },
    customers: {
      q: "Macaamiisha iyo daacadnimada ma maamuli karaa?",
      a: [
        "Haa. Waxaad arkaysaa cidda firfircoon, waxay ku bixiyaan iyo macaamiisha joogtada ah ee joojiyay imaanshaha, waxaadna SMS ama WhatsApp u diri kartaa kuwa oggolaaday.",
        "Kaarka daacadnimadu wuxuu bixiyaa dhibco booqasho kasta oo la bixiyay, heerar Bronze, Silver, Gold iyo Platinum ah iyo abaalmarin aad doorato. Wuxuu ku jiraa telefoonka macmiilka.",
      ],
      actions: ["features"],
      next: ["deyn", "guest", "reports"],
      keys: ["macmiil", "macaamiil", "macaamiisha", "dhibco", "abaalmarin", "fariin", "fariimo", "dhalasho", "daacadnimo"],
    },
    support: {
      q: "Ma iga caawin doontaan dejinta?",
      a: [
        "Haa. Ganacsi kasta oo cusub waxaan la dejinnaa milkiilaha, waxaan tababarnaa kooxdaada, kadibna taleefan ama fariin WhatsApp ah ayaan kuu jirnaa.",
        "Pro-ga waxaan kaloo kaa caawinaynaa dejinta iyo u guurinta xogtaada hadda jirta.",
      ],
      actions: ["demo", "whatsapp"],
      next: ["start", "price", "person"],
      keys: ["tababar", "caawin", "taageero", "u guurin", "xogtayda", "excel"],
    },
    about: {
      q: "Yaa ka dambeeya Hiilsan?",
      a: [
        "Hiilsan waxaa dhisay koox yar oo uu hoggaamiyo aasaasaha, Shuceyb Ali Abdinor. Hiil macnaheedu waa taageero.",
        "Wuxuu ka bilaabmay khasnadda kafeeyada iyo maqaayadaha, halkaas oo iibka, lacagta iyo Deynta lagu hayn jiray buugaag, telefoonno iyo xusuus.",
      ],
      actions: ["about"],
      next: ["start", "person"],
      keys: ["yaa sameeyay", "shirkad", "aasaasaha", "aasaas", "macnaha", "hiil"],
    },
    biz_restaurant: {
      q: "Maxaan u helaa kafee ama maqaayad?",
      a: ["Kabaqaaduhu wuu qaataa dalabka, jikaduna waxay calaamadisaa inuu diyaar yahay. Marka martidu biilka weydiiyaan, khasnajigu wuxuu miiskooda ka helaa Live Orders."],
      list: [
        "Miisaska iyo qolalka, kuraasta iyo cidda fadhida",
        "App kabaqaade oo dalabka toos ugu dira khasnadda",
        "Shaashad jikada: aqbal, karis bilow, diyaar calaamadee",
        "Dalab QR ah oo miiska laga sameeyo, iyo dalab hore",
        "Waqtiyada cuntada, oo ay ku jiraan suxuurka iyo afurka Ramadaanka",
      ],
      actions: ["businesses", "demo"],
      next: ["qr", "guest", "price"],
      keys: ["maqaayadda", "kafeeyada", "shaah", "jikada", "cunto", "cuntada"],
    },
    biz_shop: {
      q: "Maxaan u helaa dukaan ama suuq weyn?",
      a: ["Khasnad loo dhisay sawirista, si safka dheer u dhaqso u socdo alaabtuna u saxnaato."],
      list: [
        "Khasnad sawirid-hore ah oo leh sawire barkoodh ama kamarada telefoonka",
        "Calaamado barkoodh oo aad u daabici karto alaabtaada",
        "Dufcado iyo taariikhaha dhicitaanka, digniin hore",
        "Iibsiga alaab-qeybiyeyaasha",
        "Qiimo-sheegyo iyo qaansheegyo macaamiisha waaweyn",
      ],
      actions: ["businesses", "demo"],
      next: ["stock", "invoices", "price"],
      keys: ["dukaan", "dukaamo", "dukaanka", "suuq weyn", "tafaariiq", "raashin"],
    },
    biz_clothing: {
      q: "Maxaan u helaa dukaan dhar?",
      a: ["Shay kasta wuxuu yeelan karaa cabbirro iyo midabbo, waxaadna ogaanaysaa inta mid kasta kaa haysato."],
      list: ["Cabbirro iyo midabbo shay kasta", "Alaab cabbir iyo midab kasta", "Khasnad ku kala shaandheysa cabbir iyo midab", "Celin, lacag celin iyo deyn dukaan"],
      actions: ["businesses", "demo"],
      next: ["stock", "customers", "price"],
      keys: ["dhar", "dharka", "kabo", "cabbir", "midab", "midabbo", "boutique"],
    },
    biz_hotel: {
      q: "Maxaan u helaa hoteel?",
      a: ["Qolalka, martida iyo biilashooda oo ku jira isla nidaamka maqaayaddaada iyo dukaankaaga."],
      list: ["Ballamo iyo qolal", "Xisaabta martida oo urursata kharash kasta", "Xaaladda nadaafadda qol kasta"],
      actions: ["businesses", "demo"],
      next: ["biz_restaurant", "branches", "price"],
      keys: ["hoteelada", "qol", "qolal", "qolka", "ballan", "ballamo", "nadaafad", "marti"],
    },
    biz_laundry: {
      q: "Maxaan u helaa dhar-dhaqid?",
      a: ["Bac kasta waxay khasnadda ka heshaa tikit iyo meel looxa ku taal ilaa laga qaado."],
      list: ["Qaabilaad tikit u leh dalab kasta", "Loox laga bilaabo la helay ilaa diyaar ilaa la qaaday", "Lacag-bixin marka macmiilku qaato"],
      actions: ["businesses", "demo"],
      next: ["customers", "price"],
      keys: ["dhar dhaqid", "dhaqid", "doobi", "feereyn", "kaawiyad"],
    },
    biz_repair: {
      q: "Maxaan u helaa goob dayactir?",
      a: ["Dayactir kasta waa shaqo leh qalabka macmiilka, cilladda iyo qiimaha."],
      list: ["Shaqooyin dayactir oo leh qalabka iyo cilladda", "Loox laga bilaabo la helay ilaa diyaar", "Dammaanad dayactirka la dhammeeyay"],
      actions: ["businesses", "demo"],
      next: ["customers", "price"],
      keys: ["dayactir", "hagaajin", "cillad", "dammaanad", "farsamo"],
    },
    biz_travel: {
      q: "Maxaan u helaa xafiis safar?",
      a: ["Iibka tikitada, la-hawlgalayaasha diyaaradaha iyo xamuulka, iyo lacagta la-hawlgale kasta lagu leeyahay."],
      list: ["Iibka kuraasta la-hawlgalayaasha diyaaradaha", "Miis xamuul iyo shandado", "Dukumentiyada xafiiska iyo deebaajiyada"],
      actions: ["businesses", "demo"],
      next: ["reports", "price"],
      keys: ["safar", "diyaarad", "diyaaradaha", "tikit", "tikitada", "xamuul", "shandad"],
    },
    cancel: {
      q: "Ma joojin karaa mar kasta?",
      a: [
        "Haa. Mar kasta waad joojin kartaa isticmaalka Hiilsan, akoonkaagana waad xiri kartaa.",
        "Marka akoonku xirmo, diiwaannada waxaan haynaa ilaa 90 maalmood, si aad nuqul noo weydiisan karto.",
      ],
      actions: ["demo"],
      next: ["export", "refund", "latepay"],
      keys: ["ma joojin karaa", "joojin", "joojiyo", "heshiis", "akoonka xir", "xiri karaa"],
    },
    latepay: {
      q: "Maxaa dhacaya haddii aan lacagta ka daaho?",
      a: [
        "Marka hore waan ku xusuusinaynaa. Haddii qorshuhu weli aan la bixin, akoonkaaga waan hakin karnaa ilaa laga bixiyo.",
      ],
      actions: ["whatsapp"],
      next: ["paysub", "cancel", "price"],
      keys: ["bixin waayo", "ka daaho", "dib u dhac", "bixin waayay"],
    },
    changeplan: {
      q: "Qorshaha ma beddeli karaa hadhow?",
      a: [
        "Haa. Kooxdayada u sheeg qorshaha aad rabto, waana kuu beddelaynaa.",
      ],
      actions: ["pricing", "whatsapp"],
      next: ["price", "paysub", "cancel"],
      keys: ["beddeli karaa qorshaha", "qorshaha beddel", "qorshaha ma beddeli", "beddelo qorshaha", "qorshe kale"],
    },
    paysub: {
      q: "Sideen u bixiyaa lacagta Hiilsan?",
      a: [
        "Qorshahaaga waxaad bixisaa bil kasta ama sanad kasta. Kooxdayada ayaa kuu sheegaysa siyaabaha lacagta lagu bixiyo marka akoonkaaga la dejinayo.",
      ],
      actions: ["whatsapp", "pricing"],
      ask: true,
      next: ["price", "latepay", "refund"],
      keys: ["lacagta bisha", "bisha", "lacagta hiilsan", "lacagta qorshaha"],
    },
    refund: {
      q: "Lacagta qorshaha ma la ii celin karaa?",
      a: [
        "Boggayagu kama hadlo celinta lacagta qorshaha, markaa fadlan kooxdayada weydii intaadan bixin.",
        "Haddii aad ula jeeddo macaamiishaada, Hiilsan waad ku diiwaangelin kartaa alaabta iyo lacagta la celiyo.",
      ],
      actions: ["whatsapp"],
      ask: true,
      next: ["cancel", "invoices", "price"],
      keys: ["lacag celin", "lacagta celin", "lacagtayda", "ii celin"],
    },
    setupfee: {
      q: "Dejinta lacag ma laga bixiyaa?",
      a: [
        "Boggayagu wuxuu sheegaa qiimaha qorshayaasha oo keliya. Kooxdayada weydii, waxayna kuu xaqiijinayaan kharashka oo dhan intaadan bilaabin.",
      ],
      actions: ["whatsapp", "pricing"],
      ask: true,
      next: ["price", "support", "paysub"],
      keys: ["kharashka dejinta", "lacagta dejinta", "dejinta lacag", "kharash dheeraad"],
    },
    export: {
      q: "Xogtayda ma qaadan karaa?",
      a: [
        "Haa. Inta akoonkaagu furan yahay, diiwaannadaada waad soo dejisan kartaa.",
        "Haddii aad xirto, nuqul ayaad na weydiisan kartaa. Diiwaannada waxaan haynaa ilaa 90 maalmood kadib xiritaanka.",
      ],
      actions: ["whatsapp"],
      next: ["data", "cancel", "support"],
      keys: ["xogtayda qaadan", "xogtayda ma qaadan", "xogta soo dejin", "nuqul"],
    },
    login: {
      q: "Furaha sirta ah ayaan ilaaway",
      a: [
        "Fur www.hiilsans.com/forgot-password oo geli email-ka akoonkaaga. Waxaan kuu soo diraynaa link aad ku samaysato fure cusub.",
        "Khasnajiyada iyo shaqaalaha kale waxay weydiin karaan milkiilaha ama maamulaha. Haddii aad weli geli weydo, kooxdayada fariin u dir.",
      ],
      actions: ["whatsapp"],
      next: ["person", "lostphone"],
      keys: ["furaha sirta", "furaha", "ilaaway", "gali waayay", "geli waayay", "password ka"],
    },
    lostphone: {
      q: "Telefoonkaygu haddii uu lumo?",
      a: [
        "Iibkaaga iyo diiwaannadaadu waxay ku jiraan akoonkaaga, markaa qalab kale ka gal oo sii wad. Iibka internet la'aanta la sameeyay ee aan weli la dirin wuxuu ku harayaa telefoonka lumay.",
        "Milkiiluhu qalabka lumay wuu ka saari karaa dejinta ammaanka, ama kooxdayada ayuu weydiin karaa.",
      ],
      actions: ["whatsapp"],
      next: ["login", "data", "offline"],
      keys: ["lumo", "lumay", "la xaday", "la xado", "jabay"],
    },
    app: {
      q: "App ma jiraa oo la soo dejiyo?",
      a: [
        "Uma baahnid app store. Hiilsan wuxuu ka furmaa browser-ka telefoonka, tablet-ka ama kombiyuutarka, shaashadda hore ayaadna ku dari kartaa si uu app oo kale ugu furmo.",
      ],
      actions: ["demo"],
      next: ["devices", "offline", "start"],
      keys: ["app ma", "app ka", "appka", "app leedihiin", "soo dejiyo app"],
    },
    area: {
      q: "Xaggee ka shaqaysaan?",
      a: [
        "Hiilsan wuxuu ku shaqeeyaa browser-ka, markaa meel kasta oo internet leh waad ka isticmaali kartaa.",
        "Boggayagu ma sheego cinwaan xafiis. Kooxdayada u sheeg magaaladaada, waxayna kuu sharxayaan sida dejinta halkaas looga sameeyo.",
      ],
      actions: ["whatsapp"],
      ask: true,
      next: ["start", "support", "about"],
      keys: ["iigu imanaya", "ii imanaya", "iigu imanaysaan", "xafiiskiinu", "xafiiskiina", "xaggee", "xagee", "joogtaan", "cinwaan", "magaalo", "magaalada", "muqdisho", "hargeysa", "garoowe", "boosaaso", "baydhabo", "gaalkacyo", "burco", "boorama", "jabuuti", "dibadda"],
    },
    why: {
      q: "Maxaan Hiilsan u doortaa?",
      a: [
        "Waxaa loo sameeyay sida ganacsiyada halkan u shaqeeyaan: Deynta, EVC Plus, ZAAD, eDahab iyo SAHAL way ku jiraan, qof kastana af Soomaali ama Ingiriis ayuu ku isticmaali karaa.",
        "Khasnaddu way sii iibisaa marka internetku go'o, iibka iyo alaabta iyo Deyntu hal meel ayay ku jiraan halkii ay ka ahaan lahaayeen buugaag iyo Excel, waana kula dejinaynaa.",
      ],
      actions: ["demo", "features"],
      next: ["price", "fit", "start"],
      keys: ["uga duwan", "duwan", "u doortaa", "ka duwan", "ka fiican", "faa'iidadiisu", "buug", "maxaan ugu baahanahay"],
    },
    clients: {
      q: "Yaa isticmaala Hiilsan?",
      a: [
        "Boggayaga kuma qorno macaamiishayada.",
        "Sida ugu fiican ee aad ku qiimayn karto waa tijaabo bilaash ah, oo aan ku tusno Hiilsan oo leh liiskaaga cuntada ama alaabtaada.",
      ],
      actions: ["demo", "whatsapp"],
      next: ["why", "about", "start"],
      keys: ["yaa isticmaala", "macaamiishiinna", "macaamiishiina", "ganacsiyo ayaa isticmaala"],
    },
    currency: {
      q: "Lacagtee ayuu ku shaqeeyaa?",
      a: [
        "Akoonkaagu wuxuu ku shaqeeyaa doolarka Mareykanka ama shilinka Soomaaliga. Mid ayaad doorataa marka la dejinayo.",
        "Haddii aad labadaba khasnad keliya ku qaadato, kooxdayada weydii sida dukaankaaga loogu dejiyo.",
      ],
      actions: ["whatsapp"],
      next: ["payments", "price", "start"],
      keys: ["laba lacag", "lacagtee", "shilin", "shilinka", "doolar", "doolarka", "sarifka"],
    },
    discount: {
      q: "Qiimo dhimis ma sameyn karaa?",
      a: [
        "Haa. Khasnadda waxaad qiimaha kaga dhimi kartaa hal shay ama iibka oo dhan.",
        "Milkiilaha iyo maamulaha xad ma leh. Shaqaalaha kale waxay leeyihiin xad aad adigu dejiso.",
      ],
      actions: ["demo"],
      next: ["staff", "customers", "control"],
      keys: ["qiimo dhimis", "sicir dhimis", "dhimis", "ka dhimi", "qiimo jaban"],
    },
    control: {
      q: "Sideen uga hortagaa xatooyada khasnadda?",
      a: [
        "Qof kasta wuxuu ku galaa akoonkiisa, wuxuuna sameeyaa oo keliya waxa doorkiisu u oggol yahay, markaa waad aragtaa cidda iib kasta samaysay.",
        "Khasnadda waa la tiriyaa shift kasta, dhimista shaqaaluhu xad ayay leedahay, isbeddelladana waxaa lala qoraa magaca iyo waqtiga.",
      ],
      actions: ["demo"],
      next: ["staff", "reports", "discount"],
      keys: ["xadi", "xadi karaan", "xatooyo", "xatooyada", "xadaan", "xado", "tuug", "tuugo", "khiyaano", "tirtiri karaa", "lacag maqan"],
    },
    person: {
      q: "La hadal qof",
      a: ["Kooxdayadu waxay joogaan WhatsApp iyo email. Su'aashaada ama fariin cod ah noo soo dir, qof ayaa kuu jawaabi doona."],
      actions: ["whatsapp", "email"],
      next: ["start", "price"],
      keys: ["qof", "la hadal", "xiriir", "lambar", "lambarka", "naga wac", "i wac"],
    },
  },
};

for (const c of [en, so]) for (const [id, words] of Object.entries(shared)) c.topics[id as TopicId].keys.push(...(words ?? []));

export const assistant: Record<Locale, AssistantCopy> = { en, so };
