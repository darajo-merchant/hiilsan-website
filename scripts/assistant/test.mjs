// Matching tests for the website question helper.
// Run: node scripts/assistant/test.mjs   (Node 23.6+ loads the TypeScript sources directly)
import { answer } from "../../src/lib/ask-engine.ts";
import { assistant, METHODS } from "../../src/content/assistant.ts";

const sets = [assistant.en.topics, assistant.so.topics];
const show = (r) =>
  r.map((x) => (x.t === "topic" ? x.id : x.t === "plan" ? `plan:${x.n}` : x.t === "method" ? `method:${x.name}:${x.listed}` : x.t === "small" ? `small:${x.k}` : "miss")).join("+");

// [question, expected, optional last topic]
const cases = [
  // prices and plans
  ["how much does it cost", "price"],
  ["How much is it per month?", "price"],
  ["whats the price", "price"],
  ["prcie?", "price"],
  ["is there a free trial", "price"],
  ["what's the difference between premium and pro", "price"],
  ["we are 30 staff, which plan?", "plan:30"],
  ["I have 12 employees", "plan:12"],
  ["we have 50 people", "plan:50"],
  ["imisa ayuu ku kacayaa bishii", "price"],
  ["10 shaqaale ayaan leeyahay", "plan:10"],
  // payments
  ["which payments can I take", "payments"],
  ["do you support zaad", "method:ZAAD:true"],
  ["evc plus?", "method:EVC Plus:true"],
  ["can I accept paypal", "method:PayPal:false"],
  ["mpesa", "method:M-Pesa:false"],
  ["can customers pay with edahab at the table", "method:eDahab:true"],
  ["can i split a payment", "payments"],
  // business types
  ["does it work for my business", "fit"],
  ["I own a pharmacy", "fit"],
  ["i have a restaurant", "biz_restaurant"],
  ["I run a small grocery", "biz_shop"],
  ["do you have something for hotels", "biz_hotel"],
  ["laundry business", "biz_laundry"],
  ["phone repair shop", "biz_repair"],
  ["travel agency with cargo", "biz_travel"],
  ["boutique with sizes and colours", "biz_clothing"],
  ["maqaayad ayaan leeyahay", "biz_restaurant"],
  ["dukaan ayaan leeyahay", "biz_shop"],
  ["hoteel", "biz_hotel"],
  // features
  ["does it work offline", "offline"],
  ["what if there is no internet", "offline"],
  ["internetku hadduu go'o maxaa dhaca", "offline"],
  ["do I need a computer", "devices"],
  ["can it track my inventory", "stock"],
  ["expiry dates", "stock"],
  ["can I send invoices", "invoices"],
  ["quotation to invoice", "invoices"],
  ["can i print receipts", "receipts"],
  ["which printer", "receipts"],
  ["can I have more than one branch", "branches"],
  ["several locations", "branches"],
  ["does it do payroll", "staff"],
  ["staff attendance", "staff"],
  ["can i see my profit from home", "reports"],
  ["reports", "reports"],
  ["vat", "reports"],
  ["loyalty points", "customers"],
  ["can I send sms to customers", "customers"],
  ["deyn", "deyn"],
  ["who owes me money", "deyn"],
  ["customers pay later", "deyn"],
  ["qr code ordering", "qr"],
  ["can customers order from the table", "qr"],
  ["do guests need to download an app", "guest"],
  ["games while they wait", "guest"],
  ["delivery", "delivery"],
  ["online orders from instagram", "delivery"],
  ["can my staff use somali", "language"],
  ["is my data safe", "data"],
  ["what does the ai assistant do", "ai"],
  ["will you train my staff", "support"],
  ["can you import my excel", "support"],
  ["who is the founder", "about"],
  ["what does hiilsan mean", "about"],
  ["how do I get started", "start"],
  ["how do i sign up", "start"],
  ["talk to a person", "person"],
  ["can you call me", "person"],
  ["la hadal qof", "person"],
  // typos
  ["recipts", "receipts"],
  ["inventroy", "stock"],
  ["delivary", "delivery"],
  ["resturant", "biz_restaurant"],
  // two questions at once
  ["how much is it and does it work offline", "price+offline"],
  ["do you have delivery? and loyalty?", "delivery+customers"],
  // small talk and follow-ups
  ["hello", "small:hi"],
  ["salaan", "small:hi"],
  ["thanks", "small:thanks"],
  ["mahadsanid", "small:thanks"],
  ["bye", "small:bye"],
  ["are you a bot", "small:who"],
  ["help", "small:help"],
  ["tell me more", "small:more", "price"],
  ["hi, how much does it cost", "price"],
  // things the website does not cover
  ["can I import from quickbooks", "support"], // answer covers moving existing data, makes no QuickBooks claim
  ["what is the weather", "miss"],
  ["asdfgh", "miss"],
];

let fail = 0;
for (const [q, want, last] of cases) {
  const got = show(answer(q, sets, METHODS, last));
  if (got !== want) {
    fail++;
    console.log(`FAIL  ${JSON.stringify(q)}  want ${want}  got ${got}`);
  }
}
console.log(`${cases.length - fail}/${cases.length} passed`);
process.exit(fail ? 1 : 0);
