# Elora Beauty by Rabi

Online store for Elora's herbal hair oil and SPF 50 brightening cream. It's live at **[elorabyrabi.store](https://elorabyrabi.store)**.

Customers fill their bag and check out. The site saves the order with an order number, then opens WhatsApp with the order already written. The order is confirmed on WhatsApp, and payment is cash on delivery anywhere in Pakistan.

## How it's built

- **One page:** `index.html` holds the whole store, including the markup, the styles and the scripts. This is deliberate. Inlining the CSS means the first screen draws from a single request, which is how the page reaches a 1.7 s mobile LCP and a PageSpeed score of 100.
- **Styling:** Tailwind CSS 3.4 is compiled once and inlined into `<style id="tailwind">`. The live site has no build step, so the build kit below only runs on your own computer.
- **Hosting:** Cloudflare Pages, connected to this repo. Every commit to the main branch deploys on its own within a minute or two.
- **Orders:** a small Cloudflare Pages Function saves each checkout to a Cloudflare D1 database.
- **Bot check:** Cloudflare Turnstile runs invisibly and doesn't block customers.

## Files

| File / folder | What it is |
|---|---|
| `index.html` | The store |
| `privacy.html`, `terms.html`, `returns.html`, `404.html` | Policy pages and the not-found page |
| `*.webp`, `og-preview.jpg`, `logo.svg` | Images, each in several sizes so phones download small ones |
| `fonts/` | Self-hosted fonts, cut down to the characters the site uses |
| `_headers` | Cloudflare caching and security headers |
| `functions/api/order.js` | Saves orders to the database |
| `functions/api/_settings.js`, `_city.js` | Prices and the Islamabad / Rawalpindi city matching, used to check order totals. **Written by the build, so don't edit them by hand** |
| `db/schema.sql` | The structure of the orders table, kept for reference (use it to set up a new database) |
| `db/update-2026-12-13.sql` | The two columns added to the live database on 13 Dec 2026, kept for reference |
| `apply-settings.js`, `build.bat`, `build.sh`, `inline-css.js`, `input.css`, `tailwind.config.js`, `tailwind.min.css` | Build kit (see below) |
| `CNAME` | Left over from GitHub Pages and harmless. The site is served by Cloudflare Pages |

## Lighter look for slow browsers

The frosted-glass blur (the bag overlay, the header once you scroll, the photo labels) is cheap when a browser uses the graphics card, but slow when it can't. So some browsers get a lighter look, with the blur swapped for slightly darker solid colours:

- **Firefox, always.** It draws blur slowly even on fast computers, and the page can't measure that.
- **Browsers drawing without the graphics card**, for example when hardware acceleration is off. This is checked once, at the first scroll or bag opening.
- **Browsers that are visibly slow** while scrolling or opening the bag.

A detected slow browser keeps the lighter look for 7 days. Chrome, Edge, Safari and Opera normally keep the blur.

- **To see either look:** add `?fx=lite` or `?fx=full` to the address. `?fx=full` also clears the saved choice on that browser.
- **Where it lives in `index.html`:** the `<style id="lite-fx">` block holds the colours, and the "Lighter effects" script decides when to switch. It turns off every blur automatically, so a new blurred element needs no extra work.

## Changing prices, delivery fees or the WhatsApp number

1. In `index.html`, find the **SHOP SETTINGS** block near the top and change the numbers.
2. Double-click `build.bat` on Windows, or run `sh build.sh` on Mac or Linux. You need [Node.js](https://nodejs.org) installed.
3. The build copies the new numbers into every page, Google's product data and the order checks. Upload `index.html` and every file it lists as "Updated".

If you change classes or layout in `index.html`, run the build too. It recompiles Tailwind and inlines the CSS again.

## Seeing orders

In the Cloudflare dashboard, go to **Storage & databases → D1 → elora-orders**. Open **Console** and run:

```sql
SELECT created_pk, number, name, phone, city, oil_qty, cream_qty, total, status, verified, check_note
FROM orders ORDER BY id DESC LIMIT 50;
```

- **number:** the order number. The customer's WhatsApp message carries the same one.
- **sent_count:** how many times the order was sent to WhatsApp. If the customer used "Change this order", the row is updated in place rather than added again.
- **verified:** `1` means the order passed the bot check. `0` means the check failed or was blocked, often by an ad blocker. These orders are still saved, so confirm them on WhatsApp as usual.
- **check_note:** this is empty when the prices and delivery fee match the shop settings. Otherwise it says what didn't match, and you should go by the price list.
- **status:** new orders start as `checkout`. You can update it by hand, for example:

  `UPDATE orders SET status = 'delivered' WHERE number = 'EL-1213-K7P';`

The Turnstile secret is stored only in Cloudflare, as the `TURNSTILE_SECRET` variable. Never put it in this repo.

## Commit messages

Write what changed in the "Commit changes" box when uploading. For example:

- `Raise oil price to Rs. 1,950`
- `Fix review dots when a review is added`
- `Add returns policy page`
