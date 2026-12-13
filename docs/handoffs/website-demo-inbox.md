# Website demo inbox | production

## Private tracking for new submissions

The Pages Function returns a private tracking link token on acceptance. The tracking pages at /track/ and /so/track/ read the fragment and send it in a header to the same-origin API. Keep the complete link private. There is no public lookup by phone, business name or inbox ID. Submissions made before this release have no tracking link.

Cloudflare keeps a separate lookup record with a link hash, business name, submission date, status and sync time. Contact fields and review notes are excluded. Links expire 90 days after first sync. The importer checks up to 50 older tracking records per run, oldest sync first, in addition to newly imported records. The customer page refreshes once a minute while visible. Received means Cloudflare saved the form. Pending, approved and rejected reflect Laravel. Reopening returns to pending. When a submission has no matching private delivery token, the site directs the applicant to support. This protects earlier applicants when a pending name and phone pair already exists.

Update the D1 schema before deploying the website. Laravel needs the matching ImportWebsiteDemos.php with status synchronization. Keep the app key stable across migrations. The private tracking link must stay separate from the Laravel access-request token.

The production Pages project is hiilsan-website on hiilsans.com. Its production D1 binding lives in wrangler.jsonc. The local production build flag lives in the ignored .env.production.local file. Set NEXT_PUBLIC_DEMO_INBOX=1 on any new build host. The private key is stored in Pages production secrets and Laravel .env. Keep these values out of source control.

Laravel pulls from https://hiilsans.com/api/demo on the Windows Darajo Laravel Scheduler. The existing sign-in route remains https://www.hiilsans.com/login. Run npm run deploy:production from the website root for subsequent releases. The static preview server cannot execute the live API.

The marketing site posts to its own /api/demo Pages Function. D1 holds the request even when the PC is offline. The Laravel scheduler pulls up to 25 entries per minute over HTTPS and saves pending AccessRequest records in the existing admin inbox. The request message identifies demo enquiries. Review them as demo enquiries before provisioning accounts. The website confirms receipt only. There is no calendar booking or status link in this flow.

The importer uses the app key and private delivery ID to generate a stable unique status token for retries. Existing pending matches by phone and business name are skipped, following Laravel’s existing policy. Acknowledgement clears the payload in D1. A later submission cleans up delivery markers after seven days. Unacknowledged requests stay until delivered. Monitor failures and backlogs if the PC is offline for long periods.

## Setup reference for a new environment

1. Confirm the public hostname served by the hiilsan-website Pages project. Use that hostname for the inbox URL. Keep www.hiilsans.com/login on the Laravel host. Confirm the Laravel scheduler is running against the intended MySQL database. Only one installation should consume the production inbox.
2. Create a dedicated Cloudflare D1 database and initialize it from the website root.

```powershell
npx wrangler d1 create hiilsan-demo-inbox
npx wrangler d1 execute hiilsan-demo-inbox --remote --file ops/demo-inbox.sql
```

3. In Pages production settings, bind that database as DEMO_DB. Set DEMO_SYNC_SECRET as an encrypted secret with a randomly generated 32-byte or longer value. Keep production bindings out of preview environments. Use a separate database and secret for staging. Deploy the Pages Function from the project root with the normal build first. Confirm /api/demo is handled by the Function and unauthenticated GET returns 403.
4. Configure WEBSITE_DEMO_URL in the intended Laravel .env as https://YOUR-PAGES-HOST/api/demo and WEBSITE_DEMO_SECRET as the same private value. Never use a NEXT_PUBLIC variable for this secret. Refresh any cached Laravel configuration. Run php artisan website:import-demos and check php artisan schedule:list. Ensure the host runs php artisan schedule:run every minute. The command uses config/website_demos.php, app/Console/Commands/ImportWebsiteDemos.php and routes/console.php.
5. Set NEXT_PUBLIC_DEMO_INBOX=1 in the website build environment (.env.production.local for local production builds). Leave NEXT_PUBLIC_ENTRY_PREVIEW unset. Run npm run deploy:production from the website root. Local serve-out.mjs only serves static assets. It cannot run Pages Functions.
6. Verify in staging with sample data first. Pause only the staging importer, finish a request, resume import, check one pending item and confirm a second import creates no duplicate. Verify both languages. Test sign-in separately via Laravel.

To restore legacy links, unset NEXT_PUBLIC_DEMO_INBOX and rebuild. Keep the importer and bindings available until queued requests are drained. Moving Laravel to a VPS also requires moving its data, app key and scheduler. Disable the PC importer before switching databases.

Local checks used SQLite with a D1 adapter and Laravel with mocked HTTP plus in-memory SQLite.

Production verification on 13 December 2026 used deployment 665e06bb. With the importer disabled, the public form saved HIILSAN OFFLINE TEST 665e06bb in D1 and the Laravel admin list query returned zero matches. After enabling the importer, the scheduled job ran and the admin list query returned one pending match. D1 recorded receipt at 03:12:31 UTC and acknowledgement at 03:13:12 UTC, with the payload cleared. The PC remained powered on. This tested a disconnected importer, not a Windows reboot. Leave the test unapproved.
