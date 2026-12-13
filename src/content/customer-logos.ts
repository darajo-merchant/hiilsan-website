export type CustomerLogo = { name: string; src: string; sample?: boolean };

// Use the customer’s public-facing name and its light-background logo.
export const customerLogos: CustomerLogo[] = [
  { name: "Sahal Roast", src: "/customers/sahal-roast.svg", sample: true },
  { name: "Miro Market", src: "/customers/miro-market.svg", sample: true },
  { name: "Hir House", src: "/customers/hir-house.svg", sample: true },
  { name: "Dun Studio", src: "/customers/dun-studio.svg", sample: true },
  { name: "Laan Goods", src: "/customers/laan-goods.svg", sample: true },
  { name: "Kulan Table", src: "/customers/kulan-table.svg", sample: true },
];
