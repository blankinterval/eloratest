# Pages

Project: Elora Beauty by Rabi (elorabyrabi.store). Static one-page shop, no framework: hand-written HTML + Tailwind 3.4 (built CSS inlined in index.html <style id="tailwind">) + vanilla JS. Cloudflare Pages + Pages Functions (functions/api/order.js) + D1. Checkout = WhatsApp cash-on-delivery order.

## / (Home, the whole shop)
Entry: `index.html` (4017 lines; line 664 is the 43 KB inlined Tailwind build, never pass it)
Dependencies (all inside index.html unless noted):
- `index.html:113:647` custom CSS (fonts, icons, hero routing, #infusion styles)
- `index.html:665:916` late-fixes CSS (type, tap targets, review/lines)
- `index.html:1009:1043` header
- `index.html:1046:1076` mobile drawer
- `index.html:1080:1164` bag drawer
- `index.html:1185:1224` portrait hero (phones)
- `index.html:1230:1286` wide hero (desktop/tablet landscape)
- `index.html:1288:1316` trust bar
- `index.html:1319:1759` products #duology
  - `1338:1422` hair oil card (phone)  - `1423:1514` cream card (phone)
  - `1515:1618` hair oil (desktop, sticky gallery)  - `1619:1724` cream (desktop)
  - `1725:1758` bundle banner
- `index.html:1765:1848` 8-hour process #infusion (+ JS pinned cards ~2800)
- `index.html:1851:1992` ingredients #herbarium (lens + herb chips)
- `index.html:1995:2114` story + reviews #patronage
- `index.html:2117:2193` FAQ
- `index.html:2196:2205` final CTA
- `index.html:2209:2248` footer
- `index.html:2251:2271` floating WhatsApp + mobile buy bar
- `index.html:3489:3594` renderBag (bag item template)
- `tailwind.config.js`, `logo.svg`, `fonts/*.woff2`
- Images: hero-mobile-*.webp, hero-desktop-*.webp, hair-oil-*.webp, brightening-cream-*.webp, oil-pour, oil-ritual, cream-ritual, ingredients-20.webp, review-1/2

## /returns.html (policy template, shared by privacy/terms)
Entry: `returns.html` (self-contained, 90 lines)
