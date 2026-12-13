# Bilingual sale story

Saved 10 December 2026. The English and Somali story blocks live in src/content/copy.ts. Each step now names the person handling order 0778. Keep the amount and items aligned with the demo captures. The Somali edits await native-speaker review.

## English

```ts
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
```

## Somali

```ts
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
```
