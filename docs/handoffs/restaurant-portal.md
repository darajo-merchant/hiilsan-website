# Restaurant walkthrough · Table 5

This local preview supersedes restaurant-dynamic.md. Use /#story or /so/#story. The same component appears on How it works. Restore the previous dynamic version from restaurant-before-portal.zip by copying the components to src/components and copy.ts to src/content.

Checked the owner dashboard, Waiter Portal, available Table 5 menu and draft review, and occupied table bill. Verified the role guard, tax selection, kitchen submission and charge flow in resources/views/restaurant/waiter.blade.php. No live order or payment was submitted.

The waiter opens Table 5, adds two items, selects VAT on the review sheet and sends to the kitchen. The waiter can print a bill and cannot charge the table. The owner opens Bill, chooses Charge table, records an EVC Plus payment, and can print the receipt. The dashboard illustrates the paid order.

SaleDemo.tsx and SaleClick.module.css provide condensed screens, bilingual labels, guided controls and motion. Sample balances are illustrative. The menu and floor show a subset of options. There is no connection to live order, payment or printing endpoints. Test Pause, Play and Replay on each step before deploying.
