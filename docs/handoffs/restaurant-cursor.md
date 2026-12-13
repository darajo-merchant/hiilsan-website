# Restaurant walkthrough cursor

Preview only. The baseline is commit 44958be. FollowSale.tsx wraps three existing screenshots in both layouts. SaleClick.module.css anchors the decorative pointer to Send on u-order, Print receipt on u-paid and the first paid order on u-recent. If replacing any capture, check the target positions again.

The cashier screen already confirms the EVC Plus payment. The owner’s recent order row links to details when the account has order access. The illustration performs no real actions.

Motion.tsx observes each target and gates the pinned desktop version by its scroll timeline. The press plays once per appearance and resets on exit. Reduced motion keeps the original static images. Check the local /#story link at 430 × 686 and 1280 × 800.
