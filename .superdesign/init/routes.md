# Routes

Project: Elora Beauty by Rabi (elorabyrabi.store). Static one-page shop, no framework: hand-written HTML + Tailwind 3.4 (built CSS inlined in index.html <style id="tailwind">) + vanilla JS. Cloudflare Pages + Pages Functions (functions/api/order.js) + D1. Checkout = WhatsApp cash-on-delivery order.

Static files served by Cloudflare Pages (no router).

| Path | File | Notes |
|---|---|---|
| `/` | `index.html` | The whole shop: hero, trust bar, products (#duology), 8-hour process (#infusion), ingredients (#herbarium), story + reviews (#patronage), FAQ (#faq), final CTA, footer. Bag drawer opens over it. |
| `/privacy.html` | `privacy.html` | Policy page, plain prose |
| `/returns.html` | `returns.html` | 10-day returns policy |
| `/terms.html` | `terms.html` | Terms |
| `/404.html` | `404.html` | Not found |
| `POST /api/order` | `functions/api/order.js` | Saves order to D1 (Turnstile-checked), then WhatsApp opens |

In-page anchors used by nav: `#duology` (Shop), `#infusion` (Process), `#herbarium` (Ingredients), `#patronage` (Story/Reviews), `#faq`.
