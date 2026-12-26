import type { Locale } from "./copy";

// Text for the inner pages (How it works, Features, Businesses, Pricing,
// Questions). The homepage text and the shared sections live in copy.ts.

export type PageKey = "how" | "features" | "businesses" | "pricing" | "faq" | "about" | "contact" | "status" | "trust";

export const PAGE_SLUG: Record<PageKey, string> = {
  how: "how-it-works",
  features: "features",
  businesses: "businesses",
  pricing: "pricing",
  faq: "questions",
  about: "about",
  contact: "contact",
  status: "status",
  trust: "trust",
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
    story: { title: string; chapters: { title: string; moment: string; body: string[] }[]; quote: string; quoteBy: string };
    name: { title: string; parts: { word: string; meaning: string }[]; body: string };
    values: { title: string; items: { title: string; body: string }[] };
    founder: { title: string; body: string[] };
    next: { title: string; body: string };
  };
  status: Head;
  trust: Head & {
    items: { title: string; body: string }[];
    see: { title: string } & Record<"status" | "news" | "help" | "privacy", { label: string; body: string }>;
  };
  contact: Head & {
    whatsapp: { title: string; body: string; action: string };
    email: { title: string; body: string; action: string };
    demo: { title: string; body: string; action: string };
    language: string;
  };
  more: { features: string; businesses: string; pricing: string; faq: string; how: string; trust: string };
};

