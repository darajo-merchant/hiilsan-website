// Text for the home hero scene: the documents and events Hiilsan handles,
// over the dashboard. Sample data only. Names are fictional.

export const heroScene = {
  en: {
    tabs: ["Invoice", "Quote", "Statement", "Sales"],
    actions: ["Send invoice", "Accept", "Share"],
    total: "Total", pause: "Pause examples", play: "Play examples", examples: "Business examples",
    quoteItems: [["Lunch for 20", "$240.00"], ["Delivery", "$10.00"]],
    entries: ["Sale", "Payment", "Sale"],
    label: "Hiilsan at work: an invoice sent, a quotation accepted, a statement shared, the week's sales and a payment received.",
    invoice: { label: "Invoice sent", no: "INV-0108", customer: "Abdi Warsame", items: [["Lunch catering", "$320.00"], ["Delivery", "$15.00"], ["VAT 5%", "$16.75"]], total: "$351.75" },
    quotation: { label: "Quotation accepted", no: "QT-0042", customer: "Sahal Logistics", total: "$250.00", state: "Accepted" },
    statement: { label: "Statement shared", customer: "Faadumo Ali", rows: [["2 Dec", "+$24.00"], ["5 Dec", "-$20.00"], ["9 Dec", "+$12.50"]], balance: "Balance", balanceValue: "$16.50" },
    report: { label: "Sales this week", total: "$4,860.00", days: ["S", "S", "M", "T", "W", "T", "F"], note: "Best day: Thursday" },
    paid: { label: "Paid with EVC Plus", detail: "$351.75, INV-0108" },
  },
  so: {
    tabs: ["Qaansheeg", "Qiime", "Xisaab", "Iibka"],
    actions: ["Dir qaansheeg", "Aqbal", "Wadaag"],
    total: "Wadarta", pause: "Haki tusaalooyinka", play: "Daawo tusaalooyinka", examples: "Tusaalooyin ganacsi",
    quoteItems: [["Qado 20 qof", "$240.00"], ["Keenis", "$10.00"]],
    entries: ["Iib", "Lacag bixin", "Iib"],
    label: "Hiilsan oo shaqeynaya: qaansheeg la diray, qiimo-sheeg la aqbalay, warbixin xisaabeed la wadaagay, iibka toddobaadka iyo lacag la helay.",
    invoice: { label: "Qaansheeg la diray", no: "INV-0108", customer: "Cabdi Warsame", items: [["Qado la keenay", "$320.00"], ["Keenis", "$15.00"], ["VAT 5%", "$16.75"]], total: "$351.75" },
    quotation: { label: "Qiimo-sheeg la aqbalay", no: "QT-0042", customer: "Sahal Logistics", total: "$250.00", state: "La aqbalay" },
    statement: { label: "Warbixin xisaabeed la wadaagay", customer: "Faadumo Cali", rows: [["2 Dis", "+$24.00"], ["5 Dis", "-$20.00"], ["9 Dis", "+$12.50"]], balance: "Haraaga", balanceValue: "$16.50" },
    report: { label: "Iibka toddobaadkan", total: "$4,860.00", days: ["S", "A", "I", "T", "A", "K", "J"], note: "Maalinta ugu fiican: Khamiis" },
    paid: { label: "Lagu bixiyay EVC Plus", detail: "$351.75, INV-0108" },
  },
} as const;
