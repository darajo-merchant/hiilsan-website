import type { Locale } from "./copy";

// Text for the inner pages (How it works, Features, Businesses, Pricing,
// Questions). The homepage text and the shared sections live in copy.ts.

export type PageKey = "how" | "features" | "businesses" | "pricing" | "faq" | "about" | "contact";

export const PAGE_SLUG: Record<PageKey, string> = {
  how: "how-it-works",
  features: "features",
  businesses: "businesses",
  pricing: "pricing",
  faq: "questions",
  about: "about",
  contact: "contact",
};

export function homeHref(locale: Locale) {
  return locale === "en" ? "/" : "/so/";
}

export function pageHref(locale: Locale, key: PageKey) {
  return `${homeHref(locale)}${PAGE_SLUG[key]}/`;
}

type Head = { metaTitle: string; metaDescription: string; title: string; lead: string };

type BizType = { id?: string; title: string; body: string; points: string[] };

type Pages = {
  how: Head;
  features: Head & { moreTitle: string; ownTitle: string };
  businesses: Head & { types: BizType[] };
  pricing: Head;
  faq: Head & { extra: { q: string; a: string }[] };
  about: Head & {
    why: { title: string; body: string[] };
    name: { title: string; body: string };
    values: { title: string; items: { title: string; body: string }[] };
    team: { title: string; body: string };
  };
  contact: Head & {
    whatsapp: { title: string; body: string; action: string };
    email: { title: string; body: string; action: string };
    demo: { title: string; body: string; action: string };
    language: string;
  };
  more: { features: string; businesses: string; pricing: string; faq: string; how: string };
};

