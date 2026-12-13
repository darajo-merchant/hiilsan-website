# Demo confirmations · 13 December 2026

The production form offers WhatsApp delivery on the contact step, unchecked by default. The form supplies the selected locale and an explicit Boolean. English and Somali confirmations contain the same private link as the website. Treat tracking links as private. Use test recipients you control.

Email is restricted to the verified info@hiilsans.com mailbox on the free plan. Cloudflare sends from requests@notify.hiilsans.com. Both functions/api/demo.js and ops/wrangler.mail.jsonc restrict delivery to the test address. Confirm the plan supports customer addresses before changing both restrictions. The separate Worker uses a Cloudflare send_email binding. Gmail credentials stay on the PC.

The Pages Function commits the request and delivery jobs together in D1. It dispatches the private Worker through DEMO_MAIL using waitUntil. The Worker needs no PC for initial delivery. New submissions and importer polls trigger retries. There is no separate cloud timer. The app's existing tracking page is always available for successful submissions.

The Windows Laravel scheduler runs website:send-confirmations once per minute. The command in app/Console/Commands/SendWebsiteConfirmations.php checks the connected GOWA device against the Hiilsan support number, claims WhatsApp jobs, and remembers successful sends locally before acknowledging them. Docker Desktop must be running with the support WhatsApp session linked. The gowa container uses unless-stopped. Update the sender guard if the support number changes.

Delivery jobs in demo_delivery hold their destination until acknowledged, then clear it. Claims lease a job for five minutes. Retries back off up to one hour. Unsent jobs expire after 90 days. Each normalized recipient is limited to three jobs per channel per hour. Provider acceptance does not guarantee inbox placement. A crash during an external send before successful acknowledgement can still cause a retry.

For a fresh environment apply ops/demo-inbox.sql then ops/demo-delivery.sql to D1. Deploy the private Worker with npx wrangler deploy --config ops/wrangler.mail.jsonc before running npm run deploy:production for Pages. Keep the production service binding in wrangler.jsonc. No public Worker endpoint is needed.

Deployment 274fa4c7 used one labeled synthetic submission. Email was accepted at +1 second, before import. The WhatsApp sender was enabled after the job was queued. The Windows scheduler imported the record and sent the WhatsApp self-message at +41 seconds. No physical reboot was performed.
