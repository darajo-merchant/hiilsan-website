// Matching tests for the website question helper.
// Run: node scripts/assistant/test.mjs   (Node 23.6+ loads the TypeScript sources directly)
import { answer } from "../../src/lib/ask-engine.ts";
import { assistant, METHODS } from "../../src/content/assistant.ts";
import plans from "../../src/content/plans.json" with { type: "json" };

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
  ["8 staff", "plan:8"],
  ["how much is the yearly plan", "price"],
  ["what does basic cost", "price"],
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
  // asked the way owners ask, each with and without a question mark (added 2026-12-26)
  ["can I cancel anytime", "cancel"],
  ["can I cancel anytime?", "cancel"],
  ["is there a contract", "cancel"],
  ["is there a contract?", "cancel"],
  ["what happens if I stop paying", "latepay"],
  ["what happens if I stop paying?", "latepay"],
  ["do you give refunds", "refund"],
  ["do you give refunds?", "refund"],
  ["how long does setup take", "start"],
  ["how long does setup take?", "start"],
  ["can I pay for hiilsan with zaad", "paysub"],
  ["can I pay for hiilsan with zaad?", "paysub"],
  ["do you take cash for the subscription", "paysub"],
  ["do you take cash for the subscription?", "paysub"],
  ["can I change my plan later", "changeplan"],
  ["can I change my plan later?", "changeplan"],
  ["is there a setup fee", "setupfee"],
  ["is there a setup fee?", "setupfee"],
  ["do I need to buy hardware", "devices"],
  ["do I need to buy hardware?", "devices"],
  ["does it work on iphone", "devices"],
  ["does it work on iphone?", "devices"],
  ["can I use my old barcode scanner", "devices"],
  ["can I use my old barcode scanner?", "devices"],
  ["can my cashier delete a sale", "control"],
  ["can my cashier delete a sale?", "control"],
  ["how do I stop staff from stealing", "control"],
  ["how do I stop staff from stealing?", "control"],
  ["can staff see my profit", "staff"],
  ["can staff see my profit?", "staff"],
  ["what if my phone is lost", "lostphone"],
  ["what if my phone is lost?", "lostphone"],
  ["I forgot my password", "login"],
  ["I forgot my password?", "login"],
  ["can I use two currencies", "currency"],
  ["can I use two currencies?", "currency"],
  ["does it work with shillings and dollars", "currency"],
  ["does it work with shillings and dollars?", "currency"],
  ["do you work in Hargeisa", "area"],
  ["do you work in Hargeisa?", "area"],
  ["do you work outside somalia", "area"],
  ["do you work outside somalia?", "area"],
  ["where is your office", "area"],
  ["where is your office?", "area"],
  ["what is your phone number", "person"],
  ["what is your phone number?", "person"],
  ["can I see a demo", "start"],
  ["can I see a demo?", "start"],
  ["how is it different from excel", "why"],
  ["how is it different from excel?", "why"],
  ["why should I choose you", "why"],
  ["why should I choose you?", "why"],
  ["who uses hiilsan", "clients"],
  ["who uses hiilsan?", "clients"],
  ["can I export my data", "export"],
  ["can I export my data?", "export"],
  ["what happens to my data if I leave", "export"],
  ["what happens to my data if I leave?", "export"],
  ["can I take my customers list", "export"],
  ["can I take my customers list?", "export"],
  ["do you sell my data", "data"],
  ["do you sell my data?", "data"],
  ["can it do refunds and returns", "invoices"],
  ["can it do refunds and returns?", "invoices"],
  ["can I give a discount", "discount"],
  ["can I give a discount?", "discount"],
  ["can a table split the bill", "payments"],
  ["can a table split the bill?", "payments"],
  ["does it have a kitchen screen", "biz_restaurant"],
  ["does it have a kitchen screen?", "biz_restaurant"],
  ["can I book rooms", "biz_hotel"],
  ["can I book rooms?", "biz_hotel"],
  ["do you support salon", "fit"],
  ["do you support salon?", "fit"],
  ["do you support schools", "fit"],
  ["do you support schools?", "fit"],
  ["is there an app on play store", "app"],
  ["is there an app on play store?", "app"],
  ["can I use my own logo on the receipt", "receipts"],
  ["can I use my own logo on the receipt?", "receipts"],
  ["does it do accounting", "reports"],
  ["does it do accounting?", "reports"],
  ["ma joojin karaa mar kasta", "cancel"],
  ["ma joojin karaa mar kasta?", "cancel"],
  ["ma lacag celin baa jirta", "refund"],
  ["ma lacag celin baa jirta?", "refund"],
  ["intee bay qaadanaysaa in la bilaabo", "start"],
  ["intee bay qaadanaysaa in la bilaabo?", "start"],
  ["ma ku bixin karaa zaad lacagta bisha", "paysub"],
  ["ma ku bixin karaa zaad lacagta bisha?", "paysub"],
  ["ma isticmaali karaa taleefankayga", "devices"],
  ["ma isticmaali karaa taleefankayga?", "devices"],
  ["shaqaaluhu ma arki karaan faa'iidada", "staff"],
  ["shaqaaluhu ma arki karaan faa'iidada?", "staff"],
  ["xafiiskiinu xaggee buu ku yaal", "area"],
  ["xafiiskiinu xaggee buu ku yaal?", "area"],
  ["lambarkiina i sii", "person"],
  ["lambarkiina i sii?", "person"],
  ["xogtaydu ma ammaan baa", "data"],
  ["xogtaydu ma ammaan baa?", "data"],
  ["ma beddeli karaa qorshaha", "changeplan"],
  ["ma beddeli karaa qorshaha?", "changeplan"],
  ["laba lacag ma isticmaali karaa", "currency"],
  ["laba lacag ma isticmaali karaa?", "currency"],
  ["alaabta ma celin karaa", "invoices"],
  ["alaabta ma celin karaa?", "invoices"],
  ["Can two people use it at the same time?", "staff"],
  ["What if I don't like it?", "cancel"],
  ["Is it hard to learn?", "support"],
  ["Can I see sales when I'm travelling?", "reports"],
  ["Can I give credit to a customer?", "deyn"],
  ["How do I know my cashier is honest?", "control"],
  ["Can I stop after one month?", "cancel"],
  ["Does it send receipts on WhatsApp?", "receipts"],
  ["Do you have a user manual?", "support"],
  ["can I print kitchen orders", "biz_restaurant"],
  ["What if I have no wifi in my shop", "offline"],
  ["Is there a discount if I pay for a year?", "price"],
  ["I already use another system", "support"],
  ["Can I try it first?", "price"],
  ["how do I cancel an order", "control"],
  ["where can I download it", "app"],
  ["do you offer training", "support"],
  ["what makes you better than others", "why"],
  ["Ma idinka ayaa iigu imanaya dukaanka?", "area"],
  ["Ma tijaabin karaa marka hore?", "price"],
  ["Imisa qof ayaa isticmaali kara?", "staff"],
  ["Shaqaaluhu ma xadi karaan?", "control"],
  ["Furaha waan ilaaway", "login"],
  ["Ma joojin karaa bil kadib?", "cancel"],
  ["Hargeysa ma joogtaan?", "area"],
  ["do you make websites", "miss"],
  ["I have three shops", "branches"],
  ["What happens when power goes off?", "offline"],
  ["My cashier forgot the PIN", "login"],
  ["can i give 10% off", "discount"],
  ["can I move from my old system", "support"],
  ["is the price per user", "price"],
  ["Maxaad uga duwan tihiin kuwa kale?", "why"],
  ["How do I pay you?", "paysub"],
  ["I want to close my account", "cancel"],
  ["Telefoonkaygii waa la xaday", "lostphone"],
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
// Plan advice follows the synced seat limits, smallest plan that fits first.
const bySeats = [...plans.plans].sort((a, b) => a.seats - b.seats);
const advice = [
  [1, bySeats[0].name],
  [bySeats[0].seats, bySeats[0].name],
  [bySeats[0].seats + 1, bySeats[1].name],
  [bySeats.at(-1).seats, bySeats.at(-1).name],
];
let checks = cases.length;
for (const [lang, c] of Object.entries(assistant)) {
  for (const [n, name] of advice) {
    checks++;
    const first = c.plan(n, plans)[0];
    if (!first.includes(`${name} `)) {
      fail++;
      console.log(`FAIL  ${lang} plan(${n}) should name ${name}: ${first}`);
    }
  }
  checks += 2;
  const big = c.plan(bySeats.at(-1).seats + 1, plans)[0];
  if (!big.includes(String(bySeats.at(-1).seats))) {
    fail++;
    console.log(`FAIL  ${lang} plan over the limit: ${big}`);
  }
  const pr = c.prices(plans);
  if (pr.list.length !== plans.plans.length || pr.list.join(" ").includes("NaN")) {
    fail++;
    console.log(`FAIL  ${lang} price list: ${pr.list}`);
  }
}
console.log(`${checks - fail}/${checks} passed`);
process.exit(fail ? 1 : 0);