const en: Pages = {
  how: {
    metaTitle: "How Hiilsan works",
    metaDescription: "Follow one real order from the waiter's phone to the till to the owner's branch total, and see how to get started with Hiilsan.",
    title: "How Hiilsan works",
    lead: "One order, followed from the table to the payment to your branch total, and what it takes to get your business started.",
  },
  features: {
    metaTitle: "Features: till, Deyn, customers, reports and receipts",
    metaDescription: "The Hiilsan till, customer credit (Deyn), CRM, sales reports, tables and receipts, stock, branches and staff roles.",
    title: "From the first order to closing time",
    lead: "See how your team takes orders, records payments and checks the day’s sales. Explore a workflow below.",
    moreTitle: "Also in Hiilsan",
    ownTitle: "What your team gets",
  },
  businesses: {
    metaTitle: "Business types: restaurants, shops, clothing, hotels and more",
    metaDescription: "Hiilsan sets itself up for cafes and restaurants, shops and supermarkets, clothing stores, hotels, laundries, repair shops and travel agencies.",
    title: "Set up for the way your business works",
    lead: "When you sign up you choose your type of business. Hiilsan then shows the screens and tools that type needs, and keeps the rest out of the way.",
    types: [
      {
        id: "restaurants",
        title: "Cafes and restaurants",
        body: "The waiter takes the order and the kitchen marks it ready. When a guest asks for the bill, the cashier can find their table in Live Orders and check what is still unpaid.",
        points: [
          "Tables and rooms, with seats and who is sitting where",
          "A waiter app that sends orders straight to the counter",
          "In the kitchen, accept a ticket, start cooking and mark it ready to serve",
          "Order ahead, with an \"I'm here\" button for the customer",
          "Meal times, including suhoor and iftar in Ramadan",
          "QR code ordering from the table",
        ],
      },
      {
        id: "shops",
        title: "Shops and supermarkets",
        body: "A till built for scanning, so a long queue moves quickly and stock stays right.",
        points: [
          "A scan-first till with a barcode scanner or the phone camera",
          "Barcode labels you can print for your own products",
          "Batches and expiry dates, with early warnings",
          "Stock that goes down with every sale",
          "Purchases from suppliers",
          "Quotations and invoices for larger customers",
        ],
      },
      {
        id: "clothing",
        title: "Clothing and boutiques",
        body: "Every item can come in sizes and colours, and you know how many of each you have.",
        points: [
          "Sizes and colours on every item",
          "Stock for each size and colour",
          "A till that filters by size and colour",
          "Returns, refunds and store credit",
        ],
      },
      {
        id: "hotels",
        title: "Hotels",
        body: "Rooms, guests and their bills in the same system as your restaurant and shop.",
        points: ["Reservations and rooms", "Guest folios that collect every charge", "Housekeeping status for each room"],
      },
      {
        title: "Laundries",
        body: "Every bag gets a ticket at the counter and a place on the board until it is collected.",
        points: ["Intake with a ticket for each order", "A board from received to ready to collected", "Payment when the customer collects"],
      },
      {
        title: "Phone and electronics repairs",
        body: "Each repair is a job with the customer's device, the fault and the price.",
        points: ["Repair jobs with the device and the fault", "A board from received to ready", "Warranty on finished repairs"],
      },
      {
        title: "Travel agencies",
        body: "Ticket sales, airline partners and cargo, with the money each partner is owed.",
        points: ["Seat sales with airline partners", "A cargo and baggage desk", "Agency documents and deposits"],
      },
    ],
  },
  pricing: {
    metaTitle: "Pricing: plans for every size of business",
    metaDescription: "Start with a free demo. Basic, Premium and Pro have everything Hiilsan does, paid monthly or yearly, and differ by how many people can sign in.",
    title: "Simple plans, everything included",
    lead: "Start with a free demo. Every paid plan has everything Hiilsan does, and you can pay monthly or yearly. The plans differ only by how many people can sign in.",
  },
  faq: {
    metaTitle: "Questions from business owners",
    metaDescription: "What you need to use Hiilsan, what happens when the internet goes down, Somali support, payments, branches and data.",
    title: "Questions from business owners",
    lead: "The things owners ask us most before they start. If yours is not here, book a demo and ask us directly.",
    extra: [
      {
        q: "Can I run more than one branch?",
        a: "Yes. Each branch has its own staff, stock and sales, and you can see one branch or all of them together.",
      },
      {
        q: "Can I print receipts?",
        a: "Yes. Hiilsan prints on 80 mm and 58 mm receipt printers, and every receipt has a QR code for a digital copy.",
      },
      {
        q: "Can customers buy on credit?",
        a: "Yes. Deyn keeps each customer's balance, limit and due date, and you can send them a statement or a reminder.",
      },
    ],
  },
  about: {
    metaTitle: "About Hiilsan",
    metaDescription: "Why Hiilsan exists, what the name means and what we hold to: a business system built for Somali cafes, restaurants and shops.",
    title: "Built for the way Somali businesses work",
    lead: "Hiilsan started at the counter of cafes and restaurants, where sales, payments and Deyn were kept in notebooks, phones and memory. We built one system that keeps all of it in order.",
    why: {
      title: "Why we built Hiilsan",
      body: [
        "Most of the businesses around us take money in many ways: cash, EVC Plus, eDahab, ZAAD and more. Customers buy on Deyn. Staff change shifts. At the end of the day the owner still has to work out what was sold, who paid and what is owed.",
        "The tools on the market were built for other countries. They did not know our payment methods, did not speak Somali and stopped when the internet did. So we built Hiilsan around the way a Somali counter really works, starting with cafes and restaurants and growing from there.",
      ],
    },
    name: {
      title: "What the name means",
      body: "Hiil means support in Somali. That is the job: to support the people who run a business, not to give them more work.",
    },
    values: {
      title: "What we hold to",
      items: [
        { title: "Made for the counter", body: "Every screen is tested against a busy hour. If it slows a cashier or a waiter down, it changes." },
        { title: "Your records are yours", body: "Each business's data is kept apart from every other, and staff see only what their role allows." },
        { title: "It keeps working", body: "The till keeps taking sales when the internet drops and catches up when it is back." },
        { title: "In your language", body: "Every screen is in English and Somali, and each person chooses their own." },
      ],
    },
    team: {
      title: "Who builds it",
      body: "Hiilsan is built by a small team led by its founder, Shuceyb Ali Abdinor. We set up every new business with the owner and stay on hand after it goes live.",
    },
  },
  contact: {
    metaTitle: "Contact Hiilsan",
    metaDescription: "Talk to the Hiilsan team on WhatsApp or by email, or book a demo for your business.",
    title: "Talk to us",
    lead: "Questions about Hiilsan, pricing or setting up your business? Message us and a person from our team will answer.",
    whatsapp: { title: "WhatsApp", body: "The quickest way to reach us. Send a message or a voice note.", action: "Message us on WhatsApp" },
    email: { title: "Email", body: "For longer questions, documents or anything you want in writing.", action: "Send an email" },
    demo: { title: "Book a demo", body: "See Hiilsan set up with your own menu or products.", action: "Book a demo" },
    language: "We answer in Somali and English.",
  },
  more: {
    features: "See all features",
    businesses: "See every business type",
    pricing: "See plans and prices",
    faq: "See all questions",
    how: "See how it works",
  },
};

