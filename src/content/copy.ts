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
    shotAlt: "The Hiilsan owner dashboard: branch performance today, sales, orders paid, average bill, food cost and profit, busy times and sales by hour.",
    phoneAlt: "The waiter app on a phone, showing order 0042 for Table 4 sent to the counter.",
  },
  story: {
    eyebrow: "Follow one sale",
    title: "From Table 5 to the day’s takings",
    note: "Follow a $2.63 lunch order through the Hiilsan demo café, from the waiter’s phone to the owner’s dashboard.",
    order: "Order 0778, Table 5, $2.63",
    status: ["New order", "Sent to the counter", "Paid by EVC Plus", "In the branch total"],
    steps: [
      {
        role: "Waiter",
        title: "Lunch at Table 5",
        body: "The guests order canjeero and shuwaarmo. Their waiter taps both items on the phone and sends the order to the counter. Hiilsan adds the VAT.",
      },
      {
        role: "Cashier",
        title: "A tap to record the payment",
        body: "The guest pays $2.63 by EVC Plus. The cashier records it against order 0778 and can print the receipt or send it to the guest’s phone.",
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
        { title: "Pay at the table", body: "No more waving for the bill. The guest pays with EVC Plus, ZAAD, SAHAL, WAAFI or eDahab from their own phone." },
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
      body: "Turn on the loyalty card and every paid visit earns points. The card stays on the customer's phone, so they always know how close the next reward is.",
      items: [
        { title: "Points on every visit", body: "A customer with their phone number on the sale earns points for what they spend. You set how many." },
        { title: "A card on their phone", body: "The card opens from their order page and stays on their phone, with their points, their level and the next reward." },
        { title: "Levels and rewards", body: "Bronze, Silver, Gold and Platinum by spend, and a reward you choose, such as a free tea every 100 points." },
        { title: "Reasons to return", body: "Birthdays show in your customer list each month, ready for a message. If you like, points slowly fade when a guest stays away." },
      ],
    },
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
        before: "It is hard to know who owes you, and how much.",
        after: "Deyn is tracked per customer, with limits, reminders and a statement you can send.",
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
          "Cash, EVC Plus, eDahab, ZAAD, SAHAL, JEEB and more",
          "Barcode scanning, part-payments and split payments",
          "Tables, waiters and a kitchen screen for restaurants",
          "Keeps selling offline and syncs when you are back online",
        ],
      },
      {
        key: "credit",
        title: "Deyn without the notebook",
        body: "Every customer's Deyn has a limit, a due date and the full history of what they took and paid back, so you know who to trust before you lend again.",
        points: [
          "A credit limit and a due date for each customer",
          "A trust score before you lend again",
          "Statements you can print or send",
        ],
      },
      {
        key: "crm",
        title: "Know your regulars",
        body: "See who is active, what they spend each month and which regulars have stopped coming. Then send them a message from the same screen.",
        points: [
          "Active customers and spending by month",
          "A list of regulars who have gone quiet",
          "SMS or WhatsApp messages to customers who agreed to receive them",
        ],
      },
      {
        key: "insights",
        title: "See how the month is going",
        body: "Your sales over 30 days or 12 months, how many customers come back and how they order, with a short note in plain words on what the numbers mean.",
        points: [
          "Sales trend by day and by month",
          "Come-back rate and customer groups",
          "Dine-in, delivery and takeaway compared",
        ],
      },
      {
        key: "tables",
        title: "From the table to the receipt",
        body: "Choose the table and the number of guests before the order goes out. When the table is ready to pay, print an itemised bill with VAT on an 80 mm or 58 mm receipt printer.",
        points: [
          "Tables and rooms, with seats and availability",
          "Itemised bills with VAT and a QR code for a digital copy",
          "Prints on 80 mm and 58 mm receipt printers",
        ],
      },
    ],
    alt: [
      "The Hiilsan till, with the menu and product photos on the left and a four-item order, total $8.93, with EVC Plus selected on the right.",
      "A customer's Deyn page: nothing owed, a $715.00 limit, $3,549.88 borrowed and paid back, a trust score of 89, and the repayment history.",
      "The CRM: 148 customers, 23 active in the last 30 days, 129 regulars who have gone quiet, spending over 30 days and a come-back rate of 26%.",
      "The owner dashboard: a 30-day sales trend, a come-back rate of 26%, 148 customers grouped by how they buy, and 95% of sales from dine-in.",
      "The table picker, showing eight tables with their seats, all available, for an order of two guests.",
    ],
    statementAlt: "A printed account statement marked fully paid, with every purchase on credit and every payment, and the balance after each one.",
    receiptAlt: "A bill with five items, VAT 5%, a total of $12.34 paid by EVC Plus, and a QR code for a digital copy.",
    payAlt: "Choosing the payment method on a phone: cash, EVC Plus, eDahab, JEEB, MyCash, ZAAD, SAHAL, bank transfer, card and Premier Wallet.",
  },
  more: {
    title: "And the rest of your day",
    items: [
      { title: "A cashier’s shift", body: "At the start of a shift, the cashier checks the drawer against the last shift’s count. At the till, they can save a draft, print a bill or put a sale on Deyn." },
      { title: "Several branches", body: "Run more than one location and switch between them from one account." },
      { title: "Customer follow-ups", body: "See who comes back, which regulars you could win back and whose birthday is coming up. Keep track of your follow-ups in the CRM." },
      { title: "Invoices and quotations", body: "Turn a quotation into an invoice, take returns and keep the balance on Deyn." },
      { title: "Stock and expiry", body: "Stock goes down with every sale. Low items and close expiry dates show up early." },
      { title: "Online orders", body: "Customers order from a QR code at the table or from your own shop page." },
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
    lead: "Start with a free demo. Every paid plan has everything Hiilsan does. The plans differ only by how many people can sign in.",
    per: "/month",
    monthly: "Monthly",
    yearly: "Yearly",
    save: "Save {n}%",
    billedMonthly: "Billed monthly",
    billedYearly: "Billed {total} once a year",
    popular: "Most popular",
    cta: "Book a demo",
    seats: "Up to {n} team members",
    demo: { name: "Free demo", text: "See Hiilsan set up for your business, with your own menu or products. No payment needed.", cta: "Book a demo" },
    extras: {
      basic: { blurb: "For a small shop with a few staff.", points: ["Support by chat and phone"] },
      premium: { blurb: "For a growing business with a bigger team.", points: ["Priority support"] },
      pro: { blurb: "For larger teams and several branches.", points: ["Priority support", "Help setting up and moving your data"] },
    } as Record<string, { blurb: string; points: string[] }>,
    yearlyNote: "Pay yearly and save up to {n}%.",    includedTitle: "Every paid plan includes",
    included: [
      "Point of sale, orders, invoices and receipts",
      "Products, stock and suppliers",
      "Customers, Deyn (credit) and loyalty",
      "Reports, accounts and VAT",
      "Hiilsan Mobile, SMS and WhatsApp",
      "The AI assistant",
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
        a: "Cash, EVC Plus, eDahab, ZAAD, SAHAL, JEEB, MyCash, Premier Wallet, bank transfer and card, as well as methods you add yourself. You can also split a payment or put it on Deyn for customers you trust.",
      },
      {
        q: "Who can see my business data?",
        a: "Each business's data is kept separate from every other business, and staff see only what their role allows.",
      },
    ],
  },
  cta: {
    title: "See Hiilsan set up for your business",
    body: "Book a short demo. We set it up with your own menu or products and show you the till, the QR menu and your daily numbers.",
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
    shotAlt: "Shaashadda milkiilaha ee Hiilsan: waxqabadka laamaha maanta, iibka, dalabyada la bixiyay, celceliska biilka, kharashka cuntada iyo faa'iidada, waqtiyada mashquulka iyo iibka saacad kasta.",
    phoneAlt: "App-ka adeegaha oo telefoon ku jira, dalabka 0042 ee Miiska 4 oo khasnadda loo diray.",
  },
  story: {
    eyebrow: "Raac hal iib",
    title: "Miiska 5 ilaa wadarta iibka maanta",
    note: "Raac dalab qado oo ah $2.63. Shaashadahani waxay ka yimaadeen maqaaxida tijaabada ee Hiilsan.",
    order: "Dalab 0778, Miiska 5, $2.63",
    status: ["Dalab cusub", "Khasnadda loo diray", "Lagu bixiyay EVC Plus", "Ku jira wadarta laanta"],
    steps: [
      {
        role: "Adeegaha",
        title: "Qadada miiska 5",
        body: "Martidu waxay dalbadaan canjeero iyo shuwaarmo. Adeeguhu labadaba ayuu telefoonkiisa ka doortaa, dabadeedna dalabka ayuu u diraa khasnadda. Hiilsan ayaa canshuurta ku dara.",
      },
      {
        role: "Khasnajiga",
        title: "Lacagta ayaa la diiwaangeliyaa",
        body: "Macmiilku wuxuu $2.63 ku bixiyaa EVC Plus. Khasnajigu lacagta ayuu ku diiwaangeliyaa dalabka 0778. Rasiidka wuu daabici karaa ama telefoonka macmiilka ayuu u diri karaa.",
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
        { title: "Ku bixi miiska", body: "Martidu waxay ku bixisaa EVC Plus, ZAAD, SAHAL, WAAFI ama eDahab telefoonkeeda, iyadoon biilka sugin." },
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
      body: "Daar kaarka daacadnimada, booqasho kasta oo la bixiyay dhibco ayay keentaa. Macaamiishu kaarka telefoonkooda ayay ku hayaan, abaalmarintana dib ayay ugu soo noqdaan.",
      items: [
        { title: "Dhibco booqasho kasta", body: "Macmiil lambarkiisa telefoonka iibka ku jiro wuxuu dhibco ku helaa inta uu bixiyo. Adiga ayaa go'aamiya inta." },
        { title: "Kaar telefoonkiisa ku jira", body: "Kaarku wuxuu ka furmaa bogga dalabkiisa wuxuuna ku jiraa telefoonkiisa, isagoo muujinaya dhibcihiisa, heerkiisa iyo abaalmarinta xigta." },
        { title: "Heerar iyo abaalmarinno", body: "Bronze, Silver, Gold iyo Platinum iyadoo loo eegayo kharashka, iyo abaalmarin aad doorato, sida shaah bilaash ah 100 dhibcood kasta." },
        { title: "Sababo uu ku soo noqdo", body: "Dhalashada macaamiisha waxay ka muuqataa liiskaaga bil kasta. Haddii aad rabto, dhibcuhu si tartiib ah ayay u yaraadaan marka macmiilku joojiyo imaanshaha." },
      ],
    },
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
        before: "Marna ma hubtid cidda ku leh deynta iyo inta ay tahay.",
        after: "Deynta macmiil kasta waa la raacaa, xad, xusuusin iyo warbixin aad diri karto.",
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
          "Caddaan, EVC Plus, eDahab, ZAAD, SAHAL, JEEB iyo kuwo kale",
          "Sawirista barkoodhka, lacag qayb ah iyo lacag la kala qaybiyay",
          "Miisas, adeegayaal iyo shaashad jiko ee makhaayadaha",
          "Iibku wuu socdaa internet la'aan, wuuna is waafajiyaa marka uu soo laabto",
        ],
      },
      {
        key: "credit",
        title: "Maamul deynta macaamiisha",
        body: "Deynta macmiil kasta waa la hayaa: xad, taariikhda la bixinayo iyo inta uu dib u bixiyay. Waxaad aragtaa cidda ammaan u ah in mar kale la siiyo intaadan haa odhan.",
        points: [
          "Xad deyn iyo taariikh bixin macmiil kasta",
          "Dhibcaha kalsoonida ka hor intaadan mar kale deynin",
          "Warbixin aad daabici karto ama diri karto",
        ],
      },
      {
        key: "crm",
        title: "Macaamiisha ka dhig kuwo soo noqda",
        body: "Arag inta macmiil ee firfircoon, inta ay bil kasta ku bixiyaan iyo macaamiishii joogtada ahaa ee aamusay. Fariin ugu dir si toos ah CRM-ka.",
        points: [
          "Macaamiisha firfircoon iyo kharashkooda bil kasta",
          "Liiska macaamiishii joogtada ahaa ee aamusay",
          "Fariimo SMS ama WhatsApp ah oo loo diro macaamiisha oggolaaday",
        ],
      },
      {
        key: "insights",
        title: "Faham iibkaaga",
        body: "La soco iibkaaga 30 maalmood ama 12 bilood, arag inta macmiil ee soo noqota iyo sida martidu u dalbato, iyo qoraal gaaban oo sharxaya tirooyinka.",
        points: [
          "Isbeddelka iibka maalin iyo bil kasta",
          "Heerka soo noqoshada iyo kooxaha macaamiisha",
          "Gudaha, gaarsiinta iyo qaadashada oo la isbarbardhigay",
        ],
      },
      {
        key: "tables",
        title: "Miiska ilaa rasiidka",
        body: "Dooro miiska iyo tirada martida ka hor intaan dalabka la dirin. Marka miisku diyaar u yahay inuu bixiyo, daabac biil faahfaahsan oo leh VAT, daabace rasiid 80 mm ama 58 mm ah.",
        points: [
          "Miisas iyo qolal, kuraastooda iyo inay bannaan yihiin",
          "Biilal faahfaahsan oo leh VAT iyo koodh QR oo nuqul dijitaal ah",
          "Wuxuu ku daabacaa daabacayaasha rasiidka 80 mm iyo 58 mm",
        ],
      },
    ],
    alt: [
      "Khasnadda Hiilsan, menu-ga iyo sawirrada alaabta bidixda, dalab afar shay ah oo $8.93 ah, EVC Plus oo la doortay dhinaca midig.",
      "Bogga deynta macmiil: waxba laguma leh, xad $715.00, $3,549.88 la deystay oo dib loo bixiyay, dhibcaha kalsoonida 89, iyo taariikhda bixinta.",
      "CRM-ka: 148 macmiil, 23 firfircoon 30-kii maalmood ee la soo dhaafay, 129 macmiil oo joogto ahaa oo aamusay, kharashka 30 maalmood iyo heerka soo noqoshada 26%.",
      "Shaashadda milkiilaha: iibka 30 maalmood, heerka soo noqoshada 26%, 148 macmiil oo loo kala qaybiyay sida ay u iibsadaan, iyo 95% iibka oo gudaha ah.",
      "Doorashada miiska: siddeed miis iyo kuraastooda, dhammaan bannaan, dalab laba marti ah.",
    ],
    statementAlt: "Warbixin xisaabeed la daabacay oo leh Si buuxda loo bixiyay, iib kasta oo deyn ah iyo lacag-bixin kasta, iyo haraaga mid kasta kadib.",
    receiptAlt: "Biil shan shay ah, VAT 5%, wadar $12.34 oo lagu bixiyay EVC Plus, iyo koodh QR oo nuqul dijitaal ah.",
    payAlt: "Doorashada habka lacag-bixinta ee telefoonka: caddaan, EVC Plus, eDahab, JEEB, MyCash, ZAAD, SAHAL, xawilaad bangi, kaar iyo Premier Wallet.",
  },
  more: {
    title: "Iyo ganacsiga intiisa kale",
    items: [
      { title: "Shaqada khasnajiga", body: "Marka shaqadu bilaabato, khasnajigu wuxuu lacagta khasnadda ku jirta barbar dhigaa tirintii shaqaalihii ka horreeyay. Wuxuu dalab kaydin karaa si uu mar dambe u dhammaystiro, biil daabici karaa ama iib deyn ah diiwaangelin karaa." },
      { title: "Laamo badan", body: "Maamul hal goob wax ka badan, kana dhex beddel hal akoon." },
      { title: "La socodka macaamiisha", body: "Arag macaamiisha soo noqota, kuwii joogtada ahaa ee muddo kaa maqnaa iyo kuwa ay dhalashadoodu soo dhowdahay. CRM-ka kala soco cidda aad la xiriiri doonto." },
      { title: "Qaansheegyo iyo qiimeyn", body: "Qiimeyn u beddel qaansheeg, qaado celin, haraaga deyn ku hay." },
      { title: "Alaab iyo dhicitaan", body: "Alaabtu way yaraataa iib kasta. Alaabta yaraatay iyo tan dhowaan dhacaysa hore ayaa loo arkaa." },
      { title: "Dalabyo online ah", body: "Macaamiishu waxay ka dalbadaan koodh QR miiska ama boggaaga dukaanka." },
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
    lead: "Ku bilow bandhig bilaash ah. Qorshe kasta oo lacag leh wuxuu leeyahay wax kasta oo Hiilsan qabto. Qorshayaashu waxay ku kala duwan yihiin oo keliya inta qof ee geli karta.",
    per: "/bishii",
    monthly: "Bil kasta",
    yearly: "Sanadkii",
    save: "Badbaadi {n}%",
    billedMonthly: "Bil kasta ayaa la bixiyaa",
    billedYearly: "{total} ayaa sanadkii hal mar la bixiyaa",
    popular: "Inta badan la doorto",
    cta: "Codso bandhig",
    seats: "Ilaa {n} xubnood oo shaqaale ah",
    demo: { name: "Bandhig bilaash ah", text: "Arag Hiilsan oo loo dejiyay ganacsigaaga, oo leh liiskaaga cuntada ama alaabtaada. Lacag looma baahna.", cta: "Codso bandhig" },
    extras: {
      basic: { blurb: "Dukaan yar oo shaqaale kooban leh.", points: ["Taageero chat iyo taleefan ah"] },
      premium: { blurb: "Ganacsi koraya oo koox weyn leh.", points: ["Taageero mudnaan leh"] },
      pro: { blurb: "Kooxo waaweyn iyo laamo badan.", points: ["Taageero mudnaan leh", "Caawin dejinta iyo u guurinta xogtaada"] },
    },
    yearlyNote: "Sanadkii ku bixi oo ilaa {n}% badbaadi.",    includedTitle: "Qorshe kasta oo lacag leh wuxuu leeyahay",
    included: [
      "Khasnad, dalabyo, qaansheegaadyo iyo rasiidyo",
      "Alaabta, kaydka iyo alaab-qeybiyeyaasha",
      "Macaamiisha, Deynta iyo daacadnimada",
      "Warbixinno, xisaabaad iyo canshuur (VAT)",
      "Hiilsan Mobile, SMS iyo WhatsApp",
      "Kaaliyaha AI",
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
        a: "Caddaan, EVC Plus, eDahab, ZAAD, SAHAL, JEEB, MyCash, Premier Wallet, xawilaad bangi iyo kaar, iyo habab aad adigu ku darto. Waxaad sidoo kale kala qaybin kartaa lacagta ama deyn ku qori kartaa macaamiisha aad aaminto.",
      },
      {
        q: "Yaa arki kara xogta ganacsigayga?",
        a: "Xogta ganacsi kasta waa ka gooni ganacsiyada kale, shaqaalahuna waxay arkaan kaliya waxa doorkoodu u oggol yahay.",
      },
    ],
  },
  cta: {
    title: "Ku arag Hiilsan alaabtaada",
    body: "Ballanso tijaabo gaaban. Waxaan ku tusinaa khasnadda, alaabta iyo lacagta maalinta, loo habeeyay ganacsigaaga.",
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
