# Dynamic Table 5 walkthrough

Local preview on /#story and /how-it-works/#story, also under /so/. This supersedes restaurant-cursor.md. No backend calls, print jobs, payments or real customer records. The guided example uses order 0778. The previous branch balance is inferred from the captured total less this sale.

SaleDemo.tsx renders the order, EVC Plus confirmation, receipt and owner view. SaleClick.module.css styles the cards and pointer. FollowSale.tsx provides the mobile and desktop layouts. Motion.tsx controls the pinned desktop role transitions. HomePage.tsx and InnerPages.tsx pass the locale.

Each role starts on entry. Replay restarts that role. Pressing an active control switches to guided manual steps. Reduced motion starts at the final state and Replay allows manual stepping. Payment choices other than EVC Plus are illustrative. The order details are condensed for this demonstration.

To restore the screenshot version, use the three component files from restaurant-before-dynamic.zip in src/components, remove the locale prop from both FollowSale call sites and retire SaleDemo.tsx. The original screenshot assets remain in public/screens. Build the preview again.
