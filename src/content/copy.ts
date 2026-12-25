// All website text. English is the source. Somali is a first draft for a
// native speaker to check before launch (the "so" object below).

export type Locale = "en" | "so";

// The app main address. www for now; moves to app.hiilsans.com with the app's own change (see notes).
export const APP_URL = "https://www.hiilsans.com";
export const SIGN_IN_URL = `${APP_URL}/login`;
export const DEMO_URL = `${APP_URL}/request-system`;
export const CONTACT_EMAIL = "info@hiilsans.com";
export const WHATSAPP_DISPLAY = "+252 61 950 1054";
export const WHATSAPP_URL = "https://wa.me/252619501054";

export function entryLinks(locale: Locale) {
  const base = locale === "so" ? "/so" : "";
  return process.env.NEXT_PUBLIC_ENTRY_PREVIEW === "1"
    ? { login: base + "/login/", demo: base + "/demo/" }
    : { login: SIGN_IN_URL, demo: process.env.NEXT_PUBLIC_DEMO_INBOX === "1" ? base + "/demo/" : DEMO_URL };
}

const en = {
  links: entryLinks("en"),
  meta: {
    title: "Hiilsan | Business management software for Somali businesses",
    description:
      "Manage sales, stock, purchases, customer credit and payroll in Hiilsan. Review expenses and track how each branch is doing.",
  },
  skip: "Skip to content",
  nav: {
    label: "Main",
    features: "Features",
    story: "How it works",
    businesses: "Businesses",
    pricing: "Pricing",
    about: "About",
    contact: "Contact",
    faq: "Questions",
    signIn: "Open the app",
    demo: "Book a demo",
    menu: "Menu",
    close: "Close menu",
  },
  hero: {
    eyebrow: "Built for Somali businesses",
    title: "Run your business from one place",
    lead: "With Hiilsan, you can track sales and stock, follow up on customer credit and manage payroll. See what each branch earns and spends.",
    view: "Explore Hiilsan",
    till: "Cashier’s till",
    dashboard: "Owner’s dashboard",
    works: "Takes",
    methods: ["Cash", "EVC Plus", "ZAAD", "eDahab", "SAHAL", "WAAFI"],
    more: "and more",
    cards: [
      { label: "New order", value: "Table 5, $2.63" },
      { label: "Paid by EVC Plus", value: "Order 0778" },
      { label: "Main Branch today", value: "$2,828.50" },
    ],
    primary: "Book a demo",
    secondary: "Follow a sale",
    note: "Records cash, EVC Plus, eDahab, ZAAD, SAHAL and more. Available in English and Somali.",
    shotAlt: "The Hiilsan owner dashboard: branch performance today, sales, orders paid, average bill and profit, sales by hour and the tables in use.",
    phoneAlt: "The waiter app on a phone, showing order 0042 for Table 4 sent to the counter.",
  },
  story: {
    eyebrow: "Follow one sale",
    title: "From Table 5 to the day’s takings",
    order: "Order #0778",
    status: ["New order", "Sent to kitchen", "Paid by EVC Plus", "In the branch total"],
    steps: [
      {
        role: "Waiter",
        title: "Two guests at Table 5",
        body: "The waiter opens Table 5, adds a shuwaarmo and a canjeero, then checks the order. With 5% VAT selected, the waiter sends it to the kitchen.",
      },
      {
        role: "Cashier",
title: "The guests are ready to pay",
body: "The cashier opens the bill for Table 5. Once the guests pay $2.63 by EVC Plus, the cashier records the payment and prints their receipt.",
      },
      {
        role: "Owner",
        title: "The sale shows up in today’s total",
        body: "Even from home, the owner can see order 0778 marked paid. The $2.63 is already in the Main Branch total.",
      },
    ],
    alt: {
      cart: "The waiter app for Table 5, with Shuwaarmo and Canjeero picked from the menu, $2.50 before VAT.",
      sent: "The order sheet for Table 5: Canjeero $0.50, Shuwaarmo $2.00, VAT 5%, total $2.63, and a Send button.",
      paid: "Payment confirmed: $2.63, Table 5, EVC Plus, order 0778.",
      receipt: "The 80 mm receipt for order 0778: Canjeero $0.50, Shuwaarmo $2.00, VAT 5% $0.13, total $2.63 paid by EVC Plus, with a QR code for a digital copy.",
      after: "Branch performance today: Main Branch at $2,828.50 from 6 orders, and Taleh at $0.00.",
      recent: "Recent orders, with order 0778 for Table 5 at the top, paid, $2.63.",
    },
  },
  guests: {
    title: "What your guests get",
    lead: "Your customers don't need to install anything. They scan, order, play and pay in the browser on their own phone, at the table, on the way or at home.",
    table: {
      title: "At the table",
      body: "Every table has its own QR code. One scan opens your menu on the guest's phone.",
      items: [
        { title: "Order from the menu", body: "Photos, prices and options in Somali or English. The order reaches the counter the moment they send it." },
        { title: "Play while they wait", body: "A five-question quiz or a spin of the lucky wheel while the food is made. Winners get a code for a prize from your menu, used once at the till. You set the prize, the odds and how many a day." },
        { title: "Pay at the table", body: "No more waving for the bill. The guest pays from their own phone." },
        { title: "Call, ask and rate", body: "Call the waiter with one tap, ask the menu helper what is in a dish, and rate the visit. A low rating reaches you while the guest is still there." },
      ],
    },
    ahead: {
      title: "Order ahead",
      body: "Put your branch link on the door, on Instagram or in WhatsApp. Customers order on the way, follow it on their phone and tap \"I'm here\" when they walk in, so you know who to serve.",
    },
    delivery: {
      title: "Delivery with a live map",
      body: "Customers see the delivery fee before they order. Once the driver leaves, they can watch the order come to them on a map, and you see every driver on one map.",
    },
    points: {
      title: "Points that bring them back",
      body: "Turn on the loyalty card, and customers always know how close the next reward is.",
      items: [
        { title: "Points on every visit", body: "A customer with their phone number on the sale earns points for what they spend. You set how many." },
        { title: "A card on their phone", body: "The card opens from their order page and stays on their phone, with their points, their level and the next reward." },
        { title: "Levels and rewards", body: "Bronze, Silver, Gold and Platinum by spend, and a reward you choose, such as a free tea every 100 points." },
        { title: "Reasons to return", body: "Birthdays show in your customer list each month, ready for a message. If you like, points slowly fade when a guest stays away." },
      ],
    },
  },
  payments: {
    title: "However your customers pay",
    lead: "Record it on the sale, split it between two methods, or put it on Deyn for customers you trust.",
  },
  problems: {
    eyebrow: "Why businesses switch",
    title: "The notebook costs more than you think",
    items: [
      {
        before: "Sales live in a notebook and in someone's memory.",
        after: "Every sale is recorded at the till, with who sold it and how it was paid.",
      },
      {
        before: "At closing, the cash rarely matches and the difference is hard to trace.",
        after: "At closing, count the drawer and compare it with the opening float plus cash sales, less cash paid out.",
      },
    ],
    beforeLabel: "Today",
    afterLabel: "With Hiilsan",
  },
  features: {
    eyebrow: "Features",
    title: "Built for the counter",
    rows: [
      {
        key: "sell",
        title: "Serve customers faster",
        body: "Made for the lunch rush. Scan a barcode or tap an item, add a note, take the payment and serve the next person.",
        points: [
          "Cash, EVC Plus, eDahab, ZAAD, SAHAL, WAAFI and more",
          "Barcode scanning, part-payments and split payments",
          "Tables, waiters and a kitchen screen for restaurants",
          "Keeps selling offline and syncs when you are back online",
        ],
      },
      {
        key: "credit",
        title: "Deyn without the notebook",
        body: "Every customer's Deyn has a limit, a due date and the full history of what they took and paid back.",
        points: [
          "Unpaid invoice balances kept on Deyn",
          "A trust score before you lend again",
          "Statements you can print or send",
        ],
      },
      {
        key: "crm",
        title: "Know your regulars",
        body: "See who comes back, and send them a message from the same screen.",
        points: [
          "Active customers and spending by month",
          "A list of regulars who have gone quiet",
          "SMS or WhatsApp messages to customers who agreed to receive them",
        ],
      },
      {
        key: "insights",
        title: "See how the month is going",
        body: "A short note in plain words tells you what the numbers mean.",
        points: [
          "Sales trend by day and by month",
          "Come-back rate and customer groups",
          "Dine-in, delivery and takeaway compared",
        ],
      },
    ],
    alt: [
      "The Hiilsan till on a counter terminal, with the menu on the left and a five-item order, total $6.75, on the right.",
      "A customer's Deyn page: nothing owed, a $715.00 limit, $3,549.88 borrowed and paid back, a trust score of 89, and the repayment history.",
      "The CRM: 148 customers, 23 active in the last 30 days, 129 regulars who have gone quiet, spending over 30 days and a come-back rate of 26%.",
      "The owner dashboard: a 30-day sales trend, a come-back rate of 26%, 148 customers grouped by how they buy, and 95% of sales from dine-in.",
    ],
    statementAlt: "A printed account statement marked fully paid, with every purchase on credit and every payment, and the balance after each one.",
    payAlt: "Choosing the payment method on a phone: cash, EVC Plus, eDahab, JEEB, MyCash, ZAAD, SAHAL, bank transfer, card and Premier Wallet.",
  },
  more: {
    title: "And the rest of your day",
    items: [
      { title: "A cashier’s shift", body: "At the start of a shift, the cashier checks the drawer against the last shift’s count. At the till, they can save a draft, print a bill or put a sale on Deyn." },
      { title: "Several branches", body: "Run more than one location and switch between them from one account." },
      { title: "Stock and expiry", body: "Stock goes down with every sale. Low items and close expiry dates show up early." },
      { title: "Your own shop page", body: "Customers can order online from a page with your products." },
    ],
  },
  businesses: {
    eyebrow: "Business types",
    title: "Hiilsan for your business",
    items: [
      { kind: "restaurants", title: "Cafes and restaurants", body: "Take orders at the table and send them straight to the kitchen." },
      { kind: "shops", title: "Shops and supermarkets", body: "Scan at the till and track stock by batch and expiry date." },
      { kind: "clothing", title: "Clothing and boutiques", body: "See which sizes and colours you have left before a customer asks." },
      { kind: "hotels", title: "Hotels", body: "Keep bookings, guest bills and housekeeping together." },
    ],
  },
  pricing: {
    title: "Simple pricing",
    lead: "Start with what you need today. Each plan adds more branches and more tools as your business grows.",
    per: "/month",
    monthly: "Monthly",
    yearly: "Yearly",
    save: "Save {n}%",
    billedMonthly: "Billed monthly",
    billedYearly: "Billed {total} once a year",
    popular: "Most popular",
    cta: "Book a demo",
    seats: "Up to {n} team members",
    extras: {
      basic: { blurb: "For a cafe or shop getting started.", points: ["Up to 2 branches", "QR table ordering and order ahead", "Custom quotations and invoices", "Customer loyalty card", "Win-back reminders by phone notification and email", "Support by chat and phone"] },
      premium: { blurb: "For a busy restaurant or a growing team.", points: ["Up to 10 branches", "Everything in Basic", "AI assistant", "Meeting room", "SMS and WhatsApp messages to customers", "Priority support"] },
      pro: { blurb: "For larger teams and businesses with many branches.", points: ["Unlimited branches", "Everything in Premium", "Recruitment", "Help setting up and moving your data"] },
    } as Record<string, { blurb: string; points: string[] }>,
    compare: {
      title: "Compare plans",
      feature: "What you get",
      yes: "Included",
      no: "Not included",
      seats: "Team members who can sign in",
      branches: { label: "Branches", values: { basic: "Up to 2", premium: "Up to 10", pro: "Unlimited" } as Record<string, string> },
      rows: [
        { label: "QR table ordering: guests scan, order and pay", on: ["basic", "premium", "pro"] },
        { label: "Order ahead, with \"I'm here\" on arrival", on: ["basic", "premium", "pro"] },
        { label: "Custom quotations and invoices", on: ["basic", "premium", "pro"] },
        { label: "Customer loyalty card", on: ["basic", "premium", "pro"] },
        { label: "AI assistant", on: ["premium", "pro"] },
        { label: "Meeting room", on: ["premium", "pro"] },
        { label: "SMS and WhatsApp messages to customers", on: ["premium", "pro"] },
        { label: "Recruitment", on: ["pro"] },
        { label: "Support by chat and phone", on: ["basic", "premium", "pro"] },
        { label: "Priority support", on: ["premium", "pro"] },
        { label: "Help setting up and moving your data", on: ["pro"] },
        { label: "30-day free trial", on: ["basic", "premium", "pro"] },
      ],
    },
    includedTitle: "Every plan includes",
    included: [
      "Point of sale that keeps selling when the internet drops",
      "Orders, kitchen tickets, invoices and receipts",
      "Products, stock and suppliers",
      "Customers and Deyn (credit)",
      "Reports, accounts and VAT",
      "Staff roles, in Somali and English",
    ],
  },
  steps: {
    eyebrow: "Getting started",
    title: "How to get started",
    label: "Step",
    items: [
      { title: "Book a demo", body: "Tell us about your business and we will call you to arrange a time." },
      { title: "See it with your products", body: "We show you Hiilsan using your own menu or product list." },
      { title: "Set up together", body: "We configure your account, branches, staff and receipts with you." },
      { title: "Start selling", body: "We train your team on the till and stay a phone call or a WhatsApp message away." },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Common questions from business owners",
    items: [
      {
        q: "What do I need to use Hiilsan?",
        a: "A phone, tablet or computer with a browser and an internet connection. A receipt printer and a barcode scanner are optional.",
      },
      {
        q: "What happens when the internet goes down?",
        a: "The till keeps taking sales. They are saved on the device and sent to your account as soon as the connection is back.",
      },
      {
        q: "Can my staff use it in Somali?",
        a: "Yes. Every person can choose English or Somali, and switch at any time.",
      },
      {
        q: "Which payments can I record?",
        a: "Cash, EVC Plus, eDahab, ZAAD, SAHAL, WAAFI, JEEB, MyCash, Premier Wallet, bank transfer and card, as well as methods you add yourself. You can also split a payment or put it on Deyn for customers you trust.",
      },
      {
        q: "Who can see my business data?",
        a: "Each business's data is kept separate from every other business, and staff see only what their role allows.",
      },
    ],
  },
  cta: {
    title: "See Hiilsan set up for your business",
    body: "Book a short, free demo. We set it up with your own menu or products and show you the till, the QR menu and your daily numbers.",
    button: "Book a demo",
  },
  footer: {
    tagline: "Work with ease.",
    product: "Product",
    company: "Company",
    legal: "Legal",
    privacy: "Privacy",
    terms: "Terms",
    contact: "Contact",
    email: CONTACT_EMAIL,
    language: "Language",
    rights: "Hiilsan. All rights reserved.",
  },
  ui: {
    tableDineIn: "Table 4, dine in",
    cashier: "Amina, cashier",
    order: "Order",
    total: "Total",
    charge: "Charge",
    sendKitchen: "Send to kitchen",
    sentKitchen: "Sent to kitchen",
    kitchen: "Kitchen",
    newTicket: "New ticket",
    payWith: "Payment",
    paid: "Paid",
    receipt: "Receipt",
    scan: "Scan for your digital receipt",
    thanks: "Thank you",
    noSugar: "No sugar",
    categories: ["All", "Tea and coffee", "Breakfast", "Lunch", "Juice"],
    stock: "Stock",
    low: "Low",
    expires: "Expires in 9 days",
    inStock: "in stock",
    today: "Today",
    cash: "Cash",
    owed: "Owed on Deyn",
    expenses: "Expenses",
    countOk: "Register counted, no difference",
  },
};

export type Copy = typeof en;

const so: Copy = {
  links: entryLinks("so"),
  meta: {
    title: "Hiilsan | Nidaamka maamulka ganacsiyada Soomaaliyeed",
    description:
      "Hiilsan ku maamul iibka, kaydka alaabta, wax iibsiga, deynta macaamiisha iyo mushaharka shaqaalaha. La soco dakhliga iyo kharashka laan kasta.",
  },
  skip: "U gudub nuxurka",
  nav: {
    label: "Hagaha",
    features: "Waxa uu qabto",
    story: "Sida uu u shaqeeyo",
    businesses: "Ganacsiyada",
    pricing: "Qiimaha",
    about: "Nagu saabsan",
    contact: "Nala soo xiriir",
    faq: "Su'aalaha",
    signIn: "Fur app-ka",
    demo: "Ballanso tijaabo",
    menu: "Liiska",
    close: "Xir liiska",
  },
  hero: {
    eyebrow: "Loogu talagalay ganacsiyada Soomaaliyeed",
    title: "Hal meel ka maamul ganacsigaaga",
    lead: "Hiilsan kula soco iibka, kaydka alaabta iyo deynta macaamiisha. Maamul mushaharka shaqaalaha oo eeg dakhliga iyo kharashka laan kasta.",
    view: "Baro Hiilsan",
    till: "Khasnadda",
    dashboard: "Shaashadda milkiilaha",
    works: "Wuxuu qaataa",
    methods: ["Caddaan", "EVC Plus", "ZAAD", "eDahab", "SAHAL", "WAAFI"],
    more: "iyo kuwo kale",
    cards: [
      { label: "Dalab cusub", value: "Miiska 5, $2.63" },
      { label: "Lagu bixiyay EVC Plus", value: "Dalabka 0778" },
      { label: "Laanta Dhexe maanta", value: "$2,828.50" },
    ],
    primary: "Ballanso tijaabo",
    secondary: "Raac hal iib",
    note: "Wuxuu diiwaangeliyaa caddaan, EVC Plus, eDahab, ZAAD, SAHAL iyo kuwo kale. Af Ingiriis iyo af Soomaali.",
    shotAlt: "Shaashadda milkiilaha ee Hiilsan: waxqabadka laamaha maanta, iibka, dalabyada la bixiyay, celceliska biilka iyo faa'iidada, iibka saacad kasta iyo miisaska la isticmaalayo.",
    phoneAlt: "App-ka adeegaha oo telefoon ku jira, dalabka 0042 ee Miiska 4 oo khasnadda loo diray.",
  },
  story: {
    eyebrow: "Raac hal iib",
    title: "Miiska 5 ilaa wadarta iibka maanta",
    order: "Dalab #0778",
    status: ["Dalab cusub", "Jikada loo diray", "Lagu bixiyay EVC Plus", "Ku jira wadarta laanta"],
    steps: [
      {
        role: "Adeegaha",
        title: "Laba qof ayaa fadhiya miiska 5",
        body: "Adeeguhu wuxuu furaa miiska 5, wuxuuna ku daraa shuwaarmo iyo canjeero. Wuxuu hubiyaa dalabka, doortaa canshuurta 5%, kadibna jikada ayuu u diraa.",
      },
      {
       role: "Khasnajiga",
title: "Martidu waxay rabaan inay bixiyaan lacagta",
body: "Khasnajigu wuxuu furaa biilka miiska 5. Markay martidu $2.63 ku bixiyaan EVC Plus, khasnajigu wuxuu diiwaangeliyaa lacagta oo daabacaa rasiidka.",
      },
      {
        role: "Milkiilaha",
        title: "Iibku wuxuu ku jiraa wadarta maanta",
        body: "Xataa marka uu guriga joogo, milkiiluhu wuu arki karaa in dalabka 0778 la bixiyay. Lacagta $2.63 waxay ku jirtaa wadarta iibka maanta ee laanta dhexe.",
      },
    ],
    alt: {
      cart: "App-ka adeegaha ee Miiska 5, Shuwaarmo iyo Canjeero oo laga doortay liiska, $2.50 ka hor canshuurta.",
      sent: "Warqadda dalabka Miiska 5: Canjeero $0.50, Shuwaarmo $2.00, canshuur 5%, wadar $2.63, iyo badhanka Dir.",
      paid: "Lacagta waa la xaqiijiyay: $2.63, Miiska 5, EVC Plus, dalabka 0778.",
      receipt: "Rasiidka 80 mm ee dalabka 0778: Canjeero $0.50, Shuwaarmo $2.00, canshuur 5% $0.13, wadar $2.63 oo EVC Plus lagu bixiyay, iyo QR code nuqul dijitaal ah.",
      after: "Waxqabadka laamaha maanta: Main Branch $2,828.50, 6 dalab, Taleh $0.00.",
      recent: "Dalabyadii ugu dambeeyay, dalabka 0778 ee Miiska 5 oo ugu sarreeya, la bixiyay, $2.63.",
    },
  },
  guests: {
    title: "Waxa macaamiishaadu helaan",
    lead: "Hiilsan macaamiishaada ayuu u shaqeeyaa sidoo kale. Miiska, albaabka ama guriga, waxay ku dalbadaan kuna bixiyaan telefoonkooda, dalab kastana wuxuu yimaadaa khasnaddaada.",
    table: {
      title: "Miiska",
      body: "Miis kasta wuxuu leeyahay QR code u gaar ah. Martidu way iskaan gareeyaan, inta kalena telefoonkooda ayay ku qabtaan.",
      items: [
        { title: "Ka dalbo menuga", body: "Sawirro, qiimayaal iyo doorashooyin, Af-Soomaali ama Ingiriis. Dalabku si toos ah ayuu khasnadda u gaaraa." },
        { title: "Ciyaar inta ay sugayaan", body: "Su'aalo shan ah iyo giraanta nasiibka. Guushu waxay bixisaa koodh abaalmarin oo shay menugaaga ku jira ah, mar keliya ayaa khasnadda lagu isticmaalaa. Adiga ayaa dooranaya abaalmarinta, fursadda iyo inta maalintii." },
        { title: "Ku bixi miiska", body: "Martidu waxay ku bixisaa telefoonkeeda, iyadoon biilka sugin." },
        { title: "Wac, weydii oo qiimee", body: "U yeer adeegaha, weydii caawiyaha menuga cunto ku saabsan, oo qiimee booqashada. Qiimeyn hooseysa isla markiiba way ku soo gaartaa." },
      ],
    },
    ahead: {
      title: "Dalab hore",
      body: "Laan kasta waxay leedahay link u gaar ah oo albaabkaaga, Instagram ama WhatsApp la dhigo. Macaamiishu way dalbadaan intaysan iman, telefoonka ayay kula socdaan dalabka, waxayna taabtaan \"Waan imid\" markay ku soo gaaraan.",
    },
    delivery: {
      title: "Keenis leh khariidad toos ah",
      body: "Qiimaha keenista waxaa la muujiyaa intaan macmiilku dalban. Marka dalabku baxo, darawalka ayay ku arkaan khariidad ilaa uu u yimaado, adiguna darawalladaada oo dhan hal khariidad ayaad ku aragtaa.",
    },
    points: {
      title: "Dhibcaha dib u soo celiya",
      body: "Daar kaarka daacadnimada, macaamiishuna abaalmarinta ayay ugu soo noqdaan.",
      items: [
        { title: "Dhibco booqasho kasta", body: "Macmiil lambarkiisa telefoonka iibka ku jiro wuxuu dhibco ku helaa inta uu bixiyo. Adiga ayaa go'aamiya inta." },
        { title: "Kaar telefoonkiisa ku jira", body: "Kaarku wuxuu ka furmaa bogga dalabkiisa wuxuuna ku jiraa telefoonkiisa, isagoo muujinaya dhibcihiisa, heerkiisa iyo abaalmarinta xigta." },
        { title: "Heerar iyo abaalmarinno", body: "Bronze, Silver, Gold iyo Platinum iyadoo loo eegayo kharashka, iyo abaalmarin aad doorato, sida shaah bilaash ah 100 dhibcood kasta." },
        { title: "Sababo uu ku soo noqdo", body: "Dhalashada macaamiisha waxay ka muuqataa liiskaaga bil kasta. Haddii aad rabto, dhibcuhu si tartiib ah ayay u yaraadaan marka macmiilku joojiyo imaanshaha." },
      ],
    },
  },
  payments: {
    title: "Si kasta oo macaamiishaadu wax u bixiyaan",
    lead: "Iibka ku diiwaangeli, laba hab u kala qaybi, ama deyn ku qor macaamiisha aad aaminto.",
  },
  problems: {
    eyebrow: "Sababta milkiilayaashu u beddelaan",
    title: "Habka hore wuxuu kaa qaadaa lacag aadan arag",
    items: [
      {
        before: "Iibku wuxuu ku jiraa buug iyo qof xasuustiis.",
        after: "Iib kasta waxaa lagu diiwaangeliyaa khasnadda, cidda iibisay iyo sida lacagta loo bixiyay.",
      },
      {
        before: "Xiritaanka, lacagtu marna isma waafaqdo, cidna ma garato sababta.",
        after: "Marka aad xirayso, tiri lacagta khasnadda ku jirta. Barbar dhig lacagtii furitaanka iyo iibkii caddaanka ahaa oo la isku daray, lagana jaray lacagtii laga bixiyay khasnadda.",
      },
    ],
    beforeLabel: "Maanta",
    afterLabel: "Hiilsan",
  },
  features: {
    eyebrow: "Waxaad helayso",
    title: "Wax kasta oo miiska iibku u baahan yahay",
    rows: [
      {
        key: "sell",
        title: "Si dhakhso ah ugu adeeg macaamiisha",
        body: "Khasnad loo dhisay saacadaha mashquulka ah. Sawir barkoodhka ama taabo sawirka, ku dar faallo, qaado lacagta, una gudub macmiilka xiga.",
        points: [
          "Caddaan, EVC Plus, eDahab, ZAAD, SAHAL, WAAFI iyo kuwo kale",
          "Sawirista barkoodhka, lacag qayb ah iyo lacag la kala qaybiyay",
          "Miisas, adeegayaal iyo shaashad jiko ee makhaayadaha",
          "Iibku wuu socdaa internet la'aan, wuuna is waafajiyaa marka uu soo laabto",
        ],
      },
      {
        key: "credit",
        title: "Maamul deynta macaamiisha",
        body: "Deynta macmiil kasta waa la hayaa: xad, taariikhda la bixinayo iyo inta uu dib u bixiyay.",
        points: [
          "Haraaga qaansheegyada oo deyn lagu hayo",
          "Dhibcaha kalsoonida ka hor intaadan mar kale deynin",
          "Warbixin aad daabici karto ama diri karto",
        ],
      },
      {
        key: "crm",
        title: "Macaamiisha ka dhig kuwo soo noqda",
        body: "Arag macaamiisha soo noqota, fariinna ugu dir si toos ah CRM-ka.",
        points: [
          "Macaamiisha firfircoon iyo kharashkooda bil kasta",
          "Liiska macaamiishii joogtada ahaa ee aamusay",
          "Fariimo SMS ama WhatsApp ah oo loo diro macaamiisha oggolaaday",
        ],
      },
      {
        key: "insights",
        title: "Faham iibkaaga",
        body: "Qoraal gaaban ayaa kuu sharxaya macnaha tirooyinka.",
        points: [
          "Isbeddelka iibka maalin iyo bil kasta",
          "Heerka soo noqoshada iyo kooxaha macaamiisha",
          "Gudaha, gaarsiinta iyo qaadashada oo la isbarbardhigay",
        ],
      },
    ],
    alt: [
      "Khasnadda Hiilsan oo ku jirta shaashadda miiska iibka, menu-ga bidixda, dalab shan shay ah oo $6.75 ah dhinaca midig.",
      "Bogga deynta macmiil: waxba laguma leh, xad $715.00, $3,549.88 la deystay oo dib loo bixiyay, dhibcaha kalsoonida 89, iyo taariikhda bixinta.",
      "CRM-ka: 148 macmiil, 23 firfircoon 30-kii maalmood ee la soo dhaafay, 129 macmiil oo joogto ahaa oo aamusay, kharashka 30 maalmood iyo heerka soo noqoshada 26%.",
      "Shaashadda milkiilaha: iibka 30 maalmood, heerka soo noqoshada 26%, 148 macmiil oo loo kala qaybiyay sida ay u iibsadaan, iyo 95% iibka oo gudaha ah.",
    ],
    statementAlt: "Warbixin xisaabeed la daabacay oo leh Si buuxda loo bixiyay, iib kasta oo deyn ah iyo lacag-bixin kasta, iyo haraaga mid kasta kadib.",
    payAlt: "Doorashada habka lacag-bixinta ee telefoonka: caddaan, EVC Plus, eDahab, JEEB, MyCash, ZAAD, SAHAL, xawilaad bangi, kaar iyo Premier Wallet.",
  },
  more: {
    title: "Iyo ganacsiga intiisa kale",
    items: [
      { title: "Shaqada khasnajiga", body: "Marka shaqadu bilaabato, khasnajigu wuxuu lacagta khasnadda ku jirta barbar dhigaa tirintii shaqaalihii ka horreeyay. Wuxuu dalab kaydin karaa si uu mar dambe u dhammaystiro, biil daabici karaa ama iib deyn ah diiwaangelin karaa." },
      { title: "Laamo badan", body: "Maamul hal goob wax ka badan, kana dhex beddel hal akoon." },
      { title: "Alaab iyo dhicitaan", body: "Alaabtu way yaraataa iib kasta. Alaabta yaraatay iyo tan dhowaan dhacaysa hore ayaa loo arkaa." },
      { title: "Boggaaga dukaanka", body: "Macaamiishu waxay online uga dalban karaan boggaaga dukaanka." },
    ],
  },
  businesses: {
    eyebrow: "Loo sameeyay sidaad u shaqayso",
    title: "Hiilsan oo ku habboon ganacsigaaga",
    items: [
      { kind: "restaurants", title: "Kafateeriyo iyo makhaayado", body: "Dalabka miiska ka qaad oo si toos ah ugu dir jikada." },
      { kind: "shops", title: "Dukaamo iyo suuqyo waaweyn", body: "Khasnadda ka akhri barkoodhka oo la soco dufcadaha iyo taariikhaha dhicitaanka." },
      { kind: "clothing", title: "Dhar iyo bootiko", body: "Arag cabbirrada iyo midabbada kuu haray ka hor inta uusan macmiilku ku weydiin." },
      { kind: "hotels", title: "Hoteello", body: "Hal meel ka maamul ballamaha, biilasha martida iyo nadaafadda qolalka." },
    ],
  },
  pricing: {
    title: "Qorshayaasha iyo qiimaha",
    lead: "Ku bilow waxa aad maanta u baahan tahay. Qorshe kasta wuxuu ku darayaa laamo iyo qalab badan marka ganacsigaagu koro.",
    per: "/bishii",
    monthly: "Bil kasta",
    yearly: "Sanadkii",
    save: "Badbaadi {n}%",
    billedMonthly: "Bil kasta ayaa la bixiyaa",
    billedYearly: "{total} ayaa sanadkii hal mar la bixiyaa",
    popular: "Inta badan la doorto",
    cta: "Codso bandhig",
    seats: "Ilaa {n} xubnood oo shaqaale ah",
    extras: {
      basic: { blurb: "Kafateeriyo ama dukaan bilaabaya.", points: ["Ilaa 2 laamood", "Dalbashada miiska QR iyo hore u dalbo", "Qiimeyn (quotation) iyo qaansheegaad gaar ah", "Kaarka daacadnimada macaamiisha", "Xasuusin dib u soo celin ah oo telefoon iyo email ah", "Taageero chat iyo taleefan ah"] },
      premium: { blurb: "Makhaayad mashquul ah ama koox koraysa.", points: ["Ilaa 10 laamood", "Wax kasta oo Basic ku jira", "Kaaliyaha AI", "Qolka shirarka", "Fariimaha SMS iyo WhatsApp ee macaamiisha", "Taageero mudnaan leh"] },
      pro: { blurb: "Kooxo waaweyn iyo ganacsiyo laamo badan leh.", points: ["Laamo aan xad lahayn", "Wax kasta oo Premium ku jira", "Shaqaalaysiinta", "Caawin dejinta iyo u guurinta xogtaada"] },
    },
    compare: {
      title: "Isbarbardhig qorshayaasha",
      feature: "Waxa aad hesho",
      yes: "Waa ku jiraa",
      no: "Kuma jiro",
      seats: "Xubnaha kooxda ee geli kara",
      branches: { label: "Laamaha", values: { basic: "Ilaa 2", premium: "Ilaa 10", pro: "Xad la'aan" } },
      rows: [
        { label: "Dalbashada miiska QR: martidu way iskaan gareeyaan, dalbadaan oo bixiyaan", on: ["basic", "premium", "pro"] },
        { label: "Hore u dalbo, oo leh \"Waan imid\" marka la yimaado", on: ["basic", "premium", "pro"] },
        { label: "Qiimeyn (quotation) iyo qaansheegaad gaar ah", on: ["basic", "premium", "pro"] },
        { label: "Kaarka daacadnimada macaamiisha", on: ["basic", "premium", "pro"] },
        { label: "Kaaliyaha AI", on: ["premium", "pro"] },
        { label: "Qolka shirarka", on: ["premium", "pro"] },
        { label: "Fariimaha SMS iyo WhatsApp ee macaamiisha", on: ["premium", "pro"] },
        { label: "Shaqaalaysiinta", on: ["pro"] },
        { label: "Taageero chat iyo taleefan ah", on: ["basic", "premium", "pro"] },
        { label: "Taageero mudnaan leh", on: ["premium", "pro"] },
        { label: "Caawin dejinta iyo u guurinta xogtaada", on: ["pro"] },
        { label: "30 maalmood oo tijaabo bilaash ah", on: ["basic", "premium", "pro"] },
      ],
    },
    includedTitle: "Qorshe kasta wuxuu leeyahay",
    included: [
      "Khasnad iibka sii qaadda marka internetku go'o",
      "Dalabyo, tigidhada jikada, qaansheegaadyo iyo rasiidyo",
      "Alaabta, kaydka iyo alaab-qeybiyeyaasha",
      "Macaamiisha iyo Deynta",
      "Warbixinno, xisaabaad iyo canshuur (VAT)",
      "Doorarka shaqaalaha, Af-Soomaali iyo Ingiriis",
    ],
  },
  steps: {
    eyebrow: "Bilaabidda",
    title: "Sida loo bilaabo",
    label: "Tallaabada",
    items: [
      { title: "Ballanso tijaabo", body: "Noo sheeg ganacsigaaga, waan kuu soo wacaynaa." },
      { title: "Ku arag alaabtaada", body: "Waxaan Hiilsan ku tusinaa menu-gaaga ama alaabtaada." },
      { title: "Adiga ayaan kula dhisaynaa", body: "Akoonkaaga, laamaha, shaqaalaha iyo rasiidka, diyaar." },
      { title: "Bilow iibka", body: "Kooxdaada waxaan tusinaa khasnadda, waanan kuu dhow nahay su'aalaha." },
    ],
  },
  faq: {
    eyebrow: "Su'aalaha",
    title: "Waxa milkiilayaashu marka hore na weydiiyaan",
    items: [
      {
        q: "Maxaan u baahanahay si aan u isticmaalo Hiilsan?",
        a: "Telefoon, tablet ama kombiyuutar leh browser iyo internet. Daabacaha rasiidka iyo sawiraha barkoodhku waa ikhtiyaari.",
      },
      {
        q: "Maxaa dhaca marka internetku go'o?",
        a: "Khasnaddu iibka way sii qaadataa. Waxaa lagu kaydiyaa qalabka, waxaana loo diraa akoonkaaga isla marka xiriirku soo laabto.",
      },
      {
        q: "Shaqaalahaygu ma ku isticmaali karaan af Soomaali?",
        a: "Haa. Qof walba wuxuu dooran karaa af Ingiriis ama af Soomaali, wuxuuna beddeli karaa waqti kasta.",
      },
      {
        q: "Lacag-bixinnadee ayaan diiwaangelin karaa?",
        a: "Caddaan, EVC Plus, eDahab, ZAAD, SAHAL, WAAFI, JEEB, MyCash, Premier Wallet, xawilaad bangi iyo kaar, iyo habab aad adigu ku darto. Waxaad sidoo kale kala qaybin kartaa lacagta ama deyn ku qori kartaa macaamiisha aad aaminto.",
      },
      {
        q: "Yaa arki kara xogta ganacsigayga?",
        a: "Xogta ganacsi kasta waa ka gooni ganacsiyada kale, shaqaalahuna waxay arkaan kaliya waxa doorkoodu u oggol yahay.",
      },
    ],
  },
  cta: {
    title: "Ku arag Hiilsan alaabtaada",
    body: "Ballanso tijaabo gaaban oo bilaash ah. Waxaan ku tusinaa khasnadda, alaabta iyo lacagta maalinta, loo habeeyay ganacsigaaga.",
    button: "Ballanso tijaabo",
  },
  footer: {
    tagline: "Work with ease.",
    product: "Alaabta",
    company: "Shirkadda",
    legal: "Sharci",
    privacy: "Arrimaha gaarka ah",
    terms: "Shuruudaha",
    contact: "Nala soo xiriir",
    email: CONTACT_EMAIL,
    language: "Luqadda",
    rights: "Hiilsan. Xuquuqda oo dhan way dhowran yihiin.",
  },
  ui: {
    tableDineIn: "Miiska 4, gudaha",
    cashier: "Amina, khasnajiyad",
    order: "Dalab",
    total: "Wadar",
    charge: "Qaado",
    sendKitchen: "U dir jikada",
    sentKitchen: "Jikada loo diray",
    kitchen: "Jikada",
    newTicket: "Tigidh cusub",
    payWith: "Lacag-bixin",
    paid: "La bixiyay",
    receipt: "Rasiid",
    scan: "Sawir si aad u hesho rasiid dijitaal ah",
    thanks: "Mahadsanid",
    noSugar: "Sonkor la'aan",
    categories: ["Dhammaan", "Shaah iyo qaxwe", "Quraac", "Qado", "Casiir"],
    stock: "Alaab",
    low: "Yar",
    expires: "Wuxuu dhacayaa 9 maalmood",
    inStock: "taal",
    today: "Maanta",
    cash: "Caddaan",
    owed: "Deyn lagu leeyahay",
    expenses: "Kharashaad",
    countOk: "Khasnadda waa la tiriyay, farqi ma jiro",
  },
};

export const copy: Record<Locale, Copy> = { en, so };