const so: Pages = {
  how: {
    metaTitle: "Sida Hiilsan u shaqeeyo",
    metaDescription: "La soco hal dalab oo dhab ah, telefoonka adeegaha ilaa khasnadda ilaa wadarta laanta milkiilaha, iyo sida aad ku bilaabi karto Hiilsan.",
    title: "Sida Hiilsan u shaqeeyo",
    lead: "Hal dalab oo laga raacayo miiska ilaa lacag-bixinta ilaa wadarta laantaada, iyo waxa looga baahan yahay in ganacsigaagu bilaabo.",
  },
  features: {
    metaTitle: "Waxa uu qabto: khasnad, deyn, macaamiil, warbixinno iyo rasiidyo",
    metaDescription: "Khasnadda Hiilsan, deynta macaamiisha, CRM, warbixinnada iibka, miisaska iyo rasiidyada, kaydka, laamaha iyo doorarka shaqaalaha.",
    title: "Laga bilaabo dalabka koowaad ilaa waqtiga xiritaanka",
    lead: "Eeg sida shaqaalahaagu u qaadaan dalabyada, u diiwaangeliyaan lacagta oo ay u hubiyaan iibka maalinta.",
    moreTitle: "Sidoo kale Hiilsan",
    ownTitle: "Waxa shaqaalahaagu helaan",
  },
  businesses: {
    metaTitle: "Noocyada ganacsiga: makhaayado, dukaamo, dharka, hoteello iyo kuwo kale",
    metaDescription: "Hiilsan wuxuu isu habeeyaa kafateeriyada iyo makhaayadaha, dukaamada iyo suuqyada waaweyn, dukaamada dharka, hoteellada, dhaqaalaha dharka, dayactirka iyo safarka.",
    title: "Loo habeeyay sida ganacsigaagu u shaqeeyo",
    lead: "Marka aad is diiwaangeliso waxaad doorataa nooca ganacsigaaga. Hiilsan wuxuu markaas ku tusaa shaashadaha iyo qalabka uu noocaasi u baahan yahay, inta kalena wuu ka fogeeyaa.",
    types: [
      {
        id: "restaurants",
        title: "Kafateeriyo iyo makhaayado",
        body: "Adeeguhu dalabka ayuu qaadaa, jikaduna waxay calaamadisaa marka cuntadu diyaar tahay. Marka martidu biilka codsato, khasnajigu miiska ayuu ka heli karaa liiska dalabyada socda, wuxuuna hubin karaa lacagta weli lagu leeyahay.",
        points: [
          "Miisas iyo qolal, kuraasta iyo cidda meel kasta fadhida",
          "App adeege oo dalabka si toos ah khasnadda ugu dira",
          "Shaqaalaha jikadu dalabka way aqbalaan, karinta ayay bilaabaan, dabadeedna waxay calaamadiyaan in cuntadu diyaar tahay",
          "Dalab hore, iyo badhan \"Waan imid\" oo macmiilka ah",
          "Waqtiyada cuntada, oo ay ku jiraan suxuurka iyo afurka Ramadaanka",
          "Dalab QR code ah oo miiska laga sameeyo",
        ],
      },
      {
        id: "shops",
        title: "Dukaamo iyo suuqyo waaweyn",
        body: "Khasnad loogu talagalay iskaanka, si safka dheer u dhaqso u socdo kaydkuna u saxnaado.",
        points: [
          "Khasnad iskaan ku bilaabata, iskaanar ama kaamirada telefoonka",
          "Calaamadaha barcode-ka oo aad u daabici karto alaabtaada",
          "Dufcadaha iyo taariikhda dhicitaanka, digniin hore leh",
          "Kayd hoos u dhaca iib kasta",
          "Iibsiga alaab-qeybiyeyaasha",
          "Qiimeyn iyo qaansheegaad macaamiisha waaweyn",
        ],
      },
      {
        id: "clothing",
        title: "Dhar iyo bootiigyo",
        body: "Shay kasta wuxuu yeelan karaa cabbirro iyo midabyo, waxaadna ogtahay inta mid kasta kuu taal.",
        points: [
          "Cabbirro iyo midabyo shay kasta",
          "Kayd cabbir iyo midab kasta",
          "Khasnad ku kala sooca cabbirka iyo midabka",
          "Soo celin, lacag celin iyo deyn dukaan",
        ],
      },
      {
        id: "hotels",
        title: "Hoteello",
        body: "Qolalka, martida iyo biilashooda isla nidaamka makhaayaddaada iyo dukaankaaga.",
        points: ["Ballan iyo qolal", "Xisaabta martida oo ururisa kharash kasta", "Xaaladda nadiifinta qol kasta"],
      },
      {
        title: "Dhaqaalaha dharka (laundry)",
        body: "Bac kasta waxay khasnadda ka helaysaa tigidh iyo meel looxa ah ilaa laga qaado.",
        points: ["Qaadasho tigidh leh dalab kasta", "Loox: la helay, diyaar, la qaaday", "Lacag-bixin marka macmiilku qaado"],
      },
      {
        title: "Dayactirka telefoonada iyo qalabka elektaroonigga",
        body: "Dayactir kasta waa shaqo leh qalabka macmiilka, cilladda iyo qiimaha.",
        points: ["Shaqooyin dayactir oo leh qalabka iyo cilladda", "Loox: la helay ilaa diyaar", "Dammaanad dayactirka la dhammeeyay"],
      },
      {
        title: "Wakaaladaha safarka",
        body: "Iibka tigidhada, la-hawlgalayaasha diyaaradaha iyo xamuulka, iyo lacagta la-hawlgale kasta lagu leeyahay.",
        points: ["Iibka kuraasta la-hawlgalayaasha diyaaradaha", "Miiska xamuulka iyo shandadaha", "Dukumentiyada wakaaladda iyo dhigaalka"],
      },
    ],
  },
  pricing: {
    metaTitle: "Qiimaha: qorshayaal ganacsi kasta",
    metaDescription: "Ku bilow bandhig bilaash ah. Basic, Premium iyo Pro waxay leeyihiin wax kasta oo Hiilsan qabto, bil kasta ama sanadkii ayaa la bixin karaa.",
    title: "Qorshayaal fudud, wax walba ku jiraan",
    lead: "Ku bilow bandhig bilaash ah. Qorshe kasta oo lacag leh wuxuu leeyahay wax kasta oo Hiilsan qabto, bil kasta ama sanadkii ayaad bixin kartaa. Qorshayaashu waxay ku kala duwan yihiin oo keliya inta qof ee geli karta.",
  },
  faq: {
    metaTitle: "Su'aalaha milkiilayaasha ganacsiga",
    metaDescription: "Waxa aad u baahan tahay si aad u isticmaasho Hiilsan, marka internetku go'o, Af-Soomaali, lacag-bixinta, laamaha iyo xogta.",
    title: "Su'aalaha milkiilayaasha ganacsiga",
    lead: "Waxyaabaha milkiilayaashu inta badan na weydiiyaan ka hor intaysan bilaabin. Haddii taadu aysan halkan ku jirin, codso bandhig oo si toos ah noo weydii.",
    extra: [
      {
        q: "Ma maamuli karaa in ka badan hal laan?",
        a: "Haa. Laan kasta waxay leedahay shaqaale, kayd iyo iib u gaar ah, waxaadna arki kartaa hal laan ama dhammaantood.",
      },
      {
        q: "Ma daabici karaa rasiidyo?",
        a: "Haa. Hiilsan wuxuu ku daabacaa daabacayaasha rasiidka 80 mm iyo 58 mm, rasiid kastana wuxuu leeyahay QR code nuqul dijitaal ah.",
      },
      {
        q: "Macaamiishu ma ku iibsan karaan deyn?",
        a: "Haa. Deyntu waxay haysaa haraaga, xadka iyo taariikhda bixinta macmiil kasta, waxaadna u diri kartaa warbixin ama xusuusin.",
      },
    ],
  },
  about: {
    metaTitle: "Ku saabsan Hiilsan",
    metaDescription: "Sababta Hiilsan u jiro, waxa magacu macnihiisu yahay iyo waxa aan ku taagan nahay: nidaam ganacsi oo loogu talagalay kafateeriyada, makhaayadaha iyo dukaamada Soomaaliyeed.",
    title: "Loo dhisay sida ganacsiga Soomaalidu u shaqeeyo",
    lead: "Hiilsan wuxuu ka bilaabmay khasnadda kafateeriyada iyo makhaayadaha, halkaas oo iibka, lacag-bixinta iyo deynta lagu hayn jiray buugaag, telefoono iyo xusuus. Waxaan dhisnay hal nidaam oo dhammaan si habsami ah u haya.",
    why: {
      title: "Sababta aan u dhisnay Hiilsan",
      body: [
        "Inta badan ganacsiyada nagu xeeran lacagta siyaabo badan ayay ku qaataan: lacag caddaan ah, EVC Plus, eDahab, ZAAD iyo kuwo kale. Macaamiishu deyn ayay ku iibsadaan. Shaqaaluhu way isbeddelaan. Dhammaadka maalinta milkiiluhu weli waa inuu xisaabiyaa waxa la iibiyay, cidda bixisay iyo waxa lagu leeyahay.",
        "Qalabka suuqa yaal waxaa loo sameeyay waddamo kale. Ma aqoonin hababkeena lacag-bixinta, Af-Soomaali kuma hadlin, wayna istaageen marka internetku go'o. Sidaas darteed waxaan Hiilsan u dhisnay sida khasnad Soomaaliyeed dhab ahaan u shaqeyso, annagoo ka bilaabay kafateeriyada iyo makhaayadaha.",
      ],
    },
    name: {
      title: "Waxa magacu macnihiisu yahay",
      body: "Hiil waa taageero. Taasi waa shaqadeenna: inaan taageerno dadka ganacsiga wada, ee aynaan shaqo dheeraad ah u keenin.",
    },
    values: {
      title: "Waxa aan ku taagan nahay",
      items: [
        { title: "Loo sameeyay khasnadda", body: "Shaashad kasta waxaa lagu tijaabiyaa saacad mashquul ah. Haddii ay khasnajiga ama adeegaha gaabiso, waa la beddelaa." },
        { title: "Diiwaannadaadu adiga ayay kuu gaar yihiin", body: "Xogta ganacsi kasta waa laga sooca ganacsi kasta oo kale, shaqaaluhuna waxay arkaan oo keliya waxa doorkoodu u oggol yahay." },
        { title: "Wuu sii shaqeeyaa", body: "Khasnaddu iibka way sii qaadaa marka internetku go'o, wayna la qabsataa marka uu soo laabto." },
        { title: "Luqaddaada", body: "Shaashad kasta waxay ku jirtaa Ingiriis iyo Af-Soomaali, qof walbana kan uu doorto." },
      ],
    },
    team: {
      title: "Cidda dhisaysa",
      body: "Hiilsan waxaa dhisa koox yar oo uu hoggaamiyo aasaasaha, Shuceyb Ali Abdinor. Ganacsi kasta oo cusub waxaan la dejinaa milkiilaha, waxaanan diyaar u nahay kadib markuu bilaabo.",
    },
  },
  contact: {
    metaTitle: "La xiriir Hiilsan",
    metaDescription: "Kala hadal kooxda Hiilsan WhatsApp ama email, ama codso bandhig ganacsigaaga.",
    title: "Nala soo xiriir",
    lead: "Su'aal ma ka qabtaa Hiilsan, qiimaha ama dejinta ganacsigaaga? Noo soo dir fariin, qof kooxdeena ka mid ah ayaa kuu jawaabaya.",
    whatsapp: { title: "WhatsApp", body: "Habka ugu dhaqsaha badan ee aad nagu heli karto. Soo dir fariin ama cod.", action: "Nagu soo qor WhatsApp" },
    email: { title: "Email", body: "Su'aalaha dheer, dukumentiyada ama wax kasta oo aad qoraal ku rabto.", action: "Soo dir email" },
    demo: { title: "Codso bandhig", body: "Arag Hiilsan oo lagu dejiyay menuga ama alaabtaada.", action: "Codso bandhig" },
    language: "Waxaan ku jawaabnaa Af-Soomaali iyo Ingiriis.",
  },
  more: {
    features: "Arag waxa uu qabto oo dhan",
    businesses: "Arag nooc kasta oo ganacsi",
    pricing: "Arag qorshayaasha iyo qiimaha",
    faq: "Arag su'aalaha oo dhan",
    how: "Arag sida uu u shaqeeyo",
  },
};

export const pages: Record<Locale, Pages> = { en, so };