const en: Pages = {
  how: {
    metaTitle: "How Hiilsan works",
    metaDescription: "How to get started with Hiilsan: book a demo, see it with your own products, set it up with our team and start selling.",
    title: "How Hiilsan works",
    lead: "Four steps from your first call to your first sale. We do the setup with you.",
  },
  features: {
    metaTitle: "Features: till, Deyn, customers, reports and receipts",
    metaDescription: "The Hiilsan till, customer credit (Deyn), CRM, sales reports, tables and receipts, stock, branches and staff roles.",
    title: "From the first order to closing time",
    lead: "The tools your team uses every day, and what your customers see on their phones.",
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
        body: "See every table, who is sitting there and what is still unpaid.",
        points: [
          "Tables and rooms, with seats and who is sitting where",
          "A waiter app that sends orders straight to the counter",
          "QR code ordering from the table, and order ahead",
          "Meal times, including suhoor and iftar in Ramadan",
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
          "Purchases from suppliers",
          "Quotations and invoices for larger customers",
        ],
      },
      {
        id: "clothing",
        title: "Clothing and boutiques",
        body: "Every item can come in sizes and colours, and you know how many of each you have.",
        points: [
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
        points: ["A board from received to ready to collected", "Payment when the customer collects"],
      },
      {
        title: "Phone and electronics repairs",
        body: "Each repair is a job with the customer's device, the fault and the price.",
        points: ["A board from received to ready", "Warranty on finished repairs"],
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
    metaDescription: "Hiilsan plans grow with your business: Basic for up to 2 branches, Premium for up to 10 with the AI assistant, Pro for unlimited branches. Start with a free demo.",
    title: "Plans that grow with your business",
    lead: "Start with what you need today. Each plan adds more branches and more tools as you grow. Pay monthly or yearly, and start with a free demo.",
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
    metaDescription: "The story behind Hiilsan: an idea that started with one problem, a bill written in a notebook when the network went down.",
    title: "The story behind Hiilsan",
    lead: "An idea that started with one problem: a bill written in a notebook on the day the network went down.",
    story: {
      title: "How it happened",
      chapters: [
        {
          title: "An ordinary lunch",
          moment: "It started with an ordinary lunch.",
          body: [
            "One day, I was eating at a restaurant when the telecom network went down. Mobile money stopped working, and with it every payment in the room. The cashier stayed calm. They opened a notebook, asked for my name, and wrote it down. \"Pay us later,\" they said.",
            "Nobody called to remind me. Weeks later I remembered on my own, went back, paid, and watched them cross my name off the page.",
            "It seemed like a small thing. But walking out, I kept asking myself one question: what if I had forgotten? The restaurant would never have known. My bill, and every other bill on that page, depended on someone's memory.",
            "That was the problem. When payment depends on the network, the business's records depend on luck.",
          ],
        },
        {
          title: "One problem, many forms",
          moment: "Once I'd seen it, I saw it everywhere.",
          body: [
            "Regular customers at many restaurants ate there every day and paid at the end of the month. The cashier kept those balances on paper. Then an electrical fire would break out, and months of records, along with the money owed, would turn to dust in an afternoon.",
            "At cafe counters, cashiers confirmed mobile payments by asking for the last few digits of the customer's phone number. When the same customer came back the next day, there was no record of them at all. Even when a number was written down, nothing showed which telecom it belonged to, in a country with several.",
            "A notebook at a restaurant, a credit book lost in a fire, a cafe guessing from four digits. They looked like different problems. They were the same one: businesses had no reliable way to keep their own records.",
          ],
        },
        {
          title: "Testing the idea",
          moment: "I didn't want to build on a feeling, or alone.",
          body: [
            "This is where Hiilsan stopped being one person's idea. Before writing any code, we went and listened. We met business owners, supervisors and managers and asked how they kept track of sales, credit and customers.",
            "Some used large international systems and found them hard to understand. Their staff needed training courses just to get started. Others had local systems that didn't fit how they worked, or stopped without warning and kept repeating the same faults. Many had no system at all, only notebooks, receipts and memory.",
            "That settled it for us. The problem wasn't mine alone. It was real, it was common, and the tools on the market weren't solving it.",
          ],
        },
        {
          title: "Five months of building",
          moment: "Much of it failed. We kept going.",
          body: [
            "The first version took more than five months. We'd build a part, test it against what owners had told us, find where it fell short, and start again. There were late nights and setbacks, and more than one moment when stopping would have been easier.",
            "What kept us going was the question that began it all. When the network drops and a customer is standing at the counter, what does the cashier need? Every decision came back to that.",
          ],
        },
        {
          title: "A name with a purpose",
          moment: "Good support, in one word.",
          body: [
            "The system needed a name that was short, simple and easy to say. We brainstormed, built moodboards and filled pages with notes.",
            "Then one word stood out. Hiilsan. In Somali, hiil means support and help, and san means good, well, better. It described exactly what we wanted the product to be for the people relying on it.",
            "The brand got the same care. We started with a brand brief, then sketched, mind-mapped and explored many versions of the mark. We tested each against the five pillars of brand identity and shared the strongest with friends and colleagues. The mark that survived is the one you see today.",
          ],
        },
        {
          title: "The answer to one problem",
          moment: "The network still goes down. The record doesn't.",
          body: [
            "The till keeps working offline. An unpaid bill is saved to the customer's account with their name and full phone number, and the system knows which telecom that number belongs to.",
            "Monthly credit has a limit and a due date instead of a line in a notebook. Records are backed up, so a fire can't erase them.",
            "It all began with my name written in a notebook, on a day when one cashier had no better option. Hiilsan is the better option we built.",
          ],
        },
      ],
      quote: "My idea wasn't a guess. I saw the problem myself, then we checked it with the people who deal with it every day.",
      quoteBy: "Shuceyb Ali Abdinor, founder",
    },
    name: {
      title: "What the name means",
      parts: [
        { word: "Hiil", meaning: "support, help" },
        { word: "San", meaning: "good, well, better" },
      ],
      body: "Helping the people who run a business work better is still the test for every screen we build.",
    },
    values: {
      title: "What we hold to",
      items: [
        { title: "Made for the counter", body: "Every screen is tested against a busy hour. If it slows a cashier or a waiter down, it changes." },
        { title: "Your records are safe", body: "Each business's data is kept apart from every other, backed up every few minutes, and staff see only what their role allows." },
        { title: "It keeps working", body: "The till keeps taking sales when the internet drops and catches up when it is back." },
        { title: "In your language", body: "Every screen is in English and Somali, and each person chooses their own." },
      ],
    },
    founder: {
      title: "The team behind Hiilsan",
      body: [
        "Hiilsan is built by a team that knows how Somali businesses work. We design the system, build it, set it up with each business and stay with you after you go live. When something needs fixing, a person on our team answers.",
        "We don't build it alone. The owners, supervisors and managers who gave us their time decided what each screen does. The businesses using Hiilsan tell us what slows them down, and we change it.",
        "Our size is an advantage for you. When you message Hiilsan on WhatsApp, you reach the people who build it, not a call centre, and what you tell us can be in the next update.",
      ],
    },
    next: {
      title: "Where we're going",
      body: "We're starting with cafes and restaurants, then shops, hotels and the other businesses Hiilsan already runs. As more businesses join, the team grows with them, starting with setup and support. The goal stays simple: a system any business can trust at closing time, wherever the power and the network are unreliable.",
    },
  },
  trust: {
    metaTitle: "Trust and safety",
    metaDescription: "How Hiilsan looks after your business records: who can see them, how they are copied, and what happens if you leave.",
    title: "How we look after your records",
    lead: "Your sales, stock and customer credit are the memory of your business. This is how we take care of them.",
    items: [
      {
        title: "Your records belong to you",
        body: "Everything you record is owned by your business. We do not sell it and we do not use it for advertising."
      },
      {
        title: "Kept apart from other businesses",
        body: "No other business can see your records. Inside yours, each person sees what their role and branch allow. If our support team opens your account to help you, that is recorded."
      },
      {
        title: "Changes are recorded",
        body: "We keep a list of sign-ins and changes to records, with the name and the time, for 12 months. Nobody can edit that list from the app."
      },
      {
        title: "Passwords stay secret",
        body: "We store passwords and till PINs in a form that cannot be turned back, so our own team cannot read them. Repeated wrong passwords pause the sign-in."
      },
      {
        title: "Copies are made all day",
        body: "Your records are copied to a second place every few minutes. A restore test runs every month to check that the copies work."
      },
      {
        title: "The till keeps selling without internet",
        body: "If the connection drops, a till that is already open keeps selling. The sales are sent when the internet is back."
      },
      {
        title: "You can take your records with you",
        body: "If you close your account, you can still get a copy of your records for 90 days. After that we delete them, except what the law says must be kept."
      },
      {
        title: "We tell you when something goes wrong",
        body: "No system is perfect. If a security problem affects your records, we tell you without delay and help you deal with it."
      }
    ],
    see: {
      title: "See for yourself",
      status: {
        label: "System status",
        body: "Whether Hiilsan is working right now."
      },
      news: {
        label: "What's new",
        body: "What we have added and improved."
      },
      help: {
        label: "Help articles",
        body: "How to do the everyday things, step by step."
      },
      privacy: {
        label: "Privacy policy",
        body: "What we keep, why, and who else sees it."
      }
    }
  },
  status: {
    metaTitle: "System status",
    metaDescription: "See if Hiilsan is working right now.",
    title: "System status",
    lead: "See if Hiilsan is working right now.",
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
    trust: "How we look after your records",
  },
};

const so: Pages = {
  how: {
    metaTitle: "Sida Hiilsan u shaqeeyo",
    metaDescription: "Sida aad ku bilaabi karto Hiilsan: ballanso tijaabo, ku arag alaabtaada, kooxdayada la deji, kadibna iibka bilow.",
    title: "Sida Hiilsan u shaqeeyo",
    lead: "Afar tallaabo, laga bilaabo wicitaanka ugu horreeya ilaa iibka ugu horreeya. Dejinta waan kula qabanaynaa.",
  },
  features: {
    metaTitle: "Waxa uu qabto: khasnad, deyn, macaamiil, warbixinno iyo rasiidyo",
    metaDescription: "Khasnadda Hiilsan, deynta macaamiisha, CRM, warbixinnada iibka, miisaska iyo rasiidyada, kaydka, laamaha iyo doorarka shaqaalaha.",
    title: "Laga bilaabo dalabka koowaad ilaa waqtiga xiritaanka",
    lead: "Qalabka shaqaalahaagu maalin kasta isticmaalo, iyo waxa macaamiishaadu ku arkaan telefoonkooda.",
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
        body: "Arag miis kasta, cidda fadhida iyo lacagta weli aan la bixin.",
        points: [
          "Miisas iyo qolal, kuraasta iyo cidda meel kasta fadhida",
          "App adeege oo dalabka si toos ah khasnadda ugu dira",
          "Dalab QR code ah oo miiska laga sameeyo, iyo dalab hore",
          "Waqtiyada cuntada, oo ay ku jiraan suxuurka iyo afurka Ramadaanka",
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
          "Iibsiga alaab-qeybiyeyaasha",
          "Qiimeyn iyo qaansheegaad macaamiisha waaweyn",
        ],
      },
      {
        id: "clothing",
        title: "Dhar iyo bootiigyo",
        body: "Shay kasta wuxuu yeelan karaa cabbirro iyo midabyo, waxaadna ogtahay inta mid kasta kuu taal.",
        points: [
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
        points: ["Loox: la helay, diyaar, la qaaday", "Lacag-bixin marka macmiilku qaado"],
      },
      {
        title: "Dayactirka telefoonada iyo qalabka elektaroonigga",
        body: "Dayactir kasta waa shaqo leh qalabka macmiilka, cilladda iyo qiimaha.",
        points: ["Loox: la helay ilaa diyaar", "Dammaanad dayactirka la dhammeeyay"],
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
    metaDescription: "Qorshayaasha Hiilsan way la koraan ganacsigaaga: Basic ilaa 2 laamood, Premium ilaa 10 oo leh kaaliyaha AI, Pro laamo aan xad lahayn. Ku bilow bandhig bilaash ah.",
    title: "Qorshayaal la kora ganacsigaaga",
    lead: "Ku bilow waxa aad maanta u baahan tahay. Qorshe kasta wuxuu ku darayaa laamo iyo qalab badan marka aad korto. Bil kasta ama sanadkii bixi, kuna bilow bandhig bilaash ah.",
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
    metaDescription: "Sheekada Hiilsan: fikrad ka bilaabatay hal dhibaato, biil buug lagu qoray maalintii shabakaddu go'day.",
    title: "Sheekada Hiilsan",
    lead: "Fikrad ka bilaabatay hal dhibaato: biil buug lagu qoray maalintii shabakaddu go'day.",
    story: {
      title: "Sida ay u dhacday",
      chapters: [
        {
          title: "Qado caadi ah",
          moment: "Waxay ka bilaabatay qado caadi ah.",
          body: [
            "Maalin maalmaha ka mid ah, makhaayad ayaan wax ka cunayay markii shabakadda isgaarsiintu go'day. Lacagta mobilku way istaagtay, lacag-bixin kasta oo qolka ka dhacaysayna way la istaagtay. Khasnajigu wuu degganaa. Buug ayuu furay, magacayga ayuu i weydiiyay, wuuna qoray. \"Mar dambe noo keen,\" ayuu yiri.",
            "Cidna iima soo wacin si ay ii xusuusiso. Toddobaadyo kadib anigaa iska xusuustay, dib u laabtay, bixiyay, waxaanan arkay iyagoo magacayga bogga ka tirtiraya.",
            "Wax yar ayay u ekayd. Laakiin anigoo baxaya, hal su'aal ayaan iska weydiinayay: haddii aan illoobi lahaa? Makhaayaddu weligeed ma ogaateen. Biilkayga, iyo biil kasta oo boggaas ku qornaa, waxay ku xirnaayeen xusuusta qof.",
            "Taasi ayay ahayd dhibaatada. Marka lacag-bixintu ku xiran tahay shabakadda, diiwaannada ganacsiguna waxay ku xiran yihiin nasiib.",
          ],
        },
        {
          title: "Hal dhibaato, qaabab badan",
          moment: "Markii aan arkay, meel walba ayaan ku arkay.",
          body: [
            "Macaamiil joogto ah ayaa makhaayado badan maalin walba wax ka cuni jiray, bisha dhammaadkeedna bixin jiray. Khasnajigu haraagaas warqad ayuu ku hayn jiray. Kadib dab koronto ayaa kici jiray, diiwaanno bilo ah iyo lacagtii lagu lahaana galab keliya ayay dambas noqon jireen.",
            "Khasnadaha kafateeriyada, khasnajiyadu lacag-bixinta mobilka waxay ku hubin jireen lambarrada ugu dambeeya ee telefoonka macmiilka. Marka isla macmiilkaasi maalinta xigta soo laabto, diiwaan uga ma jirin. Xitaa marka lambar la qoro, ma muuqan shirkadda isgaarsiinta uu ka tirsan yahay, dal ay shirkado badan ku jiraan.",
            "Buug makhaayad ku jira, buug deyn oo dab ku lumay, kafateeriya ka male-awaalaysa afar lambar. Waxay u ekaayeen dhibaatooyin kala duwan. Waxay ahaayeen isku mid: ganacsiyadu ma haysan hab lagu kalsoonaan karo oo ay diiwaannadooda ku hayaan.",
          ],
        },
        {
          title: "Hubinta fikradda",
          moment: "Ma rabin inaan dareen ku dhiso, ama keligay.",
          body: [
            "Halkan ayay Hiilsan ka joogsatay inay noqoto fikrad hal qof. Intaanan wax kood ah qorin, waan tagnay oo dhegaysanay. Waxaan la kulannay milkiilayaal ganacsi, kormeerayaal iyo maareeyayaal, waxaanan weydiinnay sida ay ula socdaan iibka, deynta iyo macaamiisha.",
            "Qaar waxay isticmaalayeen nidaamyo caalami ah oo waaweyn, way ku adkaayeen in la fahmo. Shaqaalahoodu koorsooyin ayay u baahdeen si ay u bilaabaan oo keliya. Qaar kale waxay haysteen nidaamyo maxalli ah oo aan ku habboonayn sida ay u shaqeeyaan, ama istaaga iyadoon digniin jirin oo isla cilladaha ku celceliya. Qaar badan nidaam ma haysan, buugaag, rasiidyo iyo xusuus mooyee.",
            "Taasi ayaa noo xaqiijisay. Dhibaatadu aniga oo keliya ma ahayn. Run bay ahayd, way baahsanayd, qalabka suuqa yaallana ma xallinayn.",
          ],
        },
        {
          title: "Shan bilood oo dhisid",
          moment: "Wax badan ayaa fashilmay. Waan sii soconnay.",
          body: [
            "Nuqulkii ugu horreeyay wuxuu qaatay in ka badan shan bilood. Qayb ayaan dhisi jirnay, ku tijaabin jirnay wixii milkiilayaashu noo sheegeen, arki jirnay meesha ay ka gaabinayso, dibna u bilaabi jirnay. Waxaa jiray habeenno dheer iyo dib-u-dhac, iyo in ka badan hal mar oo joojintu fududaan lahayd.",
            "Waxa na sii waday waa su'aashii wax walba ka bilaabatay. Marka shabakaddu go'do oo macmiil khasnadda taagan yahay, maxay khasnajigu u baahan yahay? Go'aan kasta halkaas ayuu ku noqday.",
          ],
        },
        {
          title: "Magac ujeeddo leh",
          moment: "Taageero wanaagsan, hal eray.",
          body: [
            "Nidaamku wuxuu u baahday magac gaaban, fudud oo sahlan in la dhaho. Fikrado ayaan soo ururinnay, sawir-ururin ayaan samaynay, bogagna qoraallo ayaan ka buuxinnay.",
            "Kadib hal eray ayaa soo baxay. Hiilsan. Af Soomaaliga, hiil waa taageero iyo caawimo, san waa wanaagsan, fiican, ka wanaagsan. Wuxuu si sax ah u sharxay waxa aan rabnay in badeecadu u noqoto dadka ku tiirsan.",
            "Summaddu isla daryeelkaas ayay heshay. Waxaan ku bilownay brief summadeed, kadib sawir gacmeed, khariidado fikradeed iyo noocyo badan oo astaanta ah. Mid kasta waxaan ku cabbirnay shanta tiir ee aqoonsiga summadda, kuwa ugu xoogga badanna waxaan la wadaagnay saaxiibbo iyo asxaab. Astaanta badbaaday waa tan aad maanta aragto.",
          ],
        },
        {
          title: "Jawaabta hal dhibaato",
          moment: "Shabakaddu weli way go'daa. Diiwaanku ma go'o.",
          body: [
            "Khasnaddu way sii shaqaysaa iyadoon internet jirin. Biil aan la bixin wuxuu galaa xisaabta macmiilka oo leh magaciisa iyo lambarkiisa oo dhan, nidaamkuna wuu garanayaa shirkadda isgaarsiinta uu lambarkaasi ka tirsan yahay.",
            "Deynta bishu waxay leedahay xad iyo taariikh bixin, halkii ay xariiq buug ku jira ahaan lahayd. Diiwaannada kayd ayaa laga sameeyaa, si dab aanu u tirtirin.",
            "Wax walba waxay ka bilaabmeen magacayga oo buug ku qoran, maalin aan khasnajigu haysan doorasho ka wanaagsan. Hiilsan waa doorashadaas ka wanaagsan ee aan dhisnay.",
          ],
        },
      ],
      quote: "Fikradaydu male ma ahayn. Dhibaatada anigaa arkay, kadibna waxaan ku hubinnay dadka maalin kasta la kulma.",
      quoteBy: "Shuceyb Ali Abdinor, aasaasaha",
    },
    name: {
      title: "Waxa magacu macnihiisu yahay",
      parts: [
        { word: "Hiil", meaning: "taageero, caawimaad" },
        { word: "San", meaning: "wanaagsan, fiican" },
      ],
      body: "In la caawiyo dadka ganacsiga wada si ay si fiican u shaqeeyaan ayaa weli ah imtixaanka shaashad kasta oo aan dhisno.",
    },
    values: {
      title: "Waxa aan ku taagan nahay",
      items: [
        { title: "Loo sameeyay khasnadda", body: "Shaashad kasta waxaa lagu tijaabiyaa saacad mashquul ah. Haddii ay khasnajiga ama adeegaha gaabiso, waa la beddelaa." },
        { title: "Diiwaannadaadu way ammaan yihiin", body: "Xogta ganacsi kasta waa laga sooca kuwa kale, dhowr daqiiqo kasta ayaa kayd laga sameeyaa, shaqaaluhuna waxay arkaan oo keliya waxa doorkoodu u oggol yahay." },
        { title: "Wuu sii shaqeeyaa", body: "Khasnaddu iibka way sii qaadaa marka internetku go'o, wayna la qabsataa marka uu soo laabto." },
        { title: "Luqaddaada", body: "Shaashad kasta waxay ku jirtaa Ingiriis iyo Af-Soomaali, qof walbana kan uu doorto." },
      ],
    },
    founder: {
      title: "Kooxda ka dambaysa Hiilsan",
      body: [
        "Hiilsan waxaa dhisa koox garanaysa sida ganacsiyada Soomaaliyeed u shaqeeyaan. Annagaa naqshadeyna nidaamka, dhisna, ganacsi kasta la dejina, lagana la joognaa markaad bilowdo kadib. Marka wax hagaajin u baahdo, qof kooxdayada ka mid ah ayaa kuu jawaaba.",
        "Keligeen ma dhisno. Milkiilayaasha, kormeerayaasha iyo maareeyayaasha waqtigooda na siiyay ayaa go'aamiyay waxa shaashad kastaa qabato. Ganacsiyada isticmaala Hiilsan ayaa noo sheega waxa hakiya, annaguna waan beddelnaa.",
        "Cabbirkayagu faa'iido ayuu kuu leeyahay. Markaad Hiilsan WhatsApp ugu qorto, waxaad la xiriirtaa dadka dhisa, ma aha xarun wicitaan, waxaad noo sheegtana waxay geli kartaa cusboonaysiinta xigta.",
      ],
    },
    next: {
      title: "Halka aan u socono",
      body: "Marka ganacsiyo badan ku soo biiraan, kooxdu way la kortaa, laga bilaabo dejinta iyo taageerada. Waxaan ka bilaabaynaa kafateeriyada iyo makhaayadaha, kadibna dukaamada, hoteellada iyo ganacsiyada kale ee Hiilsan horey u maamulo. Hadafku weli waa fudud yahay: nidaam ganacsi kasta ku kalsoonaan karo waqtiga xiritaanka, meel kasta oo korontadu iyo shabakaddu aysan la isku hallayn karin.",
    },
  },
  trust: {
    metaTitle: "Kalsooni iyo ammaan",
    metaDescription: "Sida Hiilsan u ilaaliso diiwaannada ganacsigaaga: cidda arki karta, sida loo koobiyeeyo, iyo waxa dhaca haddii aad ka tagto.",
    title: "Sida aan u ilaalino diiwaannadaada",
    lead: "Iibkaaga, alaabtaada iyo deynta macaamiishu waa xusuusta ganacsigaaga. Sidan ayaan u ilaalinaa.",
    items: [
      {
        title: "Diiwaannada adigaa iska leh",
        body: "Wax kasta oo aad diiwaangeliso waxaa iska leh ganacsigaaga. Ma iibinno, xayaysiisna uma isticmaalno."
      },
      {
        title: "Waa ka gooni ganacsiyada kale",
        body: "Ganacsi kale ma arki karo diiwaannadaada. Ganacsigaaga gudihiisa, qof kastaa wuxuu arkaa waxa doorkiisa iyo laantiisu u oggol yihiin. Haddii kooxdayada caawimaaddu furto akoonkaaga si ay kuu caawiso, taas waa la diiwaangeliyaa."
      },
      {
        title: "Isbeddellada waa la diiwaangeliyaa",
        body: "Waxaan haynaa liis muujinaya gelitaanka iyo isbeddelka diiwaannada, oo leh magaca iyo waqtiga, muddo 12 bilood ah. Cidna app-ka kama beddeli karto liiskaas."
      },
      {
        title: "Furaha sirta ahi waa sir",
        body: "Furaha sirta ah iyo PIN-ka khasnadda waxaan u kaydinnaa qaab aan dib loo akhrin karin, xataa kooxdayadu ma arki karto. Haddii furaha dhowr jeer la khaldo, gelitaanku wuu istaagaa in muddo ah."
      },
      {
        title: "Koobiyo ayaa la sameeyaa maalintii oo dhan",
        body: "Diiwaannadaada waxaa dhowrkii daqiiqoba mar loo koobiyeeyaa meel labaad. Bil kasta waxaa la tijaabiyaa in koobiyada dib loo soo celin karo."
      },
      {
        title: "Khasnaddu way iibisaa internet la’aan",
        body: "Haddii internetku go’o, khasnad hore u furnayd way sii iibin kartaa. Iibka waxaa la diraa marka internetku soo noqdo."
      },
      {
        title: "Diiwaannadaada waad qaadan kartaa",
        body: "Haddii aad akoonka xirto, 90 maalmood gudahood nuqul ka mid ah diiwaannadaada waad heli kartaa. Kaddib waan tirtirnaa, marka laga reebo waxa sharcigu yiraahdo ha la hayo."
      },
      {
        title: "Waan kuu sheegnaa haddii wax khaldamaan",
        body: "Nidaam dhammaystiran ma jiro. Haddii dhibaato ammaan ay saamayso diiwaannadaada, dib u dhac la’aan ayaan kuugu sheegnaa, waanan kaa caawinnaa."
      }
    ],
    see: {
      title: "Adigu eeg",
      status: {
        label: "Xaaladda nidaamka",
        body: "Haddii Hiilsan hadda shaqaynayo."
      },
      news: {
        label: "Maxaa cusub",
        body: "Waxa aan ku darnay iyo waxa aan hagaajinnay."
      },
      help: {
        label: "Maqaallada caawimaadda",
        body: "Sida loo sameeyo hawlaha maalinlaha ah, tallaabo tallaabo."
      },
      privacy: {
        label: "Arrimaha gaarka ah",
        body: "Waxa aan hayno, sababta, iyo cidda kale ee aragta. Waa Ingiriisi."
      }
    }
  },
  status: {
    metaTitle: "Xaaladda nidaamka",
    metaDescription: "Arag haddii Hiilsan hadda shaqaynayo.",
    title: "Xaaladda nidaamka",
    lead: "Arag haddii Hiilsan hadda shaqaynayo.",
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
    trust: "Sida aan u ilaalino diiwaannadaada",
  },
};

export const pages: Record<Locale, Pages> = { en, so };
