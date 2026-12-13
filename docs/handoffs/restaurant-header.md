# Restaurant header

Local preview on /#story and /so/#story. SaleClick.module.css gives the order header, screen and controls one shared 420px maximum width. SaleDemo.tsx shows the table and amount on the first row, with the order reference and status beneath. The running total comes directly from the same calculation as the bill. The bilingual order reference is in src/content/copy.ts.

The prior version is in restaurant-before-header.zip. Restore SaleDemo.tsx and SaleClick.module.css in src/components and copy.ts in src/content if needed.

Production follow-up. The owner chart uses a percentage reveal on the full SVG so the line stays continuous at every card width. A fixed stroke dash length left a visible gap on wide screens.
