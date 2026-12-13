# Sign-in and demo previews

The local preview build routes Open the app and Book a demo to /login/ and /demo/ with matching /so/ routes. The header, footer, pricing, homepage, contact page, assistant and shared calls to action use entryLinks in src/content/copy.ts. Normal builds use the existing live URLs and return the missing-page view on the four preview paths.

For a local build from PowerShell, run this in a child shell so the flag only applies to this build.

```powershell
powershell.exe -NoProfile -Command '$env:NEXT_PUBLIC_ENTRY_PREVIEW = "1"; npm.cmd run build'
node scripts/serve-out.mjs 4173
```

Rebuild normally before publishing. The existing npm run deploy:production script rebuilds before deployment. The local production flag enables the live demo inbox for normal builds. Never publish an export built with NEXT_PUBLIC_ENTRY_PREVIEW set to 1.

EntryPreview.tsx and EntryPreview.module.css share the layout. Copy is in src/content/entry.ts. The sign-in fields show read-only fictitious values. The result is a dashboard screenshot. Demo entries stay in React memory and are discarded on reload. Switching languages retains the current step. No authentication, request, calendar or confirmation service is connected.

The Laravel sign-in identifier is username or email. The demo categories match AccessRequest::TYPES. See website-demo-inbox.md for the opt-in Cloudflare delivery mode. This mode leaves authentication and workspace routing with Laravel.
