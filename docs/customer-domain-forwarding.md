# A business's own domain: forwarding (option 1)

A Hiilsan business that owns a domain (for example hodancafe.com) can send it to its Hiilsan pages.
Visitors type the business's own name and land in the right place. The address bar then shows
hiilsans.com. Nothing changes in Hiilsan itself, so this works today for any business.

The full version, where the business's domain stays in the address bar, is option 2 and is not built.


## 1. Pick where each address goes

Get the links from the business's Hiilsan account before you start.

| The business's address | Forward to | Where to find the link in Hiilsan |
|---|---|---|
| hodancafe.com and www.hodancafe.com | Their online shop: `https://www.hiilsans.com/shop/<store>` | The online store page in Hiilsan, "Copy store link" button |
| or, for a cafe or restaurant | Their order-ahead page: `https://www.hiilsans.com/ahead/<code>` | QR Tables, the branch's order-ahead link (it must be turned on there) |
| staff.hodancafe.com (optional) | Their staff sign-in: `https://<name>.hiilsans.com` | The business's own Hiilsan address |

Open each link in a private browser window first and check it shows the right business.

Never send a business's domain to the QR table menu (`/menu/...`). Each table has its own QR code,
so a single domain cannot stand for all of them.


## 2. The settings, at any registrar

Whatever the registrar is called, use these choices:

- Type: **permanent (301)** forwarding. Not temporary (302).
- **No masking** (sometimes called "frame", "stealth" or "cloaking"). Masking shows the page inside a frame,
  and payments, sign-in and the map do not work inside a frame.
- Forward the bare domain (hodancafe.com) **and** www (www.hodancafe.com).
- If the registrar asks about paths, choose to forward **without** the path ("forward only").
- If it asks about https or SSL, turn it **on**.

After saving, it can take from a few minutes to a few hours to work everywhere.


## 3. Steps at common registrars

The menus change from time to time; the words to look for stay the same.

### Cloudflare (best, free, works with https straight away)

1. Add the domain to the business's own Cloudflare account (or it is already there).
2. DNS > Records > Add record: type **A**, name **@**, IPv4 **192.0.2.1**, proxy **on** (orange cloud).
   Add a second one with name **www**, same values. (192.0.2.1 is a placeholder; Cloudflare answers
   before anything reaches it.)
3. Rules > Redirect Rules > Create rule > Single Redirect (a custom rule, not one of the ready-made templates):
   - If: hostname **equals** hodancafe.com **or** hostname equals www.hodancafe.com
   - Then: Static, URL `https://www.hiilsans.com/shop/<store>`, status **301**, preserve query string **off**.
4. Deploy.

### Namecheap

Domain List > Manage > Advanced DNS > Add new record > **URL Redirect Record**:
host **@**, value the Hiilsan link, **Permanent (301)**. Add the same with host **www**.

### GoDaddy

My Products > the domain > DNS > **Forwarding** > Add forwarding:
the Hiilsan link, **Permanent (301)**, **Forward only** (no masking). Do the same for the www subdomain.

### Hostinger

hPanel > Domains > the domain > **Redirect** (or "Forward domain"):
the Hiilsan link, **301**, no masking.

### Somali (.so) and other registrars

Look for "URL forwarding", "Redirect" or "Domain forwarding" and use the settings in part 2.
If the registrar has no forwarding, or https://hodancafe.com shows a security warning after
forwarding, move the domain's DNS to a free Cloudflare account and use the Cloudflare steps.


## 4. Check it

Open each address in a private window and on a phone with mobile data:

- `https://hodancafe.com` opens the shop (or order-ahead page) with no warning.
- `https://www.hodancafe.com` does the same.
- `http://hodancafe.com` does the same.
- `staff.hodancafe.com`, if set up, opens the business's staff sign-in.


## 5. Later: when Hiilsan's main address moves to app.hiilsans.com

Forwards that point to `www.hiilsans.com/shop/...` and `www.hiilsans.com/ahead/...` keep working,
because www will keep sending those paths to the app. Nothing needs to change at the customer's side.


## Message to send the business (English)

> Salaan. You can use your own domain for your Hiilsan page. At the company where you bought
> hodancafe.com, add a permanent (301) forward from hodancafe.com and www.hodancafe.com to
> https://www.hiilsans.com/shop/<store>. Choose "forward only" with no masking. If you prefer, send us
> access and we will set it up for you. Thank you.

## Message to send the business (Somali, draft for a native speaker to check)

> Salaan. Waxaad bogaaga Hiilsan u isticmaali kartaa domain-kaaga. Shirkadda aad ka iibsatay
> hodancafe.com, ku dar u gudbin joogto ah (301) oo ka socota hodancafe.com iyo www.hodancafe.com
> una socota https://www.hiilsans.com/shop/<store>. Dooro "forward only", masking la'aan.
> Haddii aad doorbidayso, noo soo dir gelitaanka annaga ayaa kuu dejinayna. Mahadsanid.
