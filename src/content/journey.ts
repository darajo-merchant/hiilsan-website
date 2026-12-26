import type { Locale } from "./copy";

// The homepage story: one order, followed from Table 5 to the owner's phone.
// The introduction says what Hiilsan is and who it is for; the story speaks to the owner
// ("your kitchen"), so nobody takes Hiilsan for the restaurant.
// Five places, one heading and one or two sentences each. Order 0778 is the same everywhere.
// The Somali text is a draft for a native check.

export type Journey = {
  title: string;
  intro: string;
  short: { title: string; intro: string }; // on phones, above the path of the order
  nav: string;
  table: string;
  order: string;
  scan: string;
  send: string;
  pay: string;
  total: string;
  food: { shawarma: string; fries: string; rice: string; fish: string; pasta: string; meat: string };
  status: readonly [string, string, string, string, string];
  scenes: readonly { place: string; title: string; body: string }[];
  phone: { branch: string; today: string; paid: string; recent: string; row: string };
};

export const journey: Record<Locale, Journey> = {
  en: {
    title: "The system behind your business",
    intro: "Hiilsan runs the till, stock, payments and reports for cafes, shops, boutiques and hotels. Here is one order in a cafe that uses it.",
    short: { title: "Follow one order", intro: "Here is one order in a cafe that uses Hiilsan. It also works for shops, boutiques and hotels." },
    nav: "Steps of the story",
    table: "Table 5",
    order: "Order",
    scan: "Scan to order",
    send: "Place order",
    pay: "Pay by EVC Plus",
    total: "Total",
    food: { shawarma: "Shawarma", fries: "Fries", rice: "Rice", fish: "Fish", pasta: "Pasta", meat: "Meat" },
    status: ["New order", "In the kitchen", "Ready to pay", "Paid by EVC Plus", "In today’s total"],
    scenes: [
      { place: "Table", title: "Your guests order at the table", body: "Two guests at Table 5 scan your code and order from their own phone. Watch where the order goes." },
      { place: "Kitchen", title: "Your kitchen already has it", body: "The order arrives as it was sent. Nobody carries a note, and nothing gets lost on the way." },
      { place: "Till", title: "Your cashier has the bill", body: "Your cashier opens Table 5 and the total is there. Nothing to add up by hand." },
      { place: "Payment", title: "However they pay", body: "Table 5 pays by EVC Plus. A customer you trust can pay later on Deyn, with a limit and a due date." },
      { place: "Owner", title: "You see it from home", body: "The sale is in today’s total, with what was ordered and how it was paid." },
    ],
    phone: { branch: "Your cafe", today: "Sales today", paid: "Orders paid", recent: "Recent orders", row: "Paid by EVC Plus" },
  },
  so: {
    title: "Nidaamka ka dambeeya ganacsigaaga",
    intro: "Hiilsan wuxuu isku hayaa khasnadda, kaydka, lacag-bixinta iyo warbixinnada kafateeriyada, dukaamada, bootikada iyo hoteellada. Halkan ka arag hal dalab oo ka socda kafateeri isticmaala Hiilsan.",
    short: { title: "Raac hal dalab", intro: "Halkan ka arag hal dalab oo ka socda kafateeri isticmaala Hiilsan. Wuxuu sidoo kale u shaqeeyaa dukaamada, bootikada iyo hoteellada." },
    nav: "Tallaabooyinka sheekada",
    table: "Miiska 5",
    order: "Dalab",
    scan: "Iskaan garee oo dalbo",
    send: "Dir dalabka",
    pay: "Ku bixi EVC Plus",
    total: "Wadarta",
    food: { shawarma: "Shuwaarmo", fries: "Jibsi", rice: "Bariis", fish: "Kalluun", pasta: "Baasto", meat: "Hilib" },
    status: ["Dalab cusub", "Jikada ayuu joogaa", "Diyaar u ah lacag-bixin", "Lagu bixiyay EVC Plus", "Ku jira wadarta maanta"],
    scenes: [
      { place: "Miiska", title: "Martidaadu miiska ayay ka dalbadaan", body: "Laba marti oo fadhiya miiska 5 ayaa iskaan gareeya koodhkaaga oo telefoonkooda ka dalbada. Raac halka dalabkoodu aado." },
      { place: "Jikada", title: "Jikadaadu way haysataa dalabka", body: "Dalabku wuxuu u yimaadaa sidii loo diray. Qofna warqad ma qaado, waxbana jidka kuma lumaan." },
      { place: "Khasnadda", title: "Khasnajigaagu biilka wuu hayaa", body: "Khasnajigaagu wuxuu furaa miiska 5, wadartuna way u diyaarsan tahay. Gacan laguma xisaabiyo." },
      { place: "Lacagta", title: "Si kasta oo ay wax u bixiyaan", body: "Miiska 5 wuxuu ku bixiyaa EVC Plus. Macmiilka aad aaminto deyn ayaad u qori kartaa, oo leh xad iyo taariikh." },
      { place: "Milkiilaha", title: "Gurigaaga ka arag", body: "Iibku wuxuu ku jiraa wadarta maanta, waxa la dalbaday iyo sida loo bixiyayna way la socdaan." },
    ],
    phone: { branch: "Kafateeriyadaada", today: "Iibka maanta", paid: "Dalabyo la bixiyay", recent: "Dalabyadii u dambeeyay", row: "Lagu bixiyay EVC Plus" },
  },
};